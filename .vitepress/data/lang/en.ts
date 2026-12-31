import type { FooterData } from "@theojs/lumen";
import type { DefaultTheme } from "vitepress";

// Navigation
export const nav: DefaultTheme.NavItem[] = [
	{
		text: '<iconify-icon class="i-mr" icon="mdi:home" style="color:#e74c3c"></iconify-icon>Home',
		link: "/en/",
	},
	{
		text: '<iconify-icon class="i-mr" icon="mdi:file-document" style="color:#3498db"></iconify-icon>Docs',
		link: "/en/docs/quick-start",
	},
	{
		text: '<iconify-icon class="i-mr" icon="mdi:download" style="color:#20c997"></iconify-icon>Download',
		link: "/en/download",
	},
	{
		text: '<iconify-icon class="i-mr" icon="mdi:view-list" style="color:#9c27b0"></iconify-icon>More',
		items: [
			{
				text: '<iconify-icon class="i-mr" icon="mdi:video" style="color:#9c27b0"></iconify-icon>Videos',
				link: "/en/video",
			},
			{
				text: '<iconify-icon class="i-mr" icon="mdi:history" style="color:#ff9800"></iconify-icon>Changelog',
				link: "/en/changelog",
			},
			{
				text: '<iconify-icon class="i-mr" icon="mdi:heart" style="color:#e74c3c"></iconify-icon>Sponsor',
				link: "https://afdian.com/a/LanRhyme",
			},
		],
	},
];

// Contributors component translations
export const contributors = {
	author: "Author",
	maintainer: "Maintainer",
	contributions: "contributions",
	developedWith: "MicYou made with ❤",
	thanksContributors: "Thanks to all contributors who help make MicYou better",
	sponsorTitle: "Sponsor & Support",
	sponsorDesc:
		"If you enjoy using MicYou, consider supporting the developer on Afdian to help fund ongoing maintenance and improvements!",
	sponsorBtn: "Support on Afdian",
};

// Download component translations
export const download = {
	title: "Download MicYou",
	viewReleaseNotes: "Release Notes",
	windowsDesc: "Windows 10 / 11 (64-bit)",
	macOSDesc: "macOS 11.0 or later (Apple Silicon)",
	linuxDesc: "Major Linux distributions (x86_64)",
	androidDesc: "Android 7.0 or later (5.0+ compat build available)",
	iosDesc: "iOS 18.0 or later (sideloading required)",
	// File names
	installer: "Installer (.exe)",
	appImage: "AppImage",
	deb: "DEB",
	rpm: "RPM",
	arch: "Arch Linux",
	dmgArm: "DMG (Apple Silicon)",
	apk: "APK Package",
	ipa: "IPA Package",
	ipaLiveContainer: "IPA (LiveContainer)",
	iosInstallGuide: "Install Guide",
	copied: "Copied",
	stable: "Stable",
	nightly: "Nightly Build",
	nightlyTip:
		"Nightly builds include experimental features and may be unstable",
	mirror: "MirrorChyan High-Speed Download",
	mirrorHernet: "HeRNET Mirror Download",
	mirrorWarning:
		"Please avoid multi-threaded download managers to prevent IP rate-limiting",
};

// Changelog component translations
export const changelog = {
	loading: "Loading...",
	error: "Failed to load",
};

// Umami component translations
export const umami = {
	views: "Views",
	visits: "Visits",
	loading: "Loading...",
};

// ThankYou component translations
export const thankYou = {
	title: "Special Thanks",
	hernetName: "HeRNET Open Source Software Mirror",
	hernetDesc:
		"Special thanks to HeRNET Open Source Software Mirror for providing fast mirror hosting",
	cquName: "CQU Open Source Software Mirror",
	cquDesc:
		"Special thanks to CQU Open Source Software Mirror for long-term reliable hosting",
	mirrorName: "MirrorChyan",
	mirrorDesc:
		"Special thanks to MirrorChyan for providing high-speed mirror acceleration",
};

