import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.cloudora.android',
  name: '慧生活798',
  groups: [
    {
      key: 0,
      name: '开屏广告',
      desc: '点击跳过',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 2,
      resetMatch: 'app',
      priorityTime: 10000,
      rules: [
        {
          key: 0,
          matches: '[vid="mTvSkip"][visibleToUser=true]',
        },
        {
          key: 1,
          matches:
            '[vid="ms_skipView" || vid="adgain_splash_skip_ll" || vid="adgain_splash_skip_new_view"][visibleToUser=true]',
        },
        {
          key: 2,
          matches:
            '[vid="ksad_splash_circle_skip_left_view" || vid="ksad_splash_circle_skip_right_view" || id$="tt_splash_skip_btn"][visibleToUser=true]',
        },
        {
          key: 3,
          matches:
            '[text*="跳过"][text.length<10][width<500 && height<300][visibleToUser=true]',
        },
      ],
    },
    {
      key: 1,
      name: '全屏广告-弹窗广告',
      desc: '点击关闭',
      fastQuery: true,
      actionMaximum: 3,
      resetMatch: 'activity',
      rules: [
        {
          key: 0,
          // 美数 SDK 插屏/激励广告
          matches:
            '[vid="ms_activity_sdk_interstitial_cacel" || vid="ms_reward_close_button" || vid="ms_reward_skip_button" || vid="ms_instream_skip" || vid="ms_dialog_close"][visibleToUser=true]',
        },
        {
          key: 1,
          // AdGain SDK 插屏/激励视频/开屏后弹窗
          matches:
            '[vid="adgain_interstitial_close_ll" || vid="adgain_interstitial_skip_ll" || vid="adgain_reward_close_image" || vid="adgain_reward_skip_button" || vid="adgain_multi_reward_close_iv" || vid="adgain_multi_reward_skip_button" || vid="adgain_open_ad_button"][visibleToUser=true]',
        },
        {
          key: 2,
          // 快手联盟 插屏/全屏/激励视频广告
          activityIds: [
            'com.kwad.sdk.api.proxy.app.KsFullScreenVideoActivity',
            'com.kwad.sdk.api.proxy.app.KsFullScreenLandScapeVideoActivity',
            'com.kwad.sdk.api.proxy.app.KsRewardVideoActivity',
            'com.kwad.sdk.api.proxy.app.KSRewardLandScapeVideoActivity',
          ],
          matches:
            '[vid="ksad_skip_view_skip" || vid="ksad_interstitial_close_outer" || vid="ksad_end_close_btn" || vid="ksad_card_close" || vid="ksad_close_btn" || text*="跳过"][visibleToUser=true]',
        },
        {
          key: 3,
          // 优量汇 插屏/全屏/激励视频广告
          activityIds: [
            'com.qq.e.ads.ADActivity',
            'com.qq.e.ads.PortraitADActivity',
            'com.qq.e.ads.LandscapeADActivity',
            'com.qq.e.ads.RewardvideoPortraitADActivity',
            'com.qq.e.ads.RewardvideoLandscapeADActivity',
          ],
          matches:
            '[vid="qy_interstitial_ad_close_button" || vid="qy_interstitial_ad_close_icon" || vid="qy_full_screen_ad_close_icon" || vid="qy_count_down_close" || vid="qy_reward_interactive_close" || text*="跳过"][visibleToUser=true]',
        },
        {
          key: 4,
          // 穿山甲 全屏/激励视频广告
          activityIds: [
            'com.bytedance.sdk.openadsdk.core.component.reward.activity.TTFullScreenVideoActivity',
            'com.bytedance.sdk.openadsdk.core.component.reward.activity.TTFullScreenVideoLandscapeActivity',
            'com.bytedance.sdk.openadsdk.core.component.reward.activity.TTRewardVideoActivity',
            'com.bytedance.sdk.openadsdk.core.component.reward.activity.TTRewardVideoLandscapeActivity',
          ],
          matches: '[text*="跳过"][visibleToUser=true]',
        },
        {
          key: 5,
          // Yfanads 全屏/激励视频/插屏广告
          activityIds: [
            'com.yfanads.android.adx.components.fullscreen.AdxFullScreenVideoActivity',
            'com.yfanads.android.adx.components.rewardvideo.AdxRewardVideoActivity',
            'com.yfanads.android.core.act.YFInterstitialActivity',
          ],
          matches:
            '[vid="imv_close" || vid="iv_reward_dialog_cancel" || vid="yf_floating_close" || text*="跳过" || text="关闭"][visibleToUser=true]',
        },
      ],
    },
    {
      key: 2,
      name: '局部广告-横幅广告',
      desc: '点击广告卡片上的关闭按钮',
      fastQuery: true,
      rules: [
        {
          key: 0,
          matches:
            '[vid="qy_banner_close_icon" || vid="ksad_banner_item_close" || vid="dm_ads_banner_close" || vid="jad_banner_close" || vid="ms_banner_close_button" || vid="anythink_myoffer_banner_close"][visibleToUser=true]',
        },
      ],
    },
  ],
});
