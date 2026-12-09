import {EmoteCategories, EmoteTypeFlags, SettingIds} from '@/constants';
import chat, {getMessagePartsFromMessageElement, formatChatUser} from '@/modules/chat/index';
import emotes from '@/modules/emotes/index';
import dom from '@/observers/dom';
import settings from '@/settings';
import {hasFlag} from '@/utils/flags';
import {createSrcSet, createSrc} from '@/utils/image';
import twitch from '@/utils/twitch';
import {getCurrentUser} from '@/utils/user';
import watcher from '@/watcher';
import styles from './EmoteAutocomplete.module.css';

const EMOTE_ID_BETTERTTV_PREFIX = '__BTTV__';
const CUSTOM_SET_ID = 'BETTERTTV_EMOTES';
const AUTOCOMPLETE_MATCH_IMAGE_QUERY = '.emote-autocomplete-provider__image, .chat-line__message--emote';
const CHAT_INPUT_EMOTE_QUERY = '.wysiwig-chat-input-emote';

const PATCHED_SENTINEL = Symbol('patched symbol');

function serializeEmoteId(emote) {
  const data = `${emote.category.provider}-${emote.id}-${emote.code}`;
  return `${EMOTE_ID_BETTERTTV_PREFIX}${btoa(encodeURIComponent(data))}`;
}

function deserializeEmoteFromURL(url) {
  const emoteData = url.split(EMOTE_ID_BETTERTTV_PREFIX)[1]?.split('/')[0];
  if (emoteData == null) {
    return null;
  }
  try {
    const parts = decodeURIComponent(atob(emoteData)).split('-');
    return {
      provider: parts[0],
      id: parts[1],
      code: parts.slice(2).join('-'),
    };
  } catch (_) {
    return null;
  }
}

function getAutocompleteEmoteProvider() {
  const autocompleteNode = twitch.getAutocompleteStateNode();
  if (autocompleteNode == null) {
    return null;
  }

  const autocompleteProviders = autocompleteNode.stateNode.providers;
  return autocompleteProviders.find(({autocompleteType}) => autocompleteType === 'emote');
}

function createTwitchEmoteSet(allEmotes) {
  return {
    emotes: allEmotes.map((emote) => ({
      __typename: 'Emote',
      id: serializeEmoteId(emote),
      modifiers: null,
      setID: CUSTOM_SET_ID,
      token: emote.code,
      type: 'SUBSCRIPTIONS',
      assetType: emote.animated ? 'ANIMATED' : 'STATIC',
    })),
    id: CUSTOM_SET_ID,
  };
}

function syncSlateEmoteMap(emoteSet) {
  const slateEmoteMapHook = twitch.getSlateEmoteMapHook();
  if (slateEmoteMapHook == null) {
    return;
  }

  const currentMap = slateEmoteMapHook.memoizedState;
  const newMap = {...currentMap};

  let emoteMapUpdated = false;

  for (const emote of emoteSet.emotes) {
    if (currentMap[emote.token] == null) {
      emoteMapUpdated = true;
      newMap[emote.token] = emote;
    }
  }

  if (!emoteMapUpdated) {
    return;
  }

  slateEmoteMapHook.queue.dispatch(newMap);
}

function injectEmoteSets() {
  const autocompleteEmoteProvider = getAutocompleteEmoteProvider();
  if (autocompleteEmoteProvider == null) {
    return;
  }

  const autocompleteEmotes = autocompleteEmoteProvider.props.emotes;

  const allEmotes = emotes.getEmotesByCategories([
    EmoteCategories.BETTERTTV_CHANNEL,
    EmoteCategories.BETTERTTV_GLOBAL,
    EmoteCategories.BETTERTTV_PERSONAL,
    EmoteCategories.FRANKERFACEZ_CHANNEL,
    EmoteCategories.FRANKERFACEZ_GLOBAL,
    EmoteCategories.SEVENTV_CHANNEL,
    EmoteCategories.SEVENTV_GLOBAL,
  ]);

  const emoteSet = createTwitchEmoteSet(allEmotes);
  const index = autocompleteEmotes.findIndex(({id}) => id === CUSTOM_SET_ID);

  if (index === -1) {
    autocompleteEmotes.push(emoteSet);
  } else {
    autocompleteEmotes[index] = emoteSet;
  }

  syncSlateEmoteMap(emoteSet);
  autocompleteEmoteProvider.forceUpdate();
}

