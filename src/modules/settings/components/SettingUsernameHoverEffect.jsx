import {Text} from '@mantine/core';
import classNames from 'classnames';
import {X} from 'lucide-react';
import React from 'react';
import {updateUsernameHoverEffect} from '../../../actions/account';
import UsernameEffectText from '../../../common/components/UsernameEffectText';
import useCurrentUser from '../../../common/hooks/CurrentUser';
import useUsernameEffectSetting, {NONE} from '../../../common/hooks/UsernameEffectSetting';
import effects from '../../../common/styles/UsernameEffects.module.css';
import {openSignInModal, openSubscriptionUpgradeModal} from '../../../common/utils/modal';
import {UsernameHoverEffects} from '../../../constants';
import formatMessage from '../../../i18n/index';
import useAuthStore from '../../../stores/auth';
import {useUsernameLook} from '../../../stores/username-looks';
import {isUserPro} from '../../../utils/pro';
import {getCurrentUser, getPreviewDisplayName} from '../../../utils/user';
import SettingRadioCard from './SettingRadioCard';
import SettingRadioCardGroup from './SettingRadioCardGroup';
import styles from './SettingUsernameEffect.module.css';

const EFFECT_CARDS = [
  {value: UsernameHoverEffects.WAVE, label: formatMessage({defaultMessage: 'Wave'})},
  {value: UsernameHoverEffects.BOUNCE, label: formatMessage({defaultMessage: 'Bounce'})},
  {value: UsernameHoverEffects.FLIP, label: formatMessage({defaultMessage: 'Flip'})},
  {
    value: UsernameHoverEffects.SNOWFALL,
    label: formatMessage({defaultMessage: 'Snowfall'}),
    season: formatMessage({defaultMessage: '(Active in December)'}),
  },
  {
    value: UsernameHoverEffects.HEARTS,
    label: formatMessage({defaultMessage: 'Hearts'}),
    season: formatMessage({defaultMessage: '(Active in February)'}),
  },
  {
    value: UsernameHoverEffects.EGGS,
    label: formatMessage({defaultMessage: 'Eggs'}),
    season: formatMessage({defaultMessage: '(Active in April)'}),
  },
  {
    value: UsernameHoverEffects.BATS,
    label: formatMessage({defaultMessage: 'Bats'}),
    season: formatMessage({defaultMessage: '(Active in October)'}),
  },
];

const UsernameHoverEffectRequirementDisplayTitleByEffect = {
  [UsernameHoverEffects.WAVE]: formatMessage({defaultMessage: 'Wave Effect'}),
  [UsernameHoverEffects.BOUNCE]: formatMessage({defaultMessage: 'Bounce Effect'}),
  [UsernameHoverEffects.FLIP]: formatMessage({defaultMessage: 'Flip Effect'}),
  [UsernameHoverEffects.SNOWFALL]: formatMessage({defaultMessage: 'Snowfall Effect'}),
  [UsernameHoverEffects.HEARTS]: formatMessage({defaultMessage: 'Hearts Effect'}),
  [UsernameHoverEffects.EGGS]: formatMessage({defaultMessage: 'Eggs Effect'}),
  [UsernameHoverEffects.BATS]: formatMessage({defaultMessage: 'Bats Effect'}),
};

const UsernameHoverEffectRequirementDisplayTextByEffect = {
  [UsernameHoverEffects.WAVE]: formatMessage({defaultMessage: 'Rewarded to any Pro user.'}),
  [UsernameHoverEffects.BOUNCE]: formatMessage({defaultMessage: 'Rewarded to any Pro user.'}),
  [UsernameHoverEffects.FLIP]: formatMessage({defaultMessage: 'Rewarded to any annual Pro user.'}),
  [UsernameHoverEffects.SNOWFALL]: formatMessage({defaultMessage: 'Rewarded to any Pro user.'}),
  [UsernameHoverEffects.HEARTS]: formatMessage({defaultMessage: 'Rewarded to any Pro user.'}),
  [UsernameHoverEffects.EGGS]: formatMessage({defaultMessage: 'Rewarded to any Pro user.'}),
  [UsernameHoverEffects.BATS]: formatMessage({defaultMessage: 'Rewarded to any Pro user.'}),
};

