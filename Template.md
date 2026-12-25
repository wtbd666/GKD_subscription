[![Release](https://img.shields.io/badge/发行版-v{{VERSION}}-blue)](https://github.com/wtbd666/GKD_subscription/releases/latest)
[![已适配应用](https://img.shields.io/badge/已适配应用-{{APP_SIZE}}-brightgreen)](./dist/README.md#应用规则)
[![全局规则组](https://img.shields.io/badge/全局规则组-{{GLOBALGROUP_SIZE}}-blueviolet)](./dist/README.md#全局规则)
[![应用规则组](https://img.shields.io/badge/应用规则组-{{GROUP_SIZE}}-orange)](./dist/README.md#应用规则)

# 优雅WaterのGKD订阅

个人自用的 GKD 订阅规则库，基于 GKD 官方 [subscription-template](https://github.com/gkd-kit/subscription-template) 维护：
规则用 TypeScript 写在 `src/` 里，构建后输出到 [`dist/gkd.json5`](./dist/gkd.json5)，手机上在 GKD 里添加下面任意一条链接即可订阅。

## 📢 声明

- 本仓库仅供个人学习交流使用，规则整理自开源社区订阅 [Lin-arm/GKD_subscription](https://github.com/Lin-arm/GKD_subscription) 与 [AIsouler/GKD_subscription](https://github.com/AIsouler/GKD_subscription)
- 不商用、不收费，非原创规则版权归原作者所有
- 随缘更新，按需修改

## 🚀 订阅

复制以下任一链接到 GKD → 订阅 → 右下角 **+** 号导入即可使用（订阅名：**优雅WaterのGKD模板**，id `2026122501`，当前版本 v{{VERSION}}）：

- GitHub Pages 源（推荐，推送后自动重新部署，无长时间缓存）

  ```txt
  https://wtbd666.github.io/GKD_subscription/dist/gkd.json5
  ```

- GitHub Raw 源（不走 CDN，永远最新，国内有时打不开）

  ```txt
  https://raw.githubusercontent.com/wtbd666/GKD_subscription/main/dist/gkd.json5
  ```

<details>
<summary>点击展开备用源</summary>

- Raw 镜像（不走 CDN，国内可用）

  ```txt
  https://ghproxy.net/https://raw.githubusercontent.com/wtbd666/GKD_subscription/main/dist/gkd.json5
  ```

- jsDelivr 源（有最长约 12 小时缓存，更新可能滞后）

  ```txt
  https://cdn.jsdelivr.net/gh/wtbd666/GKD_subscription@main/dist/gkd.json5
  ```

- jsDelivr 备用源一（同上，有缓存）

  ```txt
  https://fastly.jsdelivr.net/gh/wtbd666/GKD_subscription@main/dist/gkd.json5
  ```

- jsDelivr 备用源二（同上，有缓存）

  ```txt
  https://gcore.jsdelivr.net/gh/wtbd666/GKD_subscription@main/dist/gkd.json5
  ```

- jsDelivr 备用源三（同上，有缓存）

  ```txt
  https://testingcf.jsdelivr.net/gh/wtbd666/GKD_subscription@main/dist/gkd.json5
  ```

</details>

> 注意：jsDelivr 各镜像的 `@main` 链接缓存互不同步，可能出现「版本文件已更新、订阅文件还是旧版」的错位，导致 GKD 更新失败；遇到这种情况请换用上面的 GitHub Pages 源或 Raw 源。

## 📑 说明

- **已适配**：{{APP_SIZE}} 个应用、{{GROUP_SIZE}} 个应用规则组、{{GLOBALGROUP_SIZE}} 个全局规则组（开屏广告-全局 / 更新提示-全局 / 青少年模式-全局），共 5200+ 条规则，完整清单见 [`dist/README.md`](./dist/README.md)
- **默认只启用 `开屏广告` 一类规则**，其它类别（更新提示、青少年模式、评价提示、通知提示、权限提示、局部广告、全屏广告、分段广告、功能类、其他）需在 GKD 的规则类别里手动开启
- **建议按需开启**：规则开得越多越耗电，也可能造成规则阻塞、触发变慢，不要无脑全开 → [耗电说明](https://gkd.li/guide/faq#power)
- **更新方式**：修改 `src/` 并推送后，在 GitHub Actions 运行 `build_release` 发布新版本；手机 GKD 订阅页下拉刷新即可检查更新
- **全局规则自带黑白名单**（`src/globalDefaultApps.ts`）：微信、支付宝、GKD 自身、部分系统工具/浏览器等 App 默认不应用全局规则，避免误触

## 📂 目录结构

```txt
Template.md              # 本 README 的模板（构建时自动填入版本与规则统计）
src/
├── subscription.ts      # 订阅基本信息（id / 名称 / 版本 / 作者），按包名排序 App
├── categories.ts        # 规则类别（11 类）与默认开关
├── globalGroups.ts      # 全局规则组（开屏广告 / 更新提示 / 青少年模式）
├── globalDefaultApps.ts # 全局规则的黑白名单
└── apps/                # 各 App 的规则（{{APP_SIZE}} 个 .ts 文件，文件名即包名）
dist/                    # 构建产物（gkd.json5 / gkd.version.json5 / CHANGELOG.md / README.md）
scripts/                 # build.ts：构建 dist 并刷新 README；check.ts：校验订阅；updateReadMeMd.ts：更新统计
.github/workflows/       # build_release：构建发布；check_fix_push：检查并自动格式化
```

## 🛠 修改与更新

1. 编辑 `src/` 下对应文件（新增 App 就在 `src/apps/` 里加一个 `<包名>.ts`，照着现有文件写）；
2. 把 `src/subscription.ts` 的 `version` 加 1；
3. 推送到 `main` 后，在仓库 **Actions → build_release → Run workflow** 运行构建（会自动更新 `dist/` 并打 tag / Release）；
   也可以在本地执行：

   ```sh
   pnpm install
   pnpm run check
   pnpm run build
   ```

4. 手机 GKD 订阅页下拉刷新即可拿到新版本。

## 📜 规则来源

1. [gkd-kit/subscription](https://github.com/gkd-kit/subscription)：原始官方订阅源（2023.7 ~ 2024.2，最后版本 v185）
2. [AIsouler/GKD_subscription](https://github.com/AIsouler/GKD_subscription)：Fork 自官方源（2024.2 ~ 2026.2，最后版本 v406，886 个 App）
3. [Lin-arm/GKD_subscription](https://github.com/Lin-arm/GKD_subscription)：续更分支（2026.2 起从 v406 续更，当前 v670，1026 个 App），本仓库规则本体全部同步自该仓库
4. 本仓库：保留自己的订阅 id、名称、作者，工程结构来自 GKD 官方 subscription-template；与 AIsouler / Lin-arm 等同类订阅同时开启会重复，建议只保留一个

## 🌈 其他

- [GKD 官网](https://gkd.li/) · [基础使用教程](https://gkd.li/guide/) · [常见问题](https://gkd.li/guide/faq) · [API 文档](https://gkd.li/api/)
- [GKD 网页审查工具增强脚本](https://github.com/adproqwq/MakeGKDInspectBetter) · [GKD Toolkit（VS Code 插件）](https://github.com/tianfangyetan1/vscode-gkd-toolkit) · [GKD Rule Studio](https://github.com/jjjj31/gkd-rule-studio)
- [GKD 订阅模板](https://github.com/gkd-kit/subscription-template)（本仓库所用的工程模板）
