---
title: 隱私權政策 - MicYou
description: MicYou（含 iOS、Android 與桌面版）的隱私權政策說明。MicYou 不收集、儲存或追蹤任何個人資料，麥克風音訊僅透過區域網路或 USB 直接傳送至你自己的電腦。
keywords: MicYou隱私權政策,隱私保護,MicYou iOS,資料收集,麥克風權限,區域網路權限
---

# 隱私權政策

最後更新日期：2026 年 12 月 31 日

本隱私權政策適用於開源專案 MicYou 提供的行動端與桌面端軟體（包括 **MicYou for iOS**、**MicYou for Android** 及 **MicYou 桌面版**）。MicYou 的核心設計原則是本機直連與隱私優先：**我們不收集、不儲存、不出售也不分享你的任何個人資料**。

## 1. 我們收集哪些資料

**不收集任何資料。**

- MicYou 無需註冊或登入帳號即可使用。
- MicYou 不收集任何個人識別資訊、使用行為統計、遙測資料、當機回報或廣告識別碼。
- 應用程式內未整合任何第三方廣告 SDK、統計分析 SDK 或跨應用程式追蹤程式碼（在 iOS 隱私權清單 `PrivacyInfo.xcprivacy` 中明確宣告 `NSPrivacyTracking = false` 及空的資料收集項目）。

## 2. 權限與本機資料處理說明

為實現將行動裝置作為電腦麥克風的核心功能，MicYou 僅請求必要的系統權限，所有資料皆於本機處理：

- **麥克風權限**：僅在你主動發起連線並傳輸期間擷取音訊，音訊串流透過區域網路（Wi-Fi）或 USB 傳輸線點對點直接傳送至你自行選擇的電腦端 MicYou 接收程式。音訊不會上傳至開發者或任何第三方伺服器，應用程式亦不會錄製或保存音訊檔案。
- **區域網路與 Bonjour 權限（iOS）**：僅用於透過 Bonjour 服務（`_micyou._tcp`）自動尋找並連線同一區域網路內的 MicYou 桌面版。
- **背景音訊與即時動態（iOS）**：僅用於在你鎖定螢幕或切換應用程式時維持麥克風音訊持續傳輸，並在鎖定畫面即時動態與靈動島上顯示連線狀態及靜音／中斷控制。
- **本機偏好設定儲存**：你的音訊格式、增益設定與常用電腦位址僅儲存於裝置本機（例如 iOS 的 `UserDefaults`），不會離開你的裝置。

## 3. 使用者主動觸發的操作與外部連結

- **診斷資訊與日誌匯出**：當你在「關於」頁面主動點擊「複製診斷資訊」、「匯出日誌」或「回報問題」時，應用程式僅產生由你檢視並決定是否分享的技術摘要（應用程式版本、系統版本、裝置型號與音訊／傳輸設定）。診斷摘要會自動排除 IP 位址及個人裝置名稱。
- **更新檢查與外部連結**：
  - 點擊說明文件、原始碼儲存庫或社群入口會在瀏覽器中開啟對應外部網站。
  - 透過 App Store 或 TestFlight 安裝的 MicYou for iOS 由 Apple 推送更新，應用程式內不會進行 GitHub 更新檢查，也不會在啟動時向外部伺服器發送請求。
  - 透過 GitHub Releases 自行側載或安裝的桌面版／行動版，在開啟自動檢查更新時會向 GitHub 查詢最新公開版本資訊，該請求不附帶任何個人識別資訊。

## 4. 文件網站說明（micyou.top）

本隱私權政策所在頁面屬於 MicYou 的靜態文件網站（`micyou.top`），獨立於 MicYou 行動端與桌面端軟體運行。網站使用注重隱私、無 Cookie 的 Umami 統計匿名頁面瀏覽量，並讀取 GitHub 公開的發行版本與貢獻者資訊。MicYou 應用程式本身不包含任何網站統計程式碼。

## 5. 開源透明性

MicYou 全部原始碼皆公開託管於 GitHub，任何人皆可檢視其網路行為與權限使用方式：

- 桌面版與 Android 版：[github.com/MicYou-Dev/MicYou](https://github.com/MicYou-Dev/MicYou)
- iOS 版：[github.com/MicYou-Dev/MicYou-iOS](https://github.com/MicYou-Dev/MicYou-iOS)

## 6. 兒童隱私

由於 MicYou 不向任何使用者收集個人資料，我們不會在知情或不知情的情況下收集兒童的個人資訊。

## 7. 隱私權政策的更新與聯絡方式

如本隱私權政策有所修訂，更新後的內容將直接發佈於本頁面並更新頂部日期。若你對隱私保護有任何疑問，可透過以下管道聯繫開發者：

- iOS 版問題回饋：[github.com/MicYou-Dev/MicYou-iOS/issues](https://github.com/MicYou-Dev/MicYou-iOS/issues)
- 桌面版與一般問題回饋：[github.com/MicYou-Dev/MicYou/issues](https://github.com/MicYou-Dev/MicYou/issues)
- 社群討論：[github.com/MicYou-Dev/MicYou/discussions](https://github.com/MicYou-Dev/MicYou/discussions)
