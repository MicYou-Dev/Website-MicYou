---
title: Privacy Policy - MicYou
description: Privacy Policy for MicYou (iOS, Android, and Desktop). MicYou does not collect, store, or track personal data; microphone audio is streamed directly to your own computer over LAN or USB.
keywords: MicYou privacy policy,privacy,MicYou iOS,data collection,microphone permission,local network permission
---

# Privacy Policy

Last updated: December 31, 2026

This Privacy Policy applies to the open-source MicYou applications, including **MicYou for iOS**, **MicYou for Android**, and **MicYou Desktop** (Windows, macOS, and Linux). MicYou is built around direct local connections and privacy by design: **we do not collect, store, sell, or share any of your personal data**.

## 1. Data We Collect

**None.**

- MicYou requires no account registration or sign-in.
- MicYou does not collect personal information, usage analytics, telemetry, crash analytics, or advertising identifiers.
- No third-party advertising, analytics, or cross-app tracking SDKs are included in the apps (on iOS, `PrivacyInfo.xcprivacy` declares `NSPrivacyTracking = false` and no collected data types).

## 2. Permissions and Local Data Processing

To turn your mobile device into a microphone for your computer, MicYou requests only the permissions required for its core functionality. All processing stays local:

- **Microphone Access**: Audio is captured only while you actively start streaming and is transmitted point-to-point directly to your chosen MicYou desktop receiver over your local network (Wi-Fi) or USB cable. Audio is never sent to the developer or any third-party server, and MicYou does not record or save audio files.
- **Local Network & Bonjour Access (iOS)**: Used exclusively to discover (`_micyou._tcp`) and connect to the MicYou desktop receiver on the same local network.
- **Background Audio & Live Activities (iOS)**: Used solely to keep microphone streaming active while the screen is locked or the app is in the background, and to display live connection status with mute and disconnect controls on the Lock Screen and Dynamic Island.
- **On-Device Storage**: App preferences (such as audio format, input gain, and recently used computer addresses) are stored locally on your device (for example, iOS `UserDefaults`) and never leave your device.

## 3. User-Initiated Actions and External Links

- **Diagnostics and Log Export**: When you explicitly choose to copy diagnostics, export session logs, or open a bug report from the About page, only the technical summary you review and choose to share is generated (app version, OS version, device model, and audio/transport settings). IP addresses and personal device names are excluded from diagnostic reports.
- **Update Checks and External Links**:
  - Tapping help pages, source repositories, or community links opens external websites in your browser.
  - Builds of MicYou for iOS distributed through the App Store or TestFlight receive updates through Apple and do not perform in-app GitHub update checks or unsolicited outbound internet requests on launch.
  - Sideloaded or GitHub-distributed builds may query GitHub Releases when automatic update checks are enabled; no personal data is sent in those requests.

## 4. Documentation Website (`micyou.top`)

This page is hosted on the MicYou documentation website (`micyou.top`), which operates separately from the MicYou apps. The website uses privacy-focused, cookieless Umami analytics for anonymous page-view statistics and fetches public GitHub release and contributor metadata. None of this website telemetry is present inside the MicYou applications.

## 5. Open-Source Transparency

All source code for MicYou is publicly available on GitHub for independent inspection:

- Desktop & Android: [github.com/MicYou-Dev/MicYou](https://github.com/MicYou-Dev/MicYou)
- iOS: [github.com/MicYou-Dev/MicYou-iOS](https://github.com/MicYou-Dev/MicYou-iOS)

## 6. Children's Privacy

Because MicYou does not collect personal information from any user, we do not knowingly collect personal data from children.

## 7. Changes and Contact

Updates to this Privacy Policy will be posted on this page with a revised "Last updated" date. If you have any questions about this policy, please contact us via:

- iOS Issues: [github.com/MicYou-Dev/MicYou-iOS/issues](https://github.com/MicYou-Dev/MicYou-iOS/issues)
- Desktop & General Issues: [github.com/MicYou-Dev/MicYou/issues](https://github.com/MicYou-Dev/MicYou/issues)
- Community Discussions: [github.com/MicYou-Dev/MicYou/discussions](https://github.com/MicYou-Dev/MicYou/discussions)
