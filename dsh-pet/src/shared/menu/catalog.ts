/** 设置页「右键菜单」卡的菜单项目录：id、文案与是否仅桌面端有。 */
import { t } from './i18n.ts';

/** 设置页的固定项顺序（按桌面端排法；网页端会忽略 open-site / reload 两项）。 */
export const MENU_ORDER = [
  'open-site',
  'show-balance',
  // 「查询列表」：列出全部已注册的余额服务商，点一项就用那一家查一次；排在「查看余额」之后。
  'balance-list',
  'show-environment',
  'todo',
  'note',
  'whisper',
  'chat',
  'meme',
  'sleep',
  'anim',
  'display',
  'reload',
  'home',
  'more',
] as const;

/** 一级菜单项 id：叶子取 action，分支取分支 id。 */
export type MenuItemId = (typeof MENU_ORDER)[number];

/** 设置页列表与两端菜单共用同一份文案。按访问时的语言翻译，避免切换语言后仍显示旧文案。
 *  sleep 一项在菜单里随状态显示「睡觉」或「起来」，这里给两者合写的说明。 */
export const MENU_LABELS: Readonly<Record<MenuItemId, string>> = {
  get 'open-site'() {
    return t('open.site');
  },
  get 'show-balance'() {
    return t('tool.balance');
  },
  get 'balance-list'() {
    return t('tool.balanceList');
  },
  get 'show-environment'() {
    return t('tool.environment');
  },
  get todo() {
    return t('tool.todo');
  },
  get note() {
    return t('tool.note');
  },
  get whisper() {
    return t('tool.whisper');
  },
  get chat() {
    return t('tool.chat');
  },
  get meme() {
    return t('meme.branch');
  },
  get sleep() {
    return t('tool.sleep') + ' / ' + t('tool.wake');
  },
  get anim() {
    return t('menu.actions');
  },
  get display() {
    return t('menu.display');
  },
  get reload() {
    return t('tool.reload');
  },
  get home() {
    return t('tool.home');
  },
  get more() {
    return t('menu.more');
  },
};

/** 只有桌面端才有的项：网页端不显示，但可以在设置页里决定它们在桌面端的位置。 */
export const MENU_DESKTOP_ONLY: ReadonlySet<MenuItemId> = new Set<MenuItemId>(['open-site', 'reload']);
