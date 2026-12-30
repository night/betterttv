import {wasSeventvInstalled} from '@/utils/seventv';

export const NODE_ENV = process.env.NODE_ENV;
export const EXT_VER = process.env.EXT_VER;
export const GIT_REV = process.env.GIT_REV;
export const CDN_ENDPOINT = process.env.CDN_ENDPOINT;
export const SENTRY_URL = process.env.SENTRY_URL;
export const OAUTH2_CLIENT_ID = process.env.OAUTH2_CLIENT_ID;
export const OAUTH2_REDIRECT_URI = process.env.OAUTH2_REDIRECT_URI;
export const API_ENDPOINT = process.env.API_ENDPOINT;
export const API_VERSION = process.env.API_VERSION;
export const SOCKET_ENDPOINT = process.env.SOCKET_ENDPOINT;

export const CLOUD_BACKUP_SETTINGS_STORAGE_KEY = 'cloudBackupSettings';

export const SettingIds = {
  ANON_CHAT: 'anonChat',
  ANON_CHAT_WHITELISTED_CHANNELS: 'anonChatWhitelistedChannels',
  ANON_CHAT_BLACKLISTED_CHANNELS: 'anonChatBlacklistedChannels',
  AUTO_THEATRE_MODE: 'autoTheatreMode',
  AUTO_JOIN_RAIDS: 'autoJoinRaids',
  AUTO_JOIN_RAIDS_WHITELISTED_CHANNELS: 'autoJoinRaidsWhitelistedChannels',
  AUTO_JOIN_RAIDS_BLACKLISTED_CHANNELS: 'autoJoinRaidsBlacklistedChannels',
  AUTO_MOD_VIEW: 'autoModView',
  AUTO_CLAIM: 'autoClaim',
  CHANNEL_POINTS: 'channelPoints',
  SPLIT_CHAT: 'splitChat',
  SPLIT_CHAT_COLOR: 'splitChatColor',
  REVERSE_CHAT_DIRECTION: 'reverseChatDirection',
  PINNED_HIGHLIGHTS: 'pinnedHighlights',
  MAX_PINNED_HIGHLIGHTS: 'maxPinnedHighlights',
  TIMEOUT_HIGHLIGHTS: 'timeoutHighlights',
  HIGHLIGHT_FEEDBACK: 'highlightFeedback',
  HIGHLIGHT_FIRST_TIME_CHATTERS: 'highlightFirstTimeChatters',
  CHAT_LAYOUT: 'chatLayout',
  TAB_COMPLETION_TOOLTIP: 'tabCompletionTooltip',
  TAB_COMPLETION_EMOTE_PRIORITY: 'tabCompletionEmotePriority',
  WHISPERS: 'whispers',
  SHOW_DIRECTORY_LIVE_TAB: 'showDirectoryLiveTab',
  CHANNEL_POINTS_MESSAGE_HIGHLIGHTS: 'channelPointsMessageHighlights',
  LEGACY_EMOTE_MENU: 'clickTwitchEmotes', // legacy
  EMOTE_MENU: 'emoteMenu',
  AUTO_THEME_MODE: 'autoThemeMode',
  DARKENED_MODE: 'darkenedMode',
  PRIME_PROMOTIONS: 'primePromotions',
  // HOST_BUTTON: 'hostButton', REMOVED, FOR REFERENCE ONLY
  PLAYER_EXTENSIONS: 'playerExtensions',
  CLICK_TO_PLAY: 'clickToPlay',
  EMOTE_AUTOCOMPLETE: 'emoteAutocomplete',
  MUTE_INVISIBLE_PLAYER: 'muteInvisiblePlayer',
  SCROLL_PLAYER_CONTROLS: 'scrollVolumeControl',
  DELETED_MESSAGES: 'deletedMessages',
  BLACKLIST_KEYWORDS: 'blacklistKeywords',
  HIGHLIGHT_KEYWORDS: 'highlightKeywords',
  TEXT_REPLACEMENTS: 'textReplacements',
  SIDEBAR: 'sidebar',
  EMOTES: 'emotes',
  CHAT: 'chat',
  AUTO_PLAY: 'autoPlay',
  USERNAMES: 'usernames',
  AUTO_LIVE_CHAT_VIEW: 'autoLiveChatView',
  EMOTE_MENU_WIDTH: 'emoteMenuWidth',
  HYPE_CHAT: 'hypeChat',
  PRIMARY_COLOR: 'primaryColor',
  CHATBOT_COMMAND_AUTOCOMPLETE: 'chatbotCommandAutocomplete',
  SELF_BOT: 'selfBot',
  SELF_BOT_COMMANDS_LIST: 'selfBotCommandsList',
  SELF_BOT_TIMERS_LIST: 'selfBotTimersList',
  REDUCED_MOTION: 'reducedMotion',
  ON_SCREEN_EFFECTS: 'onScreenEffects',
};

