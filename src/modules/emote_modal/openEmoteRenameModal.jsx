import {Button, TextInput} from '@mantine/core';
import {modals} from '@mantine/modals';
import React, {useCallback, useState} from 'react';
import {openModal} from '@/common/utils/modal';
import formatMessage from '@/i18n/index';
import styles from './EmoteModal.module.css';
import EmotePreview from './EmotePreview';
import {renameLiveEmote} from './store';

// the website's and the api's rules for a code that isn't an admin's
const CODE_MIN_LENGTH = 4;
const CODE_MAX_LENGTH = 25;

// what's wrong with a rename, as the field's error; null when it's fine
function getRenameError(code) {
  if (code.length < CODE_MIN_LENGTH || code.length > CODE_MAX_LENGTH) {
    return formatMessage(
      {defaultMessage: 'Use {min} to {max} characters.'},
      {min: CODE_MIN_LENGTH, max: CODE_MAX_LENGTH}
    );
  }
  if (!/^[a-zA-Z0-9]+$/.test(code)) {
    return formatMessage({defaultMessage: 'Use only letters and numbers.'});
  }
  if (!/[A-Z]/.test(code)) {
    return formatMessage({defaultMessage: 'Include at least one capital letter.'});
  }
  return null;
}

// the api's refusal of a code ("invalid emote code (<reason>)") as the field's error, else null
function getRenameErrorFromServer(message) {
  const match = /^invalid emote code \((.*)\)$/.exec(message ?? '');
  if (match == null) {
    return null;
  }
  const reason = match[1];
  if (reason.includes('already exists')) {
    return formatMessage({defaultMessage: 'That code is already taken.'});
  }
  return `${reason.charAt(0).toUpperCase()}${reason.slice(1)}.`;
}

// the website's rename dialog: left blank, or set back to the emote's own code, it clears the rename
function EmoteRenameForm({emote, liveEmote, destination, onClose}) {
  const original = liveEmote.codeOriginal ?? liveEmote.code;
  // a rename that isn't set yet starts blank, the original code showing as the placeholder
  const initialCode = liveEmote.codeOriginal != null ? liveEmote.code : '';
  const [code, setCode] = useState(initialCode);
  const [error, setError] = useState(null);
  const [pending, setPending] = useState(false);

  const handleChange = useCallback((event) => {
    setCode(event.currentTarget.value);
    setError(null);
  }, []);

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault();
      const trimmed = code.trim();
      const cleared = trimmed === '' || trimmed === original;
      const codeError = cleared ? null : getRenameError(trimmed);
      if (codeError != null) {
        setError(codeError);
        return;
      }

      setPending(true);
      try {
        await renameLiveEmote(liveEmote.id, destination, cleared ? null : trimmed);
        onClose();
      } catch (renameError) {
        const message = renameError.data?.message;
        setError(getRenameErrorFromServer(message) ?? message ?? formatMessage({defaultMessage: "Couldn't rename"}));
        setPending(false);
      }
    },
    [code, destination, liveEmote.id, onClose, original]
  );

  return (
    <form onSubmit={handleSubmit}>
      <div className={styles.content}>
        <EmotePreview emote={emote} />
        <TextInput
          size="lg"
          aria-label={formatMessage({defaultMessage: 'Code'})}
          placeholder={original}
          maxLength={CODE_MAX_LENGTH}
          autoComplete="off"
          spellCheck={false}
          data-autofocus
          value={code}
          error={error}
          onChange={handleChange}
        />
      </div>
      <div className={styles.footer}>
        <Button variant="elevated" size="lg" disabled={pending} onClick={onClose}>
          {formatMessage({defaultMessage: 'Cancel'})}
        </Button>
        <Button
          type="submit"
          variant="elevated"
          color="contrast"
          size="lg"
          loading={pending}
          disabled={code === initialCode}>
          {formatMessage({defaultMessage: 'Save'})}
        </Button>
      </div>
    </form>
  );
}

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
}
