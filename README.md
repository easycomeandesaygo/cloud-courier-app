# 《云海信使》(Cloud Courier) 10.0 — 官方客户端与自动构建仓库

融合 **全服真玩家 3D 部落建城 & 疾速识词掠夺塔防（含星辉实验室与复仇战报）**、**四六级汉译英/写作 15 分制智能批改**、**7,539 四六级+雅思全大纲词库自由切换**、**五阶灵宠养成** 与 **全网跨网实时联机** 的安卓英语备考旗舰手游。

- 🌐 **官方下载主页（GitHub Pages）**：https://easycomeandesaygo.github.io/cloud-courier-app/
- 📄 **应用商店合规《隐私保护政策》公网地址**：https://easycomeandesaygo.github.io/cloud-courier-app/privacy.html
- 📜 **《用户服务协议》公网地址**：https://easycomeandesaygo.github.io/cloud-courier-app/terms.html
- 📦 **最新正式版 APK 下载**：[前往 Releases 下载安装](https://github.com/easycomeandesaygo/cloud-courier-app/releases/latest)
- ☁️ **配套在线匹配与云存档后端仓库**：https://github.com/easycomeandesaygo/cloud-courier-server (`https://cloud-courier-server.onrender.com`)

## 9.0 核心特性：3D 云城争霸 + 五大考试词书自由选
- **🏰 3D 云城争霸（参考部落冲突 + 3D 塔防）**：360° 可旋转 3D 浮空城堡，背单词建造与升级 10 类 3D 建筑/防御塔、自由移动布阵、疾速识词召唤 3D 猫卫/弩手/爆破兵/苍穹圣龙与陨星词咒掠夺敌城金币圣水，并迎击 3D 入侵波次守卫家园！
- **📚 7,539 全考纲词汇自由选择**：大学英语四级（3,815 词）、六级（5,371 词）、六级专属进阶（1,945 词）、雅思全词库（4,974 词 + 900 搭配）与大满贯总词库（7,539 词）一键切换。

## 如何直接在 GitHub 网页上维护更新游戏
1. **修改游戏内容**：直接在网页打开 `game/` 目录编辑任意 `.js` / `.css` / `.html` 文件（例如修改题库、调整数值、在 `AndroidManifest.xml` 提升 `versionCode` 和 `versionName`），点击 **Commit changes**。
2. **云端自动编译打包 APK**：每次提交到 `main` 分支（或在 **Actions → Build & Publish Android APK → Run workflow** 手动触发），GitHub 云端服务器会自动编译、签名并产出最新 `云海信使.apk`（可在 Actions 构建详情底部 **Artifacts** 下载；配置好 `KEYSTORE_BASE64` 与 `KEYSTORE_PASS` Secrets 后更会自动更新到 **Releases**）。