export const CategoryTypes = {
  CHAT: 1,
  DIRECTORY: 2,
  CHANNEL: 3,
};

export const ChatLayoutTypes = {
  LEFT: 1,
  RIGHT: 2,
};

export const DeletedMessageTypes = {
  DEFAULT: 0,
  SHOW: 1,
  HIDE: 2,
  HIGHLIGHT: 3,
};

export const EmoteMenuTypes = {
  NONE: 0,
  LEGACY_ENABLED: 1,
  ENABLED: 2,
};

export const SidebarFlags = {
  // 1 << 0: FRIENDS,
  RECOMMENDED_CHANNELS: 1 << 1,
  // 1 << 2: RECOMMENDED_FRIENDS,
  OFFLINE_FOLLOWED_CHANNELS: 1 << 3,
  AUTO_EXPAND_CHANNELS: 1 << 4,
  RECENTLY_WATCHED_CHANNELS: 1 << 5,
  SIMILAR_CHANNELS: 1 << 6,
  STORIES: 1 << 7,
  RECOMMENDED_CATEGORIES: 1 << 8,
  WATCH_STREAKS: 1 << 9,
  LUNA_GAMES: 1 << 10,
};

export const EmoteTypeFlags = {
  BTTV_EMOTES: 1 << 0,
  ANIMATED_EMOTES: 1 << 1,
  FFZ_EMOTES: 1 << 2,
  ANIMATED_PERSONAL_EMOTES: 1 << 3,
  SEVENTV_EMOTES: 1 << 4,
  EMOTE_MODIFIERS: 1 << 5,
  SEVENTV_UNLISTED_EMOTES: 1 << 6,
};

export const ChatFlags = {
  CHAT_REPLIES: 1 << 0,
  BITS: 1 << 1,
  CHAT_CLIPS: 1 << 2,
  VIEWER_GREETING: 1 << 3,
  SUB_NOTICE: 1 << 4,
  COMMUNITY_HIGHLIGHTS: 1 << 5,
  CHAT_MESSAGE_HISTORY: 1 << 6,
  AI_STREAM_SUMMARY: 1 << 7,
  WATCH_STREAKS: 1 << 8,
  CHAT_GIFS: 1 << 9,
};

export const ChannelPointsFlags = {
  CHANNEL_POINTS: 1 << 0,
  AUTO_CLAIM: 1 << 1,
  MESSAGE_HIGHLIGHTS: 1 << 2,
};

export const OnScreenEffectFlags = {
  ON_SCREEN_CELEBRATIONS: 1 << 0,
  HYPE_TRAIN_ANIMATIONS: 1 << 1,
};

export const AutoPlayFlags = {
  FP_VIDEO: 1 << 0,
  // HOST_MODE: 1 << 1,
  VOD_RECOMMENDATION_AUTOPLAY: 1 << 2,
  OFFLINE_CHANNEL_VIDEO: 1 << 3,
};

export const UsernameFlags = {
  READABLE: 1 << 0,
  COLORS: 1 << 1,
  LOCALIZED: 1 << 2,
  BADGES: 1 << 3,
};

export const AutoClaimFlags = {
  DROPS: 1 << 0,
  // MOMENTS: 1 << 1,
};

// Ensure this is in order of appearance in sidebar
export const PageTypes = {
  SETTINGS: 1,
  CHANGELOG: 2,
  USER_SETTINGS: 3,
  HIGHLIGHT_KEYWORDS: 4,
  BLACKLIST_KEYWORDS: 5,
  SELF_BOT_COMMANDS: 6,
  SELF_BOT_TIMERS: 7,
  PRO_HOME: 8,
  TEXT_REPLACEMENTS: 9,
};

export const PageDecendants = {
  [PageTypes.SETTINGS]: [
    PageTypes.HIGHLIGHT_KEYWORDS,
    PageTypes.BLACKLIST_KEYWORDS,
    PageTypes.TEXT_REPLACEMENTS,
    PageTypes.SELF_BOT_COMMANDS,
    PageTypes.SELF_BOT_TIMERS,
  ],
};

