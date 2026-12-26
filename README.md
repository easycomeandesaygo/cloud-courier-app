# 《云海信使》(Cloud Courier) 7.0 — 官方客户端与自动构建仓库

原创雅思学术类英语备考、云海灵宠养成与全网跨网实时联机安卓手游。

- 🌐 **官方下载主页（GitHub Pages）**：https://easycomeandesaygo.github.io/cloud-courier-app/
- 📄 **应用商店合规《隐私保护政策》公网地址**：https://easycomeandesaygo.github.io/cloud-courier-app/privacy.html
- 📜 **《用户服务协议》公网地址**：https://easycomeandesaygo.github.io/cloud-courier-app/terms.html
- 📦 **最新正式版 APK 下载**：[前往 Releases 下载安装](https://github.com/easycomeandesaygo/cloud-courier-app/releases/latest)
- ☁️ **配套在线匹配与云存档后端仓库**：https://github.com/easycomeandesaygo/cloud-courier-server (`https://cloud-courier-server.onrender.com`)

## 如何直接在 GitHub 网页上维护更新游戏
1. **修改游戏内容**：直接在网页打开 `game/` 目录编辑任意 `.js` / `.css` / `.html` 文件（例如修改题库、调整数值、在 `AndroidManifest.xml` 提升 `versionCode` 和 `versionName`），点击 **Commit changes**。
2. **云端自动编译打包 APK**：每次提交到 `main` 分支（或在 **Actions → Build & Publish Android APK → Run workflow** 手动触发），GitHub 云端服务器会自动编译、签名并产出最新 `云海信使.apk`（可在 Actions 构建详情底部 **Artifacts** 下载；配置好 `KEYSTORE_BASE64` 与 `KEYSTORE_PASS` Secrets 后更会自动更新到 **Releases**）。
