import {DateTime} from 'luxon';

const OBJECT_ID_REGEX = /^[0-9a-f]{24}$/;

// an object id's leading four bytes are its creation time
export function getObjectIdTimestamp(objectId) {
  if (!OBJECT_ID_REGEX.test(objectId)) {
    return null;
  }

  return DateTime.fromSeconds(parseInt(objectId.slice(0, 8), 16));
}

// betterttv.com writes object ids as 17 base58 characters (the bitcoin alphabet) in its links
const SHORT_ID_ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
const SHORT_ID_REGEX = new RegExp(`^[${SHORT_ID_ALPHABET}]{17}$`);
const MAX_OBJECT_ID = (1n << 96n) - 1n;

// the object id a betterttv.com link segment names (hex or short), or null when it names none
export function decodeUrlObjectId(segment) {
  if (OBJECT_ID_REGEX.test(segment.toLowerCase())) {
    return segment.toLowerCase();
  }

  if (!SHORT_ID_REGEX.test(segment)) {
    return null;
  }

  let value = 0n;
  for (const character of segment) {
    value = value * 58n + BigInt(SHORT_ID_ALPHABET.indexOf(character));
  }
  return value <= MAX_OBJECT_ID ? value.toString(16).padStart(24, '0') : null;
}
