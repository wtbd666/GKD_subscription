# 优雅WaterのGKD订阅（GKD_subscription）

我的个人 GKD 订阅规则，基于 GKD 官方 [subscription-template](https://github.com/gkd-kit/subscription-template) 维护：
规则用 TypeScript 写在 `src/` 里，构建后输出到 [`dist/gkd.json5`](./dist/gkd.json5)，手机上在 GKD 里添加下面任意一条链接即可订阅。

## 订阅链接

在 GKD → 订阅 → 右下角「+」→ 粘贴链接：

- **CDN（推荐）**：`https://fastly.jsdelivr.net/gh/wtbd666/GKD_subscription@main/dist/gkd.json5`
- 备用 CDN：`https://gcore.jsdelivr.net/gh/wtbd666/GKD_subscription@main/dist/gkd.json5`
- 备用 CDN：`https://testingcf.jsdelivr.net/gh/wtbd666/GKD_subscription@main/dist/gkd.json5`
- GitHub Raw：`https://raw.githubusercontent.com/wtbd666/GKD_subscription/main/dist/gkd.json5`

> 订阅名：**优雅WaterのGKD模板** · id `2026122501` · 当前版本见 [dist/gkd.version.json5](./dist/gkd.version.json5)

## 内置规则

1 个全局规则组 + 9 个应用规则组，共 19 条规则（23 个选择器全部通过 GKD 官方解析器校验）：

| 类别     | 应用     | 规则组                        | 作用                                                                          |
| -------- | -------- | ----------------------------- | ----------------------------------------------------------------------------- |
| 开屏广告 | 全局     | `开屏广告-通用`               | 进入任意 App 的 10 秒内，出现「跳过」按钮就点（已单独写开屏规则的应用不生效） |
| 开屏广告 | QQ       | `开屏广告`                    | 自动点 QQ 开屏的「跳过」                                                      |
| 开屏广告 | QQ       | `开屏广告-QQ小程序开屏广告`   | QQ 小程序启动广告，点右下角「跳过」                                           |
| 功能类   | QQ       | `功能类-自动[勾选]原图`       | 发图时自动勾上「原图」                                                        |
| 开屏广告 | 哔哩哔哩 | `开屏广告`                    | 点倒计时/跳过按钮（用 vid 匹配，不会误触搜索框）                              |
| 局部广告 | 哔哩哔哩 | `局部广告-评论区顶部公告横幅` | 点横幅右侧的「关闭」                                                          |
| 分段广告 | 哔哩哔哩 | `分段广告-动态推荐卡片广告`   | 先点卡片上的「广告」标记，再点「不感兴趣」（两步规则）                        |
| 开屏广告 | QQ音乐   | `开屏广告`                    | 自动点「跳过」                                                                |
| 全屏广告 | QQ音乐   | `全屏广告-弹窗广告`           | 各类开屏后弹窗的「关闭」                                                      |
| 开屏广告 | 微信     | `开屏广告-微信小程序`         | 微信小程序启动广告，等 800ms 后点「跳过」                                     |

每条规则的 `snapshotUrls` 都是 GKD 快照（`https://i.gkd.li/i/数字`），浏览器打开即可查看规则对应的界面。

## 目录结构

```txt
src/
├── subscription.ts      # 订阅基本信息（id / 名称 / 版本 / 作者）
├── categories.ts        # 规则类别（开屏广告 / 局部广告 / 分段广告 / 全屏广告 / 功能类）
├── globalGroups.ts      # 全局规则组
└── apps/                # 各 App 的规则
    ├── com.tencent.mobileqq.ts   # QQ
    ├── tv.danmaku.bili.ts        # 哔哩哔哩
    ├── com.tencent.qqmusic.ts    # QQ音乐
    └── com.tencent.mm.ts         # 微信
dist/                    # 构建产物（gkd.json5 / gkd.version.json5 / CHANGELOG.md）
scripts/                 # build.ts：构建并写入 dist；check.ts：校验订阅
.github/workflows/       # build_release：构建发布；check_fix_push：格式检查
```

## 修改与更新

1. 编辑 `src/` 下对应文件（新增 App 就在 `src/apps/` 里加一个 `<包名>.ts`，照着模板文件写）；
2. 把 `src/subscription.ts` 的 `version` 加 1；
3. 推送到 `main` 后，在仓库 **Actions → build_release → Run workflow** 运行构建（会自动更新 `dist/` 并打 tag / Release）；
   也可以在本地执行：

   ```sh
   pnpm install
   pnpm run check
   pnpm run build
   ```

4. GKD 订阅页下拉刷新即可拿到新版本。

## 规则来源

- 应用规则组整理自社区续更的开源订阅 [Lin-arm/GKD_subscription](https://github.com/Lin-arm/GKD_subscription)（v670，2026-12-24）的 QQ / 哔哩哔哩 / QQ音乐 / 微信 部分；原 AIsouler 仓库已于 2026-02 停更。
- 全局「开屏广告-通用」是按 GKD 文档示例整理的简化版通用开屏规则。
- 仅供个人自用学习，规则如失效欢迎自行调整。
