import classNames from 'classnames';
import React, {useMemo} from 'react';
import effects from '@/common/styles/UsernameEffects.module.css';
import fonts from '@/common/styles/UsernameFonts.module.css';
import {shouldReduceMotion} from '@/common/utils/reduced-motion';
import {isSeasonalUsernameHoverEffect} from '@/common/utils/seasonal-hover-effect';
import {CHAT_COLOR_USERNAME_EFFECTS, UsernameHoverEffects} from '@/constants';
import twitch from '@/utils/twitch';

export default function UsernameEffectText({effect, hoverEffect, font, className, children}) {
  const chatColor = useMemo(() => twitch.getCurrentUserChatColor(), []);
  const effectClassName = effect != null ? effects[effect] : null;
  const hoverEffectClassName = hoverEffect != null && !shouldReduceMotion() ? effects[hoverEffect] : null;
  const style =
    effectClassName != null && CHAT_COLOR_USERNAME_EFFECTS.includes(effect) && chatColor != null
      ? {color: chatColor}
      : undefined;

  const isSeasonal = isSeasonalUsernameHoverEffect(hoverEffect);

  const text = (
    <span
      className={classNames(className, effectClassName, isSeasonal ? null : hoverEffectClassName, fonts[font])}
      style={style}
      data-bttv-name={
        hoverEffectClassName != null && hoverEffect === UsernameHoverEffects.FLIP && typeof children === 'string'
          ? children
          : undefined
      }>
      {children}
    </span>
  );

  if (!isSeasonal || hoverEffectClassName == null) {
    return text;
  }

  return <span className={classNames(effects.season, hoverEffectClassName)}>{text}</span>;
}
