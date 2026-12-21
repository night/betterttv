import {UsernameHoverEffects} from '@/constants';

const MONTH_BY_USERNAME_HOVER_EFFECT = {
  [UsernameHoverEffects.SNOWFALL]: 11,
  [UsernameHoverEffects.HEARTS]: 1,
  [UsernameHoverEffects.EGGS]: 3,
  [UsernameHoverEffects.BATS]: 9,
};

export function isSeasonalUsernameHoverEffect(usernameHoverEffect) {
  return MONTH_BY_USERNAME_HOVER_EFFECT[usernameHoverEffect] != null;
}

export function isUsernameHoverEffectInSeason(usernameHoverEffect) {
  const month = MONTH_BY_USERNAME_HOVER_EFFECT[usernameHoverEffect];
  return month == null || new Date().getMonth() === month;
}