function patchEmoteImage(image, isConnected) {
  if (!isConnected) {
    return;
  }

  const url = String(image.srcset || image.src);
  const deseralizedEmote = deserializeEmoteFromURL(url);

  if (deseralizedEmote == null) {
    return;
  }

  // twitch renders our injected emotes itself in the echo of a message you send. the wrapper has been both a div and
  // a span, so match it by its test selector alone
  const imageButton = image.closest('[data-test-selector="emote-button"]');
  const imageButtonMessage = imageButton?.closest('.chat-line__message');
  const imageButtonMessageObject = imageButtonMessage != null ? twitch.getChatMessageObject(imageButtonMessage) : null;
  if (imageButtonMessage != null && imageButtonMessageObject?.user != null) {
    let span;
    const {previousSibling} = imageButton;
    if (previousSibling?.matches?.('span[data-a-target="chat-message-text"]')) {
      span = previousSibling;
      imageButton.remove();
    } else {
      span = document.createElement('span');
      span.setAttribute('data-a-target', 'chat-message-text');
      imageButton.replaceWith(span);
    }

    const {lastChild} = span;
    if (lastChild != null && lastChild.nodeType === 3) {
      lastChild.textContent += deseralizedEmote.code;
    } else {
      span.appendChild(document.createTextNode(deseralizedEmote.code));
    }

    // some emotes do not get handled by Twitch's native parsing, so we need to undo our parsing and re-parse
    imageButtonMessage.querySelectorAll('.bttv-emote').forEach((emote) => {
      emote.replaceWith(document.createTextNode(emote.querySelector('img').alt));
    });

    span.normalize();

    chat.messageReplacer(
      getMessagePartsFromMessageElement(imageButtonMessage),
      formatChatUser(imageButtonMessageObject)
    );
    return;
  }

  const emote = emotes.getEligibleEmote(deseralizedEmote.code, getCurrentUser());
  if (emote == null) {
    return;
  }

  const emotesSettingValue = settings.get(SettingIds.EMOTES);
  const showAnimatedEmotes =
    emote.category.id === EmoteCategories.BETTERTTV_PERSONAL
      ? hasFlag(emotesSettingValue, EmoteTypeFlags.ANIMATED_PERSONAL_EMOTES)
      : hasFlag(emotesSettingValue, EmoteTypeFlags.ANIMATED_EMOTES);
  const shouldRenderStatic = emote.animated && !showAnimatedEmotes;

  if (image.srcset) {
    image.srcset = createSrcSet(emote.images, shouldRenderStatic);
  }
  if (image.src) {
    image.src = createSrc(emote.images, shouldRenderStatic);
  }

  // twitch's tooltip and emote card can't resolve our emote ids. the css sends every pointer event in the input emote
  // to the input emote itself, where ours take over
  const inputEmote = image.closest(CHAT_INPUT_EMOTE_QUERY);
  if (inputEmote != null) {
    inputEmote.classList.add(styles.inputEmote);
    emote.bindTooltipAndModal(inputEmote, image);
  }

  if (shouldRenderStatic) {
    const hoverTarget = inputEmote ?? image;
    hoverTarget.addEventListener('mouseenter', () => {
      if (image.srcset) {
        image.srcset = createSrcSet(emote.images, false);
      }
      if (image.src) {
        image.src = createSrc(emote.images, false);
      }
    });
    hoverTarget.addEventListener('mouseleave', () => {
      if (image.srcset) {
        image.srcset = createSrcSet(emote.images, true);
      }
      if (image.src) {
        image.src = createSrc(emote.images, true);
      }
    });
  }
}

let twitchComponentDidUpdate = null;
export default class EmoteAutocomplete {
  constructor() {
    this.load();
    watcher.on('channel.updated', () => this.load());
    watcher.on('load.chat', () => this.load());
    watcher.on('emotes.updated', () => injectEmoteSets());
    dom.on(AUTOCOMPLETE_MATCH_IMAGE_QUERY, patchEmoteImage, {
      attributes: true,
      attributeFilter: ['src', 'srcset'],
    });
  }

  load() {
    const emoteAutocompleteProvider = getAutocompleteEmoteProvider();
    if (emoteAutocompleteProvider == null) {
      return;
    }

    if (emoteAutocompleteProvider.__bttvAutocompletePatched !== PATCHED_SENTINEL) {
      emoteAutocompleteProvider.__bttvAutocompletePatched = PATCHED_SENTINEL;
      twitchComponentDidUpdate = emoteAutocompleteProvider.componentDidUpdate;

      function bttvComponentDidUpdate(prevProps) {
        if (prevProps.emotes !== this.props.emotes) {
          injectEmoteSets();
        }

        if (twitchComponentDidUpdate != null) {
          twitchComponentDidUpdate.call(this, prevProps);
        }
      }

      emoteAutocompleteProvider.componentDidUpdate = bttvComponentDidUpdate;
      emoteAutocompleteProvider.forceUpdate();
    }

    injectEmoteSets();
  }
}