function isEligibleForUsernameHoverEffect(eligibility, value) {
  return eligibility?.usernameHoverEffects?.[value] === true;
}

function UsernameHoverEffectPreviewText({value, className, children}) {
  const usernameEffect = useUsernameLook('usernameEffect');
  const usernameFont = useUsernameLook('usernameFont');

  return (
    <Text truncate size="xl" className={classNames(className, styles.flavorUsername)}>
      <UsernameEffectText effect={usernameEffect} hoverEffect={value} font={usernameFont}>
        {children}
      </UsernameEffectText>
    </Text>
  );
}

function UsernameHoverEffectRequirementDisplay({value, displayName}) {
  return (
    <div className={styles.usernameEffectRequirement}>
      <div className={classNames(styles.usernamePreview, effects.hoverTrigger)}>
        <UsernameHoverEffectPreviewText value={value} className={styles.previewUsername}>
          {displayName}
        </UsernameHoverEffectPreviewText>
      </div>
      <Text c="dimmed" size="lg">
        {UsernameHoverEffectRequirementDisplayTextByEffect[value]}
      </Text>
    </div>
  );
}

function openUsernameHoverEffectSubscriptionUpgradeModal(value, callback) {
  const displayName = getPreviewDisplayName(getCurrentUser(), useAuthStore.getState().user);
  // a pro user can only ever be missing flip, which upgrading to annual unlocks
  const upgradeDisabled = isUserPro(useAuthStore.getState().user) && value !== UsernameHoverEffects.FLIP;

  return openSubscriptionUpgradeModal(
    {
      title: UsernameHoverEffectRequirementDisplayTitleByEffect[value],
      children: <UsernameHoverEffectRequirementDisplay value={value} displayName={displayName} />,
      confirmProps: {size: 'lg', variant: 'elevated', color: 'contrast', disabled: upgradeDisabled},
    },
    callback
  );
}

function openUsernameHoverEffectSignInModal(value, callback) {
  const displayName = getPreviewDisplayName(getCurrentUser(), useAuthStore.getState().user);

  return openSignInModal(
    {
      title: UsernameHoverEffectRequirementDisplayTitleByEffect[value],
      children: <UsernameHoverEffectRequirementDisplay value={value} displayName={displayName} />,
    },
    callback
  );
}

function SettingUsernameHoverEffect() {
  const currentUser = useCurrentUser();
  const user = useAuthStore((state) => state.user);
  const previewDisplayName = getPreviewDisplayName(currentUser, user);

  const [value, handleChange, isLocked] = useUsernameEffectSetting({
    userField: 'usernameHoverEffect',
    saveEffect: updateUsernameHoverEffect,
    isEligible: isEligibleForUsernameHoverEffect,
    openSignInModal: openUsernameHoverEffectSignInModal,
    openUpgradeModal: openUsernameHoverEffectSubscriptionUpgradeModal,
  });

  return (
    <SettingRadioCardGroup value={value} onChange={handleChange} capAtFourPerRow>
      <SettingRadioCard
        key={NONE}
        value={NONE}
        className={styles.usernameCard}
        tooltip={formatMessage({defaultMessage: 'Disable effect'})}
        ariaLabel={formatMessage({defaultMessage: 'Disable effect'})}
        withIndicators={false}>
        <X className={styles.cardIcon} />
      </SettingRadioCard>
      {EFFECT_CARDS.map(({value: effectValue, label, season}) => (
        <SettingRadioCard
          key={effectValue}
          value={effectValue}
          locked={isLocked(effectValue)}
          className={classNames(styles.usernameCard, effects.hoverTrigger)}
          tooltip={
            season != null ? (
              <div className={styles.tooltipLines}>
                <div>{label}</div>
                <div>{season}</div>
              </div>
            ) : (
              label
            )
          }
          ariaLabel={label}
          withIndicators={false}>
          <UsernameHoverEffectPreviewText value={effectValue}>{previewDisplayName}</UsernameHoverEffectPreviewText>
        </SettingRadioCard>
      ))}
    </SettingRadioCardGroup>
  );
}

export default SettingUsernameHoverEffect;
