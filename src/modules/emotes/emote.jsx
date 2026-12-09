import React from 'react';
import EmoteTooltipContent from '@/common/components/EmoteTooltipContent';
import emoteTooltipStyles from '@/common/components/EmoteTooltipContent.module.css';
import {EmoteCategories, EmoteTypeFlags, SettingIds} from '@/constants';
import {bindEmoteModal} from '@/modules/emote_modal/index';
import {bindTooltip} from '@/modules/tooltip/index';
import settings from '@/settings';
import {getCanonicalEmoteId} from '@/utils/emote';
import {hasFlag} from '@/utils/flags';
import {createSrc, createSrcSet} from '@/utils/image';

export default class Emote {
  constructor({
    id,
    category,
    channel,
    code,
    images,
    animated = null,
    restrictionCallback = null,
    metadata = null,
    modifier,
    parentCategory = null,
  }) {
    this.id = id;
    this.category = category;
    this.channel = channel;
    this.code = code;
    this.restrictionCallback = restrictionCallback;
    this.images = images;
    this.animated = animated;
    this.metadata = metadata;
    this.modifier = modifier ?? false;
    this.parentCategory = parentCategory;
  }

  clone(extraProps = {}) {
    return new Emote({...this, ...extraProps});
  }

  isUsable(channel, user) {
    return this.restrictionCallback ? this.restrictionCallback(channel, user) : true;
  }

  get canonicalId() {
    const {provider} = this.category;
    if (provider == null) {
      throw new Error('cannot create canonical id from null provider');
    }
    return getCanonicalEmoteId(this.id, provider);
  }

  render(prefixModifiers, suffixModifiers, classNames) {
    const categoryClass = this.category.id;
    const idClass = `${this.category.id}-emo-${this.id}`;

    const emotesSettingValue = settings.get(SettingIds.EMOTES);
    const showAnimatedEmotes =
      this.category.id === EmoteCategories.BETTERTTV_PERSONAL
        ? hasFlag(emotesSettingValue, EmoteTypeFlags.ANIMATED_PERSONAL_EMOTES)
        : hasFlag(emotesSettingValue, EmoteTypeFlags.ANIMATED_EMOTES);
    const shouldRenderStatic = this.animated && !showAnimatedEmotes;

    const container = document.createElement('div');
    container.classList.add('bttv-emote', categoryClass, idClass);
    if (classNames != null && classNames.length > 0) {
      container.classList.add(...classNames);
    }
    if (shouldRenderStatic) {
      container.classList.add('bttv-animated-static-emote');
    }
    if (this.metadata?.isOverlay === true) {
      container.classList.add('bttv-emote-overlay');
    }

    const image = new Image();
    image.classList.add('chat-line__message--emote', 'bttv-emote-image');
    image.src = createSrc(this.images, shouldRenderStatic);
    image.srcset = createSrcSet(this.images, shouldRenderStatic);
    image.alt = `${prefixModifiers != null && prefixModifiers.length > 0 ? `${prefixModifiers.join(' ')} ` : ''}${
      this.code
    }${suffixModifiers != null && suffixModifiers.length > 0 ? ` ${suffixModifiers.join(' ')}` : ''}`;
    if (shouldRenderStatic) {
      image.__bttvStaticSrc = image.src;
      image.__bttvStaticSrcSet = image.srcset;
      image.__bttvAnimatedSrc = createSrc(this.images);
      image.__bttvAnimatedSrcSet = createSrcSet(this.images);
    }
    container.appendChild(image);

    this.bindTooltipAndModal(container, image);

    return container;
  }

  bindTooltipAndModal(element, image) {
    const channelName = this.channel && (this.channel.displayName || this.channel.name);

    bindTooltip(element, {
      content: (
        <EmoteTooltipContent
          imageSrc={createSrc(this.images, false, '4x')}
          sourceImage={image}
          code={this.code}
          provider={this.category.displayName}
          channelName={channelName}
        />
      ),
      className: emoteTooltipStyles.emote,
    });

    if (this.category.id !== EmoteCategories.BETTERTTV_EMOJI) {
      bindEmoteModal(element, {emote: this});
    }
  }
}
