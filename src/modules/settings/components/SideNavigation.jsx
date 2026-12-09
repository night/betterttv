import {ActionIcon, Button, Overlay, useMantineTheme} from '@mantine/core';
import classNames from 'classnames';
import {ExternalLink, Flame, PanelLeftClose, Star, TriangleAlert} from 'lucide-react';
import React, {use, useCallback, useMemo} from 'react';
import {useShallow} from 'zustand/react/shallow';
import ProBadge from '@/common/components/ProBadge';
import Scrollbar from '@/common/components/Scrollbar';
import UserAvatar from '@/common/components/UserAvatar';
import UsernameEffectText from '@/common/components/UsernameEffectText';
import useCurrentUser from '@/common/hooks/CurrentUser';
import {PageDecendants, PageTypes} from '@/constants';
import formatMessage from '@/i18n/index';
import {PageContext} from '@/modules/settings/contexts/PageContext';
import {useUnseenSettingPanelIds} from '@/modules/settings/stores/promotion-store';
import useAuthStore from '@/stores/auth';
import {useUsernameLook} from '@/stores/username-looks';
import extension from '@/utils/extension';
import {isUserPro} from '@/utils/pro';
import {getCurrentUserProfilePicture} from '@/utils/user';
import clickableStyles from './ClickableContainer.module.css';
import SettingsSearch from './SettingsSearch';
import styles from './SideNavigation.module.css';

function CloseMenuButton({onClick, className}) {
  return (
    <ActionIcon
      radius="lg"
      variant="subtle"
      size="xl"
      onClick={onClick}
      aria-label={formatMessage({defaultMessage: 'Close'})}
      className={className}>
      <PanelLeftClose className={styles.closeButtonIcon} />
    </ActionIcon>
  );
}

function NavigationButton({children, onClick, href, active, label, className, rightSection}) {
  const {primaryColor} = useMantineTheme();
  const activeColor = active ? primaryColor : undefined;
  const linkProps = href != null ? {component: 'a', href, target: '_blank', rel: 'noreferrer'} : null;

  return (
    <Button
      {...linkProps}
      variant="light"
      size="lg"
      radius="lg"
      onClick={onClick}
      color={activeColor}
      className={classNames(styles.navigationButton, className)}
      classNames={{section: styles.navigationSection, label: styles.navigationLabel}}
      leftSection={children}
      rightSection={rightSection}
      data-active={active}>
      {label}
    </Button>
  );
}

function CategoryButton({category, active, hasPromotion, onClick}) {
  const handleClick = useCallback(() => onClick(category.id), [onClick, category.id]);

  return (
    <NavigationButton
      className={classNames(clickableStyles.clickableContainer, styles.categoryButton)}
      active={active}
      onClick={handleClick}
      label={category.label}
      rightSection={hasPromotion && !active ? <span className={styles.promotionDot} /> : undefined}>
      <category.icon className={styles.navigationIcon} />
    </NavigationButton>
  );
}

function UserSettingsNavigationButton({active, onClick}) {
  const currentUser = useCurrentUser();
  const {bttvUser, accountMismatch} = useAuthStore(
    useShallow((state) => ({bttvUser: state.user, accountMismatch: state.accountMismatch}))
  );
  const usernameEffect = useUsernameLook('usernameEffect');
  const usernameFont = useUsernameLook('usernameFont');
  const avatarSrc = bttvUser?.avatar ?? getCurrentUserProfilePicture();
  const avatarUser = useMemo(
    () => ({
      name: bttvUser?.name ?? currentUser?.name ?? '',
      displayName: bttvUser?.displayName ?? currentUser?.displayName,
      avatar: avatarSrc,
    }),
    [bttvUser, currentUser, avatarSrc]
  );

  return (
    <NavigationButton
      active={active}
      onClick={onClick}
      className={classNames(clickableStyles.clickableContainer, styles.userSettingsNavigationButton)}
      label={
        bttvUser?.displayName != null ? (
          <UsernameEffectText effect={usernameEffect} font={usernameFont} className={styles.displayName}>
            {bttvUser.displayName}
          </UsernameEffectText>
        ) : (
          <span className={styles.displayName}>
            {currentUser?.displayName ?? formatMessage({defaultMessage: 'User Settings'})}
          </span>
        )
      }
      rightSection={
        accountMismatch ? <TriangleAlert className={styles.warningIcon} /> : isUserPro(bttvUser) ? <ProBadge /> : null
      }>
      <UserAvatar user={avatarUser} size={24} />
    </NavigationButton>
  );
}

function SideNavigation({open, setOpen}) {
  const {page, setPage, categories, activeCategory, handleGotoCategory} = use(PageContext);
  const close = useCallback(() => setOpen(false), [setOpen]);
  const isSettingsPage = page === PageTypes.SETTINGS || PageDecendants[PageTypes.SETTINGS]?.includes(page);

  const unseenPanelIds = useUnseenSettingPanelIds();

  const handleNavigate = useCallback(
    (nextPage) => {
      setPage(nextPage);
      close();
    },
    [setPage, close]
  );

  const handleCategoryClick = useCallback(
    (categoryId) => {
      handleGotoCategory(categoryId);
      close();
    },
    [handleGotoCategory, close]
  );

  return (
    <React.Fragment>
      <div className={classNames(styles.sidenavContainer, {[styles.open]: open})}>
        <div className={styles.header}>
          <SettingsSearch onAccept={close} />
          <CloseMenuButton onClick={close} className={styles.closeButton} />
        </div>
        <Scrollbar mirrorPadding className={styles.settingsScrollArea}>
          {categories.map((category) => (
            <CategoryButton
              key={category.id}
              category={category}
              active={isSettingsPage && category.id === activeCategory.id}
              hasPromotion={category.settings.some((setting) => unseenPanelIds.has(setting.settingPanelId))}
              onClick={handleCategoryClick}
            />
          ))}
        </Scrollbar>
        <div className={styles.userSettingsContainer}>
          <NavigationButton
            className={classNames(clickableStyles.clickableContainer, styles.categoryButton)}
            active={page === PageTypes.PRO_HOME}
            onClick={() => handleNavigate(PageTypes.PRO_HOME)}
            label={formatMessage({defaultMessage: 'BetterTTV Pro'})}>
            <Flame className={styles.navigationIcon} />
          </NavigationButton>
          <NavigationButton
            className={classNames(clickableStyles.clickableContainer, styles.categoryButton, styles.externalLinkButton)}
            href={extension.reviewUrl()}
            label={formatMessage({defaultMessage: 'Leave us a review'})}
            rightSection={<ExternalLink className={styles.externalLinkIcon} />}>
            <Star className={styles.navigationIcon} />
          </NavigationButton>
          <UserSettingsNavigationButton
            active={page === PageTypes.USER_SETTINGS}
            onClick={() => handleNavigate(PageTypes.USER_SETTINGS)}
          />
        </div>
      </div>
      <Overlay onClick={close} className={classNames(styles.overlay, {[styles.overlayOpen]: open})} />
    </React.Fragment>
  );
}

export default SideNavigation;
