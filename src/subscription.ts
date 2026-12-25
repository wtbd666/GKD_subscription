import { defineGkdSubscription } from '@gkd-kit/define';
import { batchImportApps } from '@gkd-kit/tools';
import categories from './categories';
import globalGroups from './globalGroups';

export default defineGkdSubscription({
  id: 2026122501,
  name: '优雅WaterのGKD模板',
  version: 1,
  author: 'Water',
  checkUpdateUrl: './gkd.version.json5',
  supportUri: 'https://github.com/wtbd666/GKD_subscription',
  categories,
  globalGroups,
  apps: await batchImportApps(`${import.meta.dirname}/apps`),
});
