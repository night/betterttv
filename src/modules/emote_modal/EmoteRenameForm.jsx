import {Button, TextInput} from '@mantine/core';
import React, {useCallback, useState} from 'react';
import formatMessage from '@/i18n/index';
import {CODE_MAX_LENGTH, getRenameError, getRenameErrorFromServer} from './emote-code';
import styles from './EmoteModal.module.css';
import EmotePreview from './EmotePreview';
import {renameLiveEmote} from './store';

// the website's rename dialog: left blank, or set back to the emote's own code, it clears the rename
export default function EmoteRenameForm({emote, liveEmote, destination, onClose}) {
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
