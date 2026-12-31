---
title: 隐私政策 - MicYou
description: MicYou（含 iOS、Android 与桌面端）的隐私政策说明。MicYou 不收集、存储或追踪任何个人数据，麦克风音频仅通过局域网或 USB 直接发送到你自己的电脑。
keywords: MicYou隐私政策,隐私保护,MicYou iOS,数据收集,麦克风权限,本地网络权限
---

# 隐私政策

最后更新日期：2026 年 12 月 31 日

本隐私政策适用于开源项目 MicYou 提供的客户端与桌面端软件（包括 **MicYou for iOS**、**MicYou for Android** 及 **MicYou 桌面端**）。MicYou 的核心设计原则是本地直连与隐私优先：**我们不收集、不存储、不出售也不共享你的任何个人数据**。

## 1. 我们收集哪些数据

**不收集任何数据。**

- MicYou 无需注册或登录账号即可使用。
- MicYou 不收集任何个人身份信息、使用行为统计、遥测数据、崩溃上报或广告标识符。
- 应用内不集成任何第三方广告 SDK、统计分析 SDK 或跨应用追踪代码（在 iOS 隐私清单 `PrivacyInfo.xcprivacy` 中明确声明 `NSPrivacyTracking = false` 及空的数据收集列表）。

## 2. 权限与本地数据处理说明

为实现将移动设备作为电脑麦克风的核心功能，MicYou 会申请以下系统权限，所有数据仅在本地处理：

- **麦克风权限**：仅在你主动发起连接并传输期间采集音频，音频流通过局域网（Wi-Fi）或 USB 数据线点对点直接发送到你自己选择的电脑端 MicYou 接收程序。音频不会上传到开发者或任何第三方服务器，应用也不会录制或保存你的音频文件。
- **本地网络与 Bonjour 权限（iOS）**：仅用于通过 Bonjour 服务（`_micyou._tcp`）自动发现并连接同一局域网内的 MicYou 桌面端。
- **后台音频与实时活动（iOS）**：仅用于在你锁屏或切换应用时保持麦克风音频持续传输，并在锁屏实时活动与灵动岛上展示连接状态及静音/断开控制。
- **本机偏好存储**：你的音频格式、增益设置与常用电脑地址仅保存在设备本地（例如 iOS 的 `UserDefaults`），不会离开你的设备。

## 3. 用户主动触发的操作与外部链接

- **诊断信息与日志导出**：当你在“关于”页面主动点击“复制诊断信息”、“导出日志”或“报告问题”时，应用仅生成由你亲自预览并决定是否分享的技术摘要（应用版本、系统版本、设备型号及音频/传输设置）。诊断摘要会自动排除 IP 地址及个人设备名称。
- **更新检查与外部链接**：
  - 点击帮助文档、开源仓库或社区入口会在浏览器中打开对应外部网站。
  - 通过 App Store 或 TestFlight 安装的 MicYou for iOS 由 Apple 分发更新，应用内不发起 GitHub 更新检查，也不在启动时向外部服务器发送请求。
  - 通过 GitHub Releases 自行侧载或安装的桌面端/移动端版本，在开启自动检查更新时会向 GitHub 查询最新公开版本信息，该请求不附带任何个人身份信息。

## 4. 文档网站说明（micyou.top）

本隐私政策所在页面属于 MicYou 的静态文档网站（`micyou.top`），独立于 MicYou 客户端和桌面端软件运行。网站使用注重隐私、无 Cookie 的 Umami 统计匿名页面访问量，并拉取 GitHub 公开的发行版与贡献者信息。MicYou 应用本身不包含任何网站统计代码。

## 5. 开源透明性

MicYou 全部源代码公开托管于 GitHub，任何人都可以审计其网络行为与权限使用方式：

- 桌面端与 Android 端：[github.com/MicYou-Dev/MicYou](https://github.com/MicYou-Dev/MicYou)
- iOS 端：[github.com/MicYou-Dev/MicYou-iOS](https://github.com/MicYou-Dev/MicYou-iOS)

## 6. 儿童隐私

由于 MicYou 不向任何用户收集个人数据，我们不会在知情或不知情的情况下收集儿童的个人信息。

## 7. 隐私政策的更新与联系方式

如本隐私政策有所调整，更新后的内容将直接发布在本页面并更新顶部日期。如果你对隐私保护有任何疑问，可通过以下方式联系开发者：

- iOS 端问题反馈：[github.com/MicYou-Dev/MicYou-iOS/issues](https://github.com/MicYou-Dev/MicYou-iOS/issues)
- 桌面端与通用问题反馈：[github.com/MicYou-Dev/MicYou/issues](https://github.com/MicYou-Dev/MicYou/issues)
- 社区讨论：[github.com/MicYou-Dev/MicYou/discussions](https://github.com/MicYou-Dev/MicYou/discussions)