export const NavigationModeTypes = {
  MOUSE: 0,
  ARROW_KEYS: 1,
};

export const EmoteMenuModes = {
  EMOTES: 'emotes',
  GIFS: 'gifs',
};

export const EmoteProviders = {
  BETTERTTV: 'bttv',
  FRANKERFACEZ: 'ffz',
  TWITCH: 'twitch',
  YOUTUBE: 'youtube',
  SEVENTV: 'seventv',
};

export const EmoteAddDestinations = {
  CHANNEL: 'channel',
  PERSONAL: 'personal',
};

export const EmoteAvailabilityRestrictionTypes = {
  ALREADY_ADDED: 'ALREADY_ADDED',
  OWN_EMOTE: 'OWN_EMOTE',
  SHARING_DISABLED: 'SHARING_DISABLED',
  NOT_LIVE: 'NOT_LIVE',
  NOT_APPROVED: 'NOT_APPROVED',
  NO_SLOTS: 'NO_SLOTS',
};

export const AsyncStatuses = {
  IDLE: 'idle',
  PENDING: 'pending',
  ERROR: 'error',
};

export const EmoteCategories = {
  BETTERTTV_GLOBAL: 'bttv-global',
  BETTERTTV_CHANNEL: 'bttv-channel',
  BETTERTTV_PERSONAL: 'bttv-personal',
  BETTERTTV_EMOJI: 'bttv-emoji',
  FRANKERFACEZ_GLOBAL: 'ffz-global',
  FRANKERFACEZ_CHANNEL: 'ffz-channel',
  EMOJI_PEOPLE: 'emoji-people',
  EMOJI_NATURE: 'emoji-nature',
  EMOJI_FOODS: 'emoji-foods',
  EMOJI_ACTIVITIES: 'emoji-activities',
  EMOJI_TRAVEL: 'emoji-travel',
  EMOJI_OBJECTS: 'emoji-objects',
  EMOJI_SYMBOLS: 'emoji-symbols',
  EMOJI_FLAGS: 'emoji-flags',
  FAVORITES: 'favorites',
  FRECENTS: 'frecents',
  TWITCH_GLOBAL: 'twitch-global',
  TWITCH_GAMING: 'twitch-gaming',
  TWITCH_TURBO: 'twitch-turbo',
  TWITCH_UNLOCKED: 'twitch-unlocked',
  TWITCH_CHANNEL: (channelId) => `twitch-${channelId}`,
  YOUTUBE_GLOBAL: 'youtube-global',
  YOUTUBE_CHANNEL: (channelId) => `youtube-${channelId}`,
  SEVENTV_GLOBAL: 'seventv-global',
  SEVENTV_CHANNEL: 'seventv-channel',
};

export const DEFAULT_FREQUENT_EMOTES = {
  'twitch-305954156': {recentUses: [Date.now()], totalUses: 1, score: 100}, // PogChamp
  'twitch-120232': {recentUses: [Date.now()], totalUses: 1, score: 100}, // TriHard
  'twitch-425618': {recentUses: [Date.now()], totalUses: 1, score: 100}, // LUL
  'bttv-566ca06065dbbdab32ec054e': {recentUses: [Date.now()], totalUses: 1, score: 100}, // NaM
  'bttv-566ca38765dbbdab32ec0560': {recentUses: [Date.now()], totalUses: 1, score: 100}, // SourPls
  'bttv-566c9fc265dbbdab32ec053b': {recentUses: [Date.now()], totalUses: 1, score: 100}, // FeelsBadMan
  'bttv-566c9fde65dbbdab32ec053e': {recentUses: [Date.now()], totalUses: 1, score: 100}, // FeelsGoodMan
  'bttv-56e9f494fff3cc5c35e5287e': {recentUses: [Date.now()], totalUses: 1, score: 100}, // monkaS
  'bttv-555981336ba1901877765555': {recentUses: [Date.now()], totalUses: 1, score: 100}, // haHAA
};

export const EmoteMenuTips = {
  EMOTE_MENU_FAVORITE_EMOTE: 'emoteMenuTipClosedFavoriteEmote',
  EMOTE_MENU_PREVENT_CLOSE: 'emoteMenuTipClosedPreventClose',
  EMOTE_MENU_HOTKEY: 'emoteMenuTipClosedHotkey',
  EMOTE_MENU_REPLACE_DEFAULT: 'emoteMenuTipClosedReplaceDefault',
  EMOTE_MENU_CUSTOMIZE_ACCENT_COLOR: 'emoteMenuTipClosedCustomizeAccentColor',
};