// Footer translations
export const footer = {
	project: "Project",
	community: "Community",
	support: "Support",
	llm: "LLM",
	llmTxt: "llms.txt",
	llmFullTxt: "llms-full.txt",
	githubRepo: "GitHub Repository",
	iosRepo: "iOS Repository",
	downloadLatest: "Download Latest",
	feedback: "Report Issue",
	contributing: "Contributing Guide",
	privacyPolicy: "Privacy Policy",
	telegramChannel: "Telegram Channel",
	qqGroup: "QQ Group",
	starProject: "Star Project",
	sponsor: "Sponsor Developer",
	mitLicensed: "MIT licensed",
};

// Theme config
export const themeConfig = {
	editLink: {
		pattern: "https://github.com/LanRhyme/Website-MicYou/edit/main/src/:path",
		text: "Edit this page on GitHub",
	},
	lastUpdated: {
		text: "Last updated",
		formatOptions: { dateStyle: "short" as const, timeStyle: "short" as const },
	},
	search: {
		provider: "local" as const,
		options: {
			translations: {
				button: { buttonText: "Search docs", buttonAriaLabel: "Search docs" },
				modal: {
					displayDetails: "Display detailed list",
					resetButtonTitle: "Clear query",
					backButtonTitle: "Close search",
					noResultsText: "No results found",
					footer: {
						selectText: "to select",
						selectKeyAriaLabel: "Enter",
						navigateText: "to navigate",
						navigateUpKeyAriaLabel: "Up arrow",
						navigateDownKeyAriaLabel: "Down arrow",
						closeText: "to close",
						closeKeyAriaLabel: "esc",
					},
				},
			},
		},
	},
	docFooter: { prev: "Previous", next: "Next" },
	outline: { label: "On this page" },
	returnToTopLabel: "Return to top",
	sidebarMenuLabel: "Menu",
	darkModeSwitchLabel: "Theme",
	lightModeSwitchTitle: "Switch to light mode",
	darkModeSwitchTitle: "Switch to dark mode",
};

