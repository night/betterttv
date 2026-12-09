import clickableStyles from '@/common/styles/Clickable.module.css';
import openEmoteModal from './openEmoteModal';

function handleClick(event) {
  // keep the click from reaching twitch's own emote/viewer card handlers
  event.preventDefault();
  event.stopPropagation();

  openEmoteModal(event.currentTarget.__bttvEmoteModal);
}

export function bindEmoteModal(element, {emote}) {
  element.__bttvEmoteModal = emote;

  element.classList.add(clickableStyles.clickable);
  element.addEventListener('click', handleClick);
}
