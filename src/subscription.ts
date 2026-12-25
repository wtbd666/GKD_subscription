import type { RawApp, RawAppGroup } from '@gkd-kit/api';
import { defineGkdSubscription } from '@gkd-kit/define';
import { batchImportApps } from '@gkd-kit/tools';
import categories from './categories';
import globalGroups, { OPEN_AD_ORDER } from './globalGroups';

const apps = await batchImportApps(`${import.meta.dirname}/apps`);
const rawApps: RawApp[] = [];
apps.forEach((appConfig) => {
  appConfig.groups?.forEach((g: RawAppGroup) => {
    if (g.name.startsWith('开屏广告')) {
      g.order = OPEN_AD_ORDER;
    }
  });
  rawApps.push(appConfig);
});
// 固定按包名字典序排列，保证不同系统/机器构建出的 dist 顺序一致
rawApps.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

export default defineGkdSubscription({
  id: 2026122501,
  name: '优雅WaterのGKD模板',
  version: 2,
  author: 'Water',
  checkUpdateUrl: './gkd.version.json5',
  supportUri: 'https://github.com/wtbd666/GKD_subscription',
  categories,
  globalGroups,
  apps: rawApps,
});
