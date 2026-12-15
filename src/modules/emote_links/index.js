import {getEmote} from '@/actions/emotes';
import {EmoteProviders, EmoteTypeFlags, PlatformTypes, SettingIds} from '@/constants';
import formatMessage from '@/i18n/index';
import openEmoteModal from '@/modules/emote_modal/openEmoteModal';
import channelEmotes, {createEmote} from '@/modules/emotes/channel-emotes';
import globalEmotes from '@/modules/emotes/global-emotes';
import domObserver from '@/observers/dom';
import settings from '@/settings';
import {getCurrentChannel} from '@/utils/channel';
import {EmoteProviderMetadata} from '@/utils/emote';
import {hasFlag} from '@/utils/flags';
import HTTPError from '@/utils/http-error';
import {createSrc} from '@/utils/image';
import {loadModuleForPlatforms} from '@/utils/modules';
import {decodeUrlObjectId} from '@/utils/object-id';
import {getCurrentUser} from '@/utils/user';
import watcher from '@/watcher';
import styles from './EmoteLinks.module.css';

const CHAT_LINE_SELECTOR = '.chat-line__message';
const LINK_SELECTOR = 'a.link-fragment';
const MESSAGE_BODY_SELECTOR = '[data-a-target="chat-line-message-body"]';
const DELETED_NOTICE_SELECTOR = '.chat-line__message--deleted-notice';
const CARD_SELECTOR = '[data-bttv-emote-link]';
const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';
// the site links emotes as /emotes/<short id>/<slug>, and still takes the hex id with no slug
const EMOTE_LINK_REGEX = /^https?:\/\/(?:www\.)?betterttv\.com\/emotes\/([0-9a-z]+)(?:\/[^/?#]*)?\/?(?:[?#].*)?$/i;

function getEmoteLinkId(href) {
  const segment = href.match(EMOTE_LINK_REGEX)?.[1];
  return segment != null ? decodeUrlObjectId(segment) : null;
}

// emote id -> promise of the emote, or null when the link gets no card
const emotes = new Map();

async function fetchEmote(emoteId) {
  try {
    const {id, code, animated, user, global} = await getEmote(emoteId);
    // global emotes are already in every chat, so there's nothing to add
    return global ? null : createEmote(id, code, animated, user);
  } catch (error) {
    // only a missing emote stays missing, anything else can retry on the next message linking it
    if (!(error instanceof HTTPError) || error.status !== 404) {
      emotes.delete(emoteId);
    }
    return null;
  }
}

function loadEmote(emoteId) {
  if (globalEmotes.getEligibleEmoteById(emoteId) != null) {
    return null;
  }

  const channelEmote = channelEmotes.getEligibleEmoteById(emoteId);
  if (channelEmote != null) {
    return channelEmote;
  }

  let emote = emotes.get(emoteId);
  if (emote == null) {
    emote = fetchEmote(emoteId);
    emotes.set(emoteId, emote);
  }
  return emote;
}

function createElement(tagName, className, ...children) {
  const element = document.createElement(tagName);
  element.className = className;
  element.append(...children);
  return element;
}

// lucide's chevron-right, drawn by hand since chat is outside react
function createChevronIcon() {
  const icon = document.createElementNS(SVG_NAMESPACE, 'svg');
  icon.setAttribute('width', '16');
  icon.setAttribute('height', '16');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('fill', 'none');
  icon.setAttribute('stroke', 'currentColor');
  icon.setAttribute('stroke-width', '2.5');
  icon.setAttribute('stroke-linecap', 'round');
  icon.setAttribute('stroke-linejoin', 'round');
  icon.setAttribute('aria-hidden', 'true');

  const path = document.createElementNS(SVG_NAMESPACE, 'path');
  path.setAttribute('d', 'm9 18 6-6-6-6');
  icon.appendChild(path);
  return icon;
}

function createCard(emote) {
  function handleClick(event) {
    // keep the click from reaching twitch's own chat line handlers
    event.stopPropagation();
    openEmoteModal(emote);
  }

  const image = new Image();
  image.className = styles.emote;
  image.src = createSrc(
    emote.images,
    emote.animated && !hasFlag(settings.get(SettingIds.EMOTES), EmoteTypeFlags.ANIMATED_EMOTES),
    '2x'
  );
  image.alt = '';

  const logo = new Image();
  logo.className = styles.logo;
  logo.src = EmoteProviderMetadata[EmoteProviders.BETTERTTV].logoUrl;
  logo.alt = '';

  const openButton = createElement(
    'button',
    styles.action,
    formatMessage({defaultMessage: 'Open'}),
    createChevronIcon()
  );

  const card = createElement(
    'div',
    styles.card,
    image,
    createElement(
      'span',
      styles.details,
      createElement('span', styles.code, emote.code),
      createElement(
        'span',
        styles.uploader,
        logo,
        createElement('span', styles.name, emote.channel?.displayName ?? emote.channel?.name ?? '')
      )
    ),
    openButton
  );
  // lets chat_deleted_messages remove the card with the message's other link embeds
  card.dataset.bttvEmoteLink = '';
  card.addEventListener('click', handleClick);
  return card;
}

// twitch drops its own clip card when a message is deleted, but ours isn't react's
function handleDeletedNotice(node, isConnected) {
  if (!isConnected) {
    return;
  }

  node.closest(CHAT_LINE_SELECTOR)?.querySelector(CARD_SELECTOR)?.remove();
}

// only the broadcaster can add to the channel, and everyone else would just add api load
function canAddToChannel() {
  const currentUser = getCurrentUser();
  return (
    currentUser != null &&
    currentUser.id === getCurrentChannel()?.id &&
    hasFlag(settings.get(SettingIds.EMOTES), EmoteTypeFlags.BTTV_EMOTES)
  );
}

// like twitch's clip cards, the first emote link in a message gets a card under it
async function embedEmoteLink(element) {
  const body = element.querySelector(MESSAGE_BODY_SELECTOR);
  if (body == null) {
    return;
  }

  const anchor = [...body.querySelectorAll(LINK_SELECTOR)].find(({href}) => getEmoteLinkId(href) != null);
  if (anchor == null) {
    return;
  }

  const emote = await loadEmote(getEmoteLinkId(anchor.href));
  // a deletion can land mid-fetch: twitch swaps the body out, chat_deleted_messages strips the hrefs
  if (
    emote == null ||
    !body.isConnected ||
    !anchor.hasAttribute('href') ||
    body.nextElementSibling?.matches(CARD_SELECTOR)
  ) {
    return;
  }

  body.after(createCard(emote));
}

let removeListeners = null;

class EmoteLinksModule {
  constructor() {
    watcher.on('channel.updated', () => this.load());
    watcher.on('user.updated', () => this.load());
    settings.on(`changed.${SettingIds.EMOTES}`, () => this.load());
    this.load();
  }

  load() {
    const enabled = canAddToChannel();
    if (!enabled && removeListeners != null) {
      removeListeners();
      removeListeners = null;
    } else if (enabled && removeListeners == null) {
      const removeMessageListener = watcher.on('chat.message', embedEmoteLink);
      const removeDeletedNoticeListener = domObserver.on(DELETED_NOTICE_SELECTOR, handleDeletedNotice);
      removeListeners = () => {
        removeMessageListener();
        removeDeletedNoticeListener();
      };
    }
  }
}

export default loadModuleForPlatforms([PlatformTypes.TWITCH, () => new EmoteLinksModule()]);
