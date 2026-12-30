import {ChatFlags, PlatformTypes, SettingIds} from '@/constants';
import settings from '@/settings';
import {hasFlag} from '@/utils/flags';
import {loadModuleForPlatforms} from '@/utils/modules';
import twitch from '@/utils/twitch';
import watcher from '@/watcher';
import styles from './styles.module.css';

function watchStreaksHidden() {
  return !hasFlag(settings.get(SettingIds.CHAT), ChatFlags.WATCH_STREAKS);
}

class HideWatchStreaksModule {
  constructor() {
    watcher.on('chat.message.handler', (message) => this.handleMessage(message));
    watcher.on('load', this.toggleWatchStreakCallouts);
    settings.on(`changed.${SettingIds.CHAT}`, this.toggleWatchStreakCallouts);
  }

  handleMessage({message, preventDefault}) {
    // Watch streaks are delivered to chat as "viewer milestone" messages.
    if (watchStreaksHidden() && message.type === twitch.getTMIActionTypes()?.VIEWER_MILESTONE) {
      preventDefault();
    }
  }

  toggleWatchStreakCallouts() {
    document.body.classList.toggle(styles.hideWatchStreakCallouts, watchStreaksHidden());
  }
}

export default loadModuleForPlatforms([PlatformTypes.TWITCH, () => new HideWatchStreaksModule()]);