// Footer data
export function getFooterData(): FooterData {
	return {
		author: {
			icon: {
				light: "mdi:copyright",
				dark: "mdi:copyright",
				color: { light: "#334355", dark: "#6b8aad" },
			},
			name: "LanRhyme",
			link: "https://github.com/LanRhyme/Website-MicYou/blob/main/LICENSE",
			startYear: 2026,
			text: footer.mitLicensed,
		},
		beian: {
			showIcon: true,
			icp: {
				number: "萌ICP备20261069号",
				link: "https://icp.gov.moe/?keyword=20261069",
				image: "https://icp.gov.moe/images/03.svg",
				target: "_blank",
			},
		},
		group: [
			{
				icon: {
					light: "mdi:github",
					dark: "mdi:github",
					color: { light: "#333", dark: "#fff" },
				},
				title: footer.project,
				links: [
					{
						icon: {
							light: "mdi:source-branch",
							dark: "mdi:source-branch",
							color: { light: "#334355", dark: "#6b8aad" },
						},
						name: footer.githubRepo,
						link: "https://github.com/MicYou-Dev/MicYou",
						rel: "noopener noreferrer",
					},
					{
						icon: {
							light: "simple-icons:ios",
							dark: "simple-icons:ios",
							color: { light: "#334355", dark: "#6b8aad" },
						},
						name: footer.iosRepo,
						link: "https://github.com/MicYou-Dev/MicYou-iOS",
						rel: "noopener noreferrer",
					},
					{
						icon: {
							light: "mdi:download",
							dark: "mdi:download",
							color: { light: "#334355", dark: "#6b8aad" },
						},
						name: footer.downloadLatest,
						link: "https://github.com/MicYou-Dev/MicYou/releases/latest",
						rel: "noopener noreferrer",
					},
					{
						icon: {
							light: "mdi:bug-outline",
							dark: "mdi:bug-outline",
							color: { light: "#e74c3c", dark: "#ff6b6b" },
						},
						name: footer.feedback,
						link: "https://github.com/MicYou-Dev/MicYou/issues",
						rel: "noopener noreferrer",
					},
					{
						icon: {
							light: "mdi:file-document-outline",
							dark: "mdi:file-document-outline",
							color: { light: "#334355", dark: "#6b8aad" },
						},
						name: footer.contributing,
						link: "https://github.com/MicYou-Dev/MicYou/blob/master/CONTRIBUTING.md",
						rel: "noopener noreferrer",
					},
					{
						icon: {
							light: "mdi:shield-lock-outline",
							dark: "mdi:shield-lock-outline",
							color: { light: "#334355", dark: "#6b8aad" },
						},
						name: footer.privacyPolicy,
						link: "/en/docs/privacy",
					},
				],
			},
			{
				icon: {
					light: "mdi:chat-outline",
					dark: "mdi:chat-outline",
					color: { light: "#334355", dark: "#6b8aad" },
				},
				title: footer.community,
				links: [
					{
						icon: {
							light: "mdi:telegram",
							dark: "mdi:telegram",
							color: { light: "#2CA5E0", dark: "#2CA5E0" },
						},
						name: footer.telegramChannel,
						link: "https://t.me/MicYouChannel",
						rel: "noopener noreferrer",
					},
					{
						icon: {
							light: "mdi:qqchat",
							dark: "mdi:qqchat",
							color: { light: "#12B7F5", dark: "#12B7F5" },
						},
						name: footer.qqGroup,
						link: "https://qm.qq.com/q/V16hPpWPKO",
						rel: "noopener noreferrer",
					},
				],
			},
			{
				icon: {
					light: "mdi:heart-outline",
					dark: "mdi:heart-outline",
					color: { light: "#e74c3c", dark: "#ff6b6b" },
				},
				title: footer.support,
				links: [
					{
						icon: {
							light: "mdi:star-outline",
							dark: "mdi:star-outline",
							color: { light: "#f1c40f", dark: "#f1c40f" },
						},
						name: footer.starProject,
						link: "https://github.com/LanRhyme/MicYou/stargazers",
						rel: "noopener noreferrer",
					},
					{
						icon: {
							light: "mdi:hand-coin-outline",
							dark: "mdi:hand-coin-outline",
							color: { light: "#946ce6", dark: "#946ce6" },
						},
						name: footer.sponsor,
						link: "https://afdian.com/a/LanRhyme",
						rel: "noopener noreferrer",
					},
				],
			},
			{
				icon: {
					light: "mdi:robot-outline",
					dark: "mdi:robot-outline",
					color: { light: "#334355", dark: "#6b8aad" },
				},
				title: footer.llm,
				links: [
					{
						icon: {
							light: "mdi:file-document-outline",
							dark: "mdi:file-document-outline",
							color: { light: "#334355", dark: "#6b8aad" },
						},
						name: footer.llmTxt,
						link: "/llms.txt",
					},
					{
						icon: {
							light: "mdi:file-document-multiple-outline",
							dark: "mdi:file-document-multiple-outline",
							color: { light: "#334355", dark: "#6b8aad" },
						},
						name: footer.llmFullTxt,
						link: "/llms-full.txt",
					},
				],
			},
		],
	};
}

// Enhanced Readabilities translations
export const enhancedReadabilities = {
	title: {
		title: "Enhanced Readability",
		titleAriaLabel: "Enhanced Readability",
	},
};

// Page History and Contributors translations
export const gitChangelog = {
	changelog: {
		title: "Changelog",
		noData: "No recent changes",
		lastEdited: "Last edited {{daysAgo}}",
		lastEditedDateFnsLocaleName: "enUS",
		viewFullHistory: "View full history",
		committedOn: " on {{date}}",
	},
	contributors: {
		title: "Contributors",
		noData: "No contributors",
	},
};
