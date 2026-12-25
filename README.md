# 优雅WaterのGKD订阅（GKD_subscription）

我的个人 GKD 订阅规则，基于 GKD 官方 [subscription-template](https://github.com/gkd-kit/subscription-template) 维护：
规则用 TypeScript 写在 `src/` 里，构建后输出到 [`dist/gkd.json5`](./dist/gkd.json5)，手机上在 GKD 里添加下面任意一条链接即可订阅。

## 订阅链接

在 GKD → 订阅 → 右下角「+」→ 粘贴链接：

- **CDN（推荐）**：`https://cdn.jsdelivr.net/gh/wtbd666/GKD_subscription@main/dist/gkd.json5`
- 备用 CDN：`https://fastly.jsdelivr.net/gh/wtbd666/GKD_subscription@main/dist/gkd.json5`
- 备用 CDN：`https://gcore.jsdelivr.net/gh/wtbd666/GKD_subscription@main/dist/gkd.json5`
- 备用 CDN：`https://testingcf.jsdelivr.net/gh/wtbd666/GKD_subscription@main/dist/gkd.json5`
- GitHub Raw（不走 CDN，永远最新，国内有时打不开）：`https://raw.githubusercontent.com/wtbd666/GKD_subscription/main/dist/gkd.json5`
- Raw 镜像（不走 CDN，国内可用）：`https://ghproxy.net/https://raw.githubusercontent.com/wtbd666/GKD_subscription/main/dist/gkd.json5`

> 订阅名：**优雅WaterのGKD模板** · id `2026122501` · 当前版本见 [dist/gkd.version.json5](./dist/gkd.version.json5)

## 规则规模

- **1026 个 App**、**2591 个应用规则组**、**3 个全局规则组**（开屏广告-全局 / 更新提示-全局 / 青少年模式-全局），合计 **5200+ 条规则**、**4563 个选择器**（全部通过 GKD 官方选择器解析器校验）
- 规则类别 11 类：开屏广告、青少年模式、更新提示、评价提示、通知提示、权限提示、局部广告、全屏广告、分段广告、功能类、其他
- 默认只勾选「开屏广告」分类；其他类别在 GKD 的订阅规则页里按需手动开启
- 全局规则自带黑白名单（GKD 自身、微信、支付宝、部分系统工具/浏览器等 App 默认不应用全局规则，避免误触）

## 目录结构

```txt
src/
├── subscription.ts      # 订阅基本信息（id / 名称 / 版本 / 作者）
├── categories.ts        # 规则类别（11 类）与默认开关
├── globalGroups.ts      # 全局规则组（开屏广告 / 更新提示 / 青少年模式）
├── globalDefaultApps.ts # 全局规则的黑白名单
└── apps/                # 各 App 的规则（1026 个 .ts 文件，文件名即包名）
dist/                    # 构建产物（gkd.json5 / gkd.version.json5 / CHANGELOG.md）
scripts/                 # build.ts：构建并写入 dist；check.ts：校验订阅
.github/workflows/       # build_release：构建发布；check_fix_push：检查并自动格式化
```

## 修改与更新

1. 编辑 `src/` 下对应文件（新增 App 就在 `src/apps/` 里加一个 `<包名>.ts`，照着现有文件写）；
2. 把 `src/subscription.ts` 的 `version` 加 1；
3. 推送到 `main` 后，在仓库 **Actions → build_release → Run workflow** 运行构建（会自动更新 `dist/` 并打 tag / Release）；
   也可以在本地执行：

   ```sh
   pnpm install
   pnpm run check
   pnpm run build
   ```

4. 如果 GKD 没收到更新，可手动清理 jsDelivr 缓存（把链接贴到浏览器打开一次即可）：
   `https://purge.jsdelivr.net/gh/wtbd666/GKD_subscription@main/dist/gkd.json5`

## 规则来源

- 规则本体整理自开源订阅 [AIsouler/GKD_subscription](https://github.com/AIsouler/GKD_subscription) 及其活跃续更分支 [Lin-arm/GKD_subscription](https://github.com/Lin-arm/GKD_subscription)（v670，2026-12-24）；AIsouler 原仓库已于 2026-02 停更，Lin-arm 版本覆盖其全部 886 个 App 并额外新增 140 个 App，因此采用的是 Lin-arm 的 `src/` 全套规则与全局规则/黑白名单。
- 工程结构来自 GKD 官方 [subscription-template](https://github.com/gkd-kit/subscription-template)，仅保留自己的订阅 id、名称、作者与版本号。
- 仅供个人自用学习；若同时启用 AIsouler / Lin-arm 等同类订阅，可能出现规则重复，建议只保留一个。
