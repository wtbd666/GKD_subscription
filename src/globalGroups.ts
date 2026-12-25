import { defineGkdGlobalGroups } from '@gkd-kit/define';

export default defineGkdGlobalGroups([
  {
    key: 0,
    name: '开屏广告-通用',
    desc: '进入 App 后的 10 秒内，屏幕上出现「跳过」按钮就自动点它',
    order: -10,
    fastQuery: true,
    matchTime: 10000,
    actionMaximum: 1,
    resetMatch: 'app',
    priorityTime: 10000,
    disableIfAppGroupMatch: '开屏广告',
    rules: [
      {
        key: 0,
        excludeMatches:
          '([text*="跳过片"][visibleToUser=true]) || ([text^="选择"][text*="偏好" || text*="兴趣" || text*="喜好"][text.length<10][visibleToUser=true])',
        matches:
          '[text*="跳过"][text.length<10][width<500 && height<300][visibleToUser=true]',
        snapshotUrls: [
          'https://i.gkd.li/i/24097095',
          'https://i.gkd.li/i/24766641',
        ],
      },
      {
        key: 1,
        matches:
          '[desc*="跳过"][desc.length<10][width<500 && height<300][visibleToUser=true]',
      },
    ],
  },
]);
