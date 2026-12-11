import api from '@/utils/api';

export async function getGlobalEmotes() {
  return api.get('cached/emotes/global');
}

export async function getFrankerFaceZGlobalEmotes() {
  return api.get('cached/frankerfacez/emotes/global');
}

export async function getFrankerFaceZChannelEmotes(provider, userId) {
  return api.get(`cached/frankerfacez/users/${provider}/${userId}`);
}

export async function addSharedEmote(emoteId, userId, emoteSetId) {
  return api.put(`emotes/${emoteId}/shared/${userId}/${emoteSetId}`);
}

export async function removeSharedEmote(emoteId, userId, emoteSetId) {
  return api.delete(`emotes/${emoteId}/shared/${userId}/${emoteSetId}`);
}

// null puts back the emote's own code
export async function setSharedEmoteCode(emoteId, userId, emoteSetId, code) {
  return api.put(`emotes/${emoteId}/shared/${userId}/${emoteSetId}/code`, {body: {code}});
}

export async function addPersonalEmote(emoteId, userId) {
  return api.put(`emotes/${emoteId}/personal/${userId}`);
}

export async function getEmoteSets(userId) {
  return api.get(`users/${userId}/emote_sets`);
}

export async function getEmoteAvailability(emoteId) {
  return api.get(`emotes/${emoteId}/availability`);
}

export async function getEmote(emoteId) {
  return api.get(`emotes/${emoteId}`);
}