export const SettingsPromotions = {
  // USERNAME_EFFECT: 'settingsPromotionDismissedUsernameEffect',
  // CHATBOT_COMMAND_AUTOCOMPLETE: 'settingsPromotionDismissedChatbotCommandAutocomplete',
  // SELF_BOT: 'settingsPromotionDismissedSelfBot',
  // SUBSCRIPTION_BADGE: 'settingsPromotionDismissedSubscriptionBadge',
  // SELF_BOT_TIMERS: 'settingsPromotionDismissedSelfBotTimers',
  // USERNAME_HOVER_EFFECT: 'settingsPromotionDismissedUsernameHoverEffect',
};

/** Default Mantine `theme.primaryColor` key when unset or invalid. */
export const DEFAULT_PRIMARY_COLOR = 'red';

export const SettingDefaultValues = {
  [SettingIds.ANON_CHAT]: false,
  [SettingIds.ANON_CHAT_WHITELISTED_CHANNELS]: [],
  [SettingIds.ANON_CHAT_BLACKLISTED_CHANNELS]: [],
  [SettingIds.AUTO_THEATRE_MODE]: false,
  [SettingIds.AUTO_JOIN_RAIDS]: true,
  [SettingIds.AUTO_JOIN_RAIDS_WHITELISTED_CHANNELS]: [],
  [SettingIds.AUTO_JOIN_RAIDS_BLACKLISTED_CHANNELS]: [],
  [SettingIds.AUTO_MOD_VIEW]: false,
  [SettingIds.SPLIT_CHAT]: false,
  [SettingIds.DELETED_MESSAGES]: DeletedMessageTypes.DEFAULT,
  [SettingIds.REVERSE_CHAT_DIRECTION]: false,
  [SettingIds.PINNED_HIGHLIGHTS]: false,
  [SettingIds.MAX_PINNED_HIGHLIGHTS]: 10,
  [SettingIds.TIMEOUT_HIGHLIGHTS]: true,
  [SettingIds.HIGHLIGHT_FEEDBACK]: false,
  [SettingIds.HIGHLIGHT_FIRST_TIME_CHATTERS]: false,
  [SettingIds.CHAT_LAYOUT]: ChatLayoutTypes.RIGHT,
  [SettingIds.TAB_COMPLETION_TOOLTIP]: false,
  [SettingIds.TAB_COMPLETION_EMOTE_PRIORITY]: false,
  [SettingIds.WHISPERS]: true,
  [SettingIds.SHOW_DIRECTORY_LIVE_TAB]: false,
  [SettingIds.CHANNEL_POINTS_MESSAGE_HIGHLIGHTS]: true,
  [SettingIds.EMOTE_MENU]: EmoteMenuTypes.ENABLED,
  [SettingIds.AUTO_THEME_MODE]: false,
  [SettingIds.DARKENED_MODE]: false,
  [SettingIds.PRIME_PROMOTIONS]: true,
  [SettingIds.PLAYER_EXTENSIONS]: true,
  [SettingIds.CLICK_TO_PLAY]: false,
  [SettingIds.MUTE_INVISIBLE_PLAYER]: false,
  [SettingIds.SCROLL_PLAYER_CONTROLS]: false,
  [SettingIds.EMOTE_AUTOCOMPLETE]: true,
  [SettingIds.BLACKLIST_KEYWORDS]: {},
  [SettingIds.HIGHLIGHT_KEYWORDS]: null,
  [SettingIds.TEXT_REPLACEMENTS]: null,
  [SettingIds.SIDEBAR]: [
    SidebarFlags.OFFLINE_FOLLOWED_CHANNELS |
      SidebarFlags.RECOMMENDED_CHANNELS |
      SidebarFlags.RECENTLY_WATCHED_CHANNELS |
      SidebarFlags.SIMILAR_CHANNELS |
      SidebarFlags.STORIES |
      SidebarFlags.RECOMMENDED_CATEGORIES |
      SidebarFlags.WATCH_STREAKS |
      SidebarFlags.LUNA_GAMES,
    0,
  ],
  [SettingIds.EMOTES]: [
    EmoteTypeFlags.BTTV_EMOTES |
      EmoteTypeFlags.ANIMATED_EMOTES |
      EmoteTypeFlags.FFZ_EMOTES |
      EmoteTypeFlags.EMOTE_MODIFIERS |
      (wasSeventvInstalled() ? EmoteTypeFlags.SEVENTV_EMOTES : 0),
    0,
  ],
  [SettingIds.CHAT]: [
    ChatFlags.BITS |
      ChatFlags.CHAT_CLIPS |
      ChatFlags.CHAT_REPLIES |
      ChatFlags.COMMUNITY_HIGHLIGHTS |
      ChatFlags.SUB_NOTICE |
      ChatFlags.VIEWER_GREETING |
      ChatFlags.CHAT_MESSAGE_HISTORY |
      ChatFlags.AI_STREAM_SUMMARY |
      ChatFlags.WATCH_STREAKS |
      ChatFlags.CHAT_GIFS,
    0,
  ],
  [SettingIds.AUTO_PLAY]: [
    AutoPlayFlags.FP_VIDEO | AutoPlayFlags.VOD_RECOMMENDATION_AUTOPLAY | AutoPlayFlags.OFFLINE_CHANNEL_VIDEO,
    0,
  ],
  [SettingIds.USERNAMES]: [
    UsernameFlags.COLORS | UsernameFlags.LOCALIZED | UsernameFlags.READABLE | UsernameFlags.BADGES,
    0,
  ],
  [SettingIds.CHANNEL_POINTS]: [ChannelPointsFlags.CHANNEL_POINTS | ChannelPointsFlags.MESSAGE_HIGHLIGHTS, 0],
  [SettingIds.AUTO_CLAIM]: [0, 0],
  [SettingIds.ON_SCREEN_EFFECTS]: [
    OnScreenEffectFlags.ON_SCREEN_CELEBRATIONS | OnScreenEffectFlags.HYPE_TRAIN_ANIMATIONS,
    0,
  ],
  [SettingIds.LIVE_CHAT_VIEW]: false,
  [SettingIds.EMOTE_MENU_WIDTH]: 498,
  [SettingIds.HYPE_CHAT]: true,
  [SettingIds.PRIMARY_COLOR]: null,
  [SettingIds.CHATBOT_COMMAND_AUTOCOMPLETE]: true,
  [SettingIds.SELF_BOT]: false,
  [SettingIds.SELF_BOT_COMMANDS_LIST]: {},
  [SettingIds.SELF_BOT_TIMERS_LIST]: {},
  [SettingIds.REDUCED_MOTION]: false,
};

