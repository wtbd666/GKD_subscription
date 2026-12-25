import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'tv.danmaku.bili',
  name: '哔哩哔哩',
  groups: [
    {
      key: -1,
      name: '开屏广告',
      matchRoot: true,
      fastQuery: true,
      actionMaximum: 2,
      resetMatch: 'app',
      priorityTime: 10000,
      rules: [
        {
          actionCd: 500,
          matches: '[vid="count_down" || vid="skip"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/16187624',
            'https://i.gkd.li/i/16484445',
          ],
        },
      ],
    },
    {
      key: 0,
      name: '局部广告-评论区顶部公告横幅',
      rules: [
        {
          fastQuery: true,
          excludeActivityIds: [
            'com.bilibili.bililive.room.ui.roomv3.LiveRoomActivityV3',
            '.MainActivityV2',
          ],
          matches:
            'LinearLayout[vid="ad_tint_frame"] > ImageView[vid="close"][desc="关闭"]',
          snapshotUrls: [
            'https://i.gkd.li/i/12785461',
            'https://i.gkd.li/i/12775156',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '分段广告-动态推荐卡片广告',
      desc: '点击卡片右上角[广告]按钮-点击不感兴趣',
      fastQuery: true,
      activityIds: '.MainActivityV2',
      rules: [
        {
          key: 1,
          matches: '[vid="ad_goods_mark_big"]',
          snapshotUrls: ['https://i.gkd.li/i/12700222'],
        },
        {
          preKeys: [1],
          matches: '[text="不感兴趣"][id^="tv.danmaku.bili:id/reason"]',
          snapshotUrls: ['https://i.gkd.li/i/12700243'],
        },
      ],
    },
  ],
});
