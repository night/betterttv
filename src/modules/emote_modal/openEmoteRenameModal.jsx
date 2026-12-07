import {modals} from '@mantine/modals';
import React from 'react';
import {openModal} from '@/common/utils/modal';
import EmoteRenameForm from './EmoteRenameForm';

// over the emote modal, which stays open beneath it
export default function openEmoteRenameModal({emote, liveEmote, destination, title}) {
  function handleClose() {
    modals.close(modalId);
  }

  const modalId = openModal({
    title,
    description: (
      <EmoteRenameForm emote={emote} liveEmote={liveEmote} destination={destination} onClose={handleClose} />
    ),
  });
  return modalId;
}