export const FlagSettings = [
  SettingIds.SIDEBAR,
  SettingIds.EMOTES,
  SettingIds.CHAT,
  SettingIds.AUTO_PLAY,
  SettingIds.USERNAMES,
  SettingIds.CHANNEL_POINTS,
  SettingIds.AUTO_CLAIM,
  SettingIds.ON_SCREEN_EFFECTS,
];

export const PlatformTypes = {
  TWITCH: 1,
  TWITCH_CLIPS: 2,
  YOUTUBE: 3,
};

export const ProviderTypes = {
  TWITCH: 'twitch',
  YOUTUBE: 'youtube',
};

export const EMOTE_MENU_SIDEBAR_ROW_HEIGHT = 36;
export const EMOTE_MENU_GRID_ROW_HEIGHT = 36;
export const EMOTE_MENU_GRID_HEIGHT = 300;

export const EMOTE_CATEGORIES_ORDER_STORAGE_KEY = 'emote-categories-order';

export const BadgeTypes = {
  DEVELOPER: 1,
  SUPPORT_VOLUNTEER: 2,
  EMOTE_APPROVER: 3,
  TRANSLATOR: 4,
};

export const ShadowDOMComponentIds = {
  SETTINGS_MENU: 'settings-menu',
  EMOTE_AUTOCOMPLETE: 'emote-autocomplete',
  EMOTE_MENU: 'emote-menu',
  COMMAND_AUTOCOMPLETE: 'command-autocomplete',
  TOOLTIP_CONTROLLER: 'tooltip-controller',
};

export const DEFAULT_HIGHLIGHT_COLOR = '#ff0000';

