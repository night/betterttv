import React from 'react';
import {EmoteMenuTypes, EmoteProviders, SettingIds, ShadowDOMComponentIds} from '@/constants';
import EmoteMenu from '@/modules/emote_menu/components/EmoteMenu';
import shadowDOM from '@/modules/shadow_dom/index';
import domObserver from '@/observers/dom';
import settings from '@/settings';
import Sentry from '@/utils/sentry';
import {getCurrentUser} from '@/utils/user';
import {createYoutubeEmojiNode, getYoutubeChatInputText} from '@/utils/youtube';
import watcher from '@/watcher';
import styles from './EmoteMenu.module.css';

const CHAT_TEXT_AREA = 'div#input[contenteditable]';
const BOUNDING_QUERY_SELECTOR = '#live-chat-message-input';

const BTTV_EMOTE_PICKER_BUTTON_CONTAINER_ID = 'bttv-emote-picker-button-container';
const EMOTE_MENU_TOGGLE_BUTTON_SELECTOR = `#${BTTV_EMOTE_PICKER_BUTTON_CONTAINER_ID}`;
const CHAT_BUTTON_CONTAINER_SELECTOR = '#picker-buttons';
const NATIVE_EMOTE_MENU_BUTTON_CONTAINER_SELECTOR = '#emoji-picker-button';

let handleOpen;
function setHandleOpen(newHandleOpen) {
  handleOpen = newHandleOpen;
}

class SafeEmoteMenu extends React.Component {
  constructor(props) {
    super(props);
    this.state = {hasError: false};
  }

  componentDidMount() {
    const {onMount} = this.props;
    onMount();
  }

  componentDidCatch(error) {
    const {onError} = this.props;
    Sentry.captureException(error);
    // onError is the button unloader, whose optional arguments are DOM nodes
    onError();
    // unmount so the next chat load retries instead of re-adding a button for a dead menu
    unloadEmoteMenu();
  }

  // every BetterTTV component shares one React root, so render nothing after a crash rather than
  // rendering the menu again, which would throw past this boundary and unmount settings too
  static getDerivedStateFromError() {
    return {hasError: true};
  }

  render() {
    const {hasError} = this.state;
    if (hasError) {
      return null;
    }

    return <EmoteMenu {...this.props} />;
  }
}

function appendToChat(emote, shouldFocus = true) {
  const element = document.querySelector(CHAT_TEXT_AREA);

  // selection state is lost when a user opens the emote menu, so we can only append
  const prefixText = element.textContent.toString();
  let prefixSuffixText = prefixText.length > 0 && !prefixText.endsWith(' ') && !prefixText.endsWith('\xa0') ? ' ' : '';
  const suffixPrefixNode = document.createTextNode('\u00A0');

  let newNode;
  if (emote.category.provider === EmoteProviders.YOUTUBE) {
    newNode = createYoutubeEmojiNode(emote);
  } else {
    newNode = document.createTextNode(`${prefixSuffixText}${getYoutubeChatInputText(emote)}`);
    prefixSuffixText = '';
  }

  if (prefixSuffixText.length > 0) {
    element.appendChild(document.createTextNode(prefixSuffixText));
  }
  element.appendChild(newNode);
  element.appendChild(suffixPrefixNode);

  element.dispatchEvent(new Event('input', {bubbles: true}));

  if (shouldFocus) {
    const range = document.createRange();
    range.setStartAfter(element.lastChild);
    range.setEndAfter(element.lastChild);

    const selection = document.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);

    element.focus();
  }
}

function unloadEmoteMenu() {
  shadowDOM.unmount(ShadowDOMComponentIds.EMOTE_MENU);
}

function loadEmoteMenu(onMount, onError) {
  if (shadowDOM.isMounted(ShadowDOMComponentIds.EMOTE_MENU)) {
    onMount();
  }

  shadowDOM.mount(
    ShadowDOMComponentIds.EMOTE_MENU,
    <SafeEmoteMenu
      onError={onError}
      onMount={onMount}
      setHandleOpen={setHandleOpen}
      appendToChat={appendToChat}
      boundingQuerySelector={BOUNDING_QUERY_SELECTOR}
      emoteMenuToggleButtonSelector={EMOTE_MENU_TOGGLE_BUTTON_SELECTOR}
      offsetOptions={{mainAxis: 8, crossAxis: -8}}
    />
  );
}

function loadButton() {
  const container = document.getElementById(BTTV_EMOTE_PICKER_BUTTON_CONTAINER_ID);
  if (container != null) {
    return;
  }

  const nativeButton = document.querySelector(NATIVE_EMOTE_MENU_BUTTON_CONTAINER_SELECTOR);
  if (nativeButton == null) {
    return;
  }

  const buttonContainer = document.createElement('div');
  buttonContainer.setAttribute('id', BTTV_EMOTE_PICKER_BUTTON_CONTAINER_ID);
  nativeButton.parentElement.insertBefore(buttonContainer, nativeButton);
  nativeButton.classList.add(styles.hideEmoteMenuButton);

  const button = document.createElement('button');
  button.classList.add(styles.button);
  buttonContainer.appendChild(button);
  button.addEventListener('click', () => handleOpen?.());
}

function unloadButton() {
  const container = document.getElementById(BTTV_EMOTE_PICKER_BUTTON_CONTAINER_ID);
  if (container != null) {
    container.remove();
  }

  const nativeButton = document.querySelector(NATIVE_EMOTE_MENU_BUTTON_CONTAINER_SELECTOR);
  if (nativeButton != null) {
    nativeButton.classList.remove(styles.hideEmoteMenuButton);
  }
}

class EmoteMenuModule {
  constructor() {
    domObserver.on(CHAT_BUTTON_CONTAINER_SELECTOR, (node, isConnected) => {
      if (!isConnected) {
        return;
      }

      this.load();
    });
    watcher.on('load.youtube', () => this.load());
    settings.on(`changed.${SettingIds.EMOTE_MENU}`, () => this.load());
  }

  load() {
    if (getCurrentUser() == null) {
      return;
    }

    const emoteMenuValue = settings.get(SettingIds.EMOTE_MENU);
    const emoteMenuEnabled = emoteMenuValue !== EmoteMenuTypes.NONE;

    if (emoteMenuEnabled) {
      loadEmoteMenu(loadButton, unloadButton);
    } else {
      unloadButton();
      unloadEmoteMenu();
    }
  }
}

export default EmoteMenuModule;
