import formatMessage from '@/i18n/index';

// the website's rename rules (betterttv-web/src/lib/emote-code.ts), which mirror the api: the rename
// route's schema, then validateEmoteCode
const RENAME_MIN_LENGTH = 3;
const RENAME_MAX_LENGTH = 32;
const CODE_MIN_LENGTH = 4;
export const CODE_MAX_LENGTH = 25;

function lengthError(min, max) {
  return formatMessage({defaultMessage: 'Use {min} to {max} characters.'}, {min, max});
}

// what's wrong with a rename, as the field's error; null when it's fine
export function getRenameError(code) {
  if (code.length < RENAME_MIN_LENGTH || code.length > RENAME_MAX_LENGTH) {
    return lengthError(RENAME_MIN_LENGTH, RENAME_MAX_LENGTH);
  }
  if (code.length < CODE_MIN_LENGTH || code.length > CODE_MAX_LENGTH) {
    return lengthError(CODE_MIN_LENGTH, CODE_MAX_LENGTH);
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
export function getRenameErrorFromServer(message) {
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