export const ExternalLinks = {
  WEBSITE: 'https://betterttv.com/',
  TWITTER: 'https://x.com/BetterTTV',
  GITHUB: 'https://github.com/night/betterttv',
  GITHUB_ISSUES: 'https://github.com/night/betterttv/issues',
  GITHUB_DISCUSSIONS: 'https://github.com/night/betterttv/discussions',
  TRANSLATE: 'https://translate.nightdev.com/betterttv',
  DISCORD: 'https://discord.gg/nightdev',
  EMAIL: 'https://nightdev.com/contact',
  TERMS: 'https://betterttv.com/terms',
  PRIVACY: 'https://betterttv.com/privacy',
  DEVELOPER_API: 'https://betterttv.com/developers/api',
  PRO: 'https://betterttv.com/dashboard/account/subscription',
  DASHBOARD_CHANNEL_EMOTES: 'https://betterttv.com/dashboard/emotes/channel',
  DASHBOARD_PERSONAL_EMOTES: 'https://betterttv.com/dashboard/emotes/personal',
  DASHBOARD_UPLOADS: 'https://betterttv.com/dashboard/emotes/upload',
  DASHBOARD_APPEARANCE: 'https://betterttv.com/dashboard/account/appearance',
  DASHBOARD_CONNECTIONS: 'https://betterttv.com/dashboard/account/connections',
  DASHBOARD_EDITORS: 'https://betterttv.com/dashboard/editors',
  DASHBOARD_BOTS: 'https://betterttv.com/dashboard/bots',
  DASHBOARD_CHANNEL_POINTS: 'https://betterttv.com/dashboard/twitch_channel_points_reward',
  CHROME_WEB_STORE_REVIEWS:
    'https://chromewebstore.google.com/detail/betterttv/ajopnjidmegmdimjlfnijceegpefgped/reviews',
  EDGE_ADD_ONS: 'https://microsoftedge.microsoft.com/addons/detail/betterttv/icllegkipkooaicfmdfaloehobmglglb',
  FIREFOX_ADD_ONS_REVIEWS: 'https://addons.mozilla.org/firefox/addon/betterttv/reviews/',
};

export const CommandProviders = {
  NIGHTBOT: 'nightbot',
  FOSSABOT: 'fossabot',
  MOOBOT: 'moobot',
  STREAMELEMENTS: 'streamelements',
};

export const UserLevels = {
  EVERYONE: 'everyone',
  SUBSCRIBER: 'subscriber',
  REGULAR: 'regular',
  TWITCH_VIP: 'twitch_vip',
  MODERATOR: 'moderator',
  OWNER: 'owner',
};

export const UserLevelHierarchy = {
  [UserLevels.EVERYONE]: 0,
  [UserLevels.SUBSCRIBER]: 1,
  [UserLevels.REGULAR]: 2,
  [UserLevels.TWITCH_VIP]: 3,
  [UserLevels.MODERATOR]: 4,
  [UserLevels.OWNER]: 5,
};

export const COMMAND_PREFIX = '!';

export const ProviderSupportedByCommandProvider = {
  [CommandProviders.NIGHTBOT]: [ProviderTypes.TWITCH, ProviderTypes.YOUTUBE],
  [CommandProviders.FOSSABOT]: [ProviderTypes.TWITCH],
  [CommandProviders.MOOBOT]: [ProviderTypes.TWITCH],
  [CommandProviders.STREAMELEMENTS]: [ProviderTypes.TWITCH],
};

export const CommandAutocompleteArgumentTypes = {
  WORD: 'word',
  PHRASE: 'phrase',
  USER: 'user',
};

// api contract strings, keep in sync with betterttv-private
export const UsernameEffects = {
  GLOW: 'glow',
  FLARE: 'flare',
  IRIDESCENCE: 'iridescence',
  SUPERNOVA: 'supernova',
  MIDAS: 'midas',
  GLACIER: 'glacier',
  INTERGALACTIC: 'intergalactic',
  PEACH: 'peach',
  ABYSS: 'abyss',
  PHOENIX: 'phoenix',
  ARCANE: 'arcane',
  EVERGREEN: 'evergreen',
  SAKURA: 'sakura',
  ONYX: 'onyx',
  CRIMSON: 'crimson',
};

// glow and flare paint over the current text color; the rest paint the text themselves
export const CHAT_COLOR_USERNAME_EFFECTS = [UsernameEffects.GLOW, UsernameEffects.FLARE];

// api contract strings, keep in sync with betterttv-private
export const UsernameHoverEffects = {
  FLIP: 'flip',
  BOUNCE: 'bounce',
  WAVE: 'wave',
  SNOWFALL: 'snowfall',
  HEARTS: 'hearts',
  EGGS: 'eggs',
  BATS: 'bats',
};

// api contract strings, keep in sync with betterttv-private
export const UsernameFonts = {
  FORMAL: 'formal',
  TYPEWRITER: 'typewriter',
  COMIC: 'comic',
};
