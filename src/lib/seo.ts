import type { Language } from '@/i18n/translations';

export const SITE_NAME = 'CC Switch';
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://ccswitch.io').replace(/\/+$/, '');
export const GITHUB_REPO_URL = 'https://github.com/farion1231/cc-switch';
export const HOMEBREW_CASK_URL = 'https://formulae.brew.sh/cask/cc-switch';
export const SPONSOR_CONTACT_EMAIL = 'support@ccswitch.io';
export const SPONSOR_CONTACT_URL = `mailto:${SPONSOR_CONTACT_EMAIL}`;
export const RELEASES_URL = 'https://github.com/farion1231/cc-switch/releases';
export const OG_IMAGE_PATH = '/og-image.png?v=2';

// Sync with cc-switch package.json on each release.
export const CC_SWITCH_VERSION = '4.0.58';
// First public release of cc-switch (v2.0.3, 2025-08-22) — predates the
// ccswitch.ai squatter (2026-04-23) by ~8 months. Keep this stable.
export const CC_SWITCH_FOUNDING_DATE = '2025-08-22';

export const htmlLang: Record<Language, string> = {
  zh: 'zh-CN',
  en: 'en',
  ja: 'ja',
};

export const hreflang: Record<Language, string> = {
  zh: 'zh-CN',
  en: 'en',
  ja: 'ja',
};

export const ogLocale: Record<Language, string> = {
  zh: 'zh_CN',
  en: 'en_US',
  ja: 'ja_JP',
};

type SeoCopy = {
  title: string;
  description: string;
  keywords?: string;
};

export const seoCopy: Record<Language, Record<'home' | 'download' | 'docs' | 'changelog' | 'sponsors' | 'integrate' | 'tutorials' | 'notFound', SeoCopy>> = {
  zh: {
    home: {
      title: 'CC Switch 官方网站 - AI 编程工具统一管理平台',
      description: 'CC Switch 官方网站。统一管理 Claude Code、Claude Desktop、Codex、Gemini CLI、Grok Build、OpenCode、OpenClaw、Hermes Agent、Pi、MiniMax Code、Kimi Code、DeepSeek Harness、Antigravity、Oh My Pi、GitHub Copilot CLI、WorkBuddy、CodeBuddy CLI、ZCode 和 Qoder CLI 的供应商配置、本地路由、MCP、Skills、会话与用量统计。',
      keywords: 'CC Switch 官方网站,AI 编程工具,Claude Code,Claude Desktop,Codex,Gemini CLI,Grok Build,OpenCode,OpenClaw,Hermes Agent,Pi,MiniMax Code,Kimi Code,DeepSeek Harness,Antigravity,Oh My Pi,GitHub Copilot CLI,WorkBuddy,CodeBuddy CLI,ZCode,Qoder CLI,MCP,Skills,本地路由,供应商切换',
    },
    download: {
      title: 'CC Switch 下载 - macOS / Windows / Linux 官方安装包',
      description: '从官方渠道下载 CC Switch 最新版本。支持 macOS（Apple Silicon 与 Intel 通用）、Windows（x64 / ARM64 安装版与便携版）和 Linux（x64 / ARM64 的 AppImage / deb / rpm）。免费开源。',
      keywords: 'CC Switch 下载,CC Switch download,CC Switch 安装包,CC Switch 官方下载,Claude Code 工具下载,macOS,Windows,Linux',
    },
    docs: {
      title: 'CC Switch 文档 - 安装、配置与使用指南',
      description: '阅读 CC Switch 官方文档，了解安装指南、供应商管理、本地路由、故障转移、MCP、Skills、Prompts、会话管理与常见问题。',
      keywords: 'CC Switch 文档,CC Switch 教程,Claude Code 配置,Codex 配置,Gemini CLI 配置,MCP 管理,Skills 管理',
    },
    changelog: {
      title: 'CC Switch 更新日志 - 官方版本记录',
      description: '查看 CC Switch 官方更新日志，跟踪最新功能、改进、修复、安装方式和版本发布说明。',
      keywords: 'CC Switch 更新日志,CC Switch release notes,CC Switch 版本,AI CLI 工具更新',
    },
    sponsors: {
      title: 'CC Switch 赞助商 - 感谢支持开源的合作伙伴',
      description: '了解支持 CC Switch 持续开发的赞助商与合作伙伴，查看赞助级别、合作详情，以及如何成为 CC Switch 赞助商。',
      keywords: 'CC Switch 赞助商,CC Switch 合作伙伴,开源赞助,GitHub Sponsors,AI CLI 工具赞助',
    },
    integrate: {
      title: 'CC Switch 站长接入 - 给你的用户一键导入按钮',
      description: '中转站、聚合平台和自建网关的站长：在控制台放一个「导入到 CC Switch」按钮，用户点一下就把地址、Key、模型和余额查询加进 Claude Code、Codex 等应用。附链接生成器和接入指南。',
      keywords: 'CC Switch 站长接入,CC Switch 一键导入,ccswitch 深链接,API 中转站,New API,Sub2API,Claude Code 导入',
    },
    tutorials: {
      title: 'CC Switch 攻略 - 官方与社区教程合集',
      description: '官方与社区精选的 CC Switch 攻略，涵盖入门、实战、集成、排错与视频教程，帮助你把 AI 编程 CLI 工作流玩得更顺。',
      keywords: 'CC Switch 攻略,CC Switch 教程,Claude Code 攻略,Codex 教程,故障转移,本地路由,社区教程',
    },
    notFound: {
      title: '页面未找到 - CC Switch',
      description: '这个 CC Switch 页面不存在。请返回官方网站首页或查看官方文档。',
    },
  },
  en: {
    home: {
      title: 'CC Switch Official Website - AI Coding Tool Control Surface',
      description: 'The official CC Switch website. Manage providers, local routing, MCP, Skills, sessions, and usage for Claude Code, Claude Desktop, Codex, Gemini CLI, Grok Build, OpenCode, OpenClaw, Hermes Agent, Pi, MiniMax Code, Kimi Code, DeepSeek Harness, Antigravity, Oh My Pi, GitHub Copilot CLI, WorkBuddy, CodeBuddy CLI, ZCode, and Qoder CLI.',
      keywords: 'CC Switch official website,AI coding tools,Claude Code,Claude Desktop,Codex,Gemini CLI,Grok Build,OpenCode,OpenClaw,Hermes Agent,Pi,MiniMax Code,Kimi Code,DeepSeek Harness,Antigravity,Oh My Pi,GitHub Copilot CLI,WorkBuddy,CodeBuddy CLI,ZCode,Qoder CLI,MCP,Skills,local routing,provider switcher',
    },
    download: {
      title: 'Download CC Switch - Official Installers for macOS / Windows / Linux',
      description: 'Download the latest CC Switch release from the official source. Universal macOS build for Apple Silicon and Intel, Windows x64 / ARM64 installer and portable builds, and Linux x64 / ARM64 AppImage / deb / rpm packages. Free and open source.',
      keywords: 'CC Switch download,download CC Switch,CC Switch installer,CC Switch official download,Claude Code tool download,macOS,Windows,Linux',
    },
    docs: {
      title: 'CC Switch Docs - Installation, Configuration, and User Guide',
      description: 'Read the official CC Switch docs for installation, provider management, local routing, failover, MCP, Skills, Prompts, sessions, and troubleshooting.',
      keywords: 'CC Switch docs,CC Switch tutorial,Claude Code configuration,Codex configuration,Gemini CLI configuration,MCP management,Skills management',
    },
    changelog: {
      title: 'CC Switch Changelog - Official Release Notes',
      description: 'Track official CC Switch release notes, new features, improvements, fixes, installation changes, and version history.',
      keywords: 'CC Switch changelog,CC Switch release notes,CC Switch versions,AI CLI tool updates',
    },
    sponsors: {
      title: 'CC Switch Sponsors - Partners Powering the Project',
      description: 'Meet the sponsors and partners who keep CC Switch growing. Explore sponsor tiers, partnership details, and how to become a CC Switch sponsor.',
      keywords: 'CC Switch sponsors,CC Switch partners,open source sponsorship,GitHub Sponsors,AI CLI tool sponsorship',
    },
    integrate: {
      title: 'CC Switch for Providers - One-Click Import Button for Your Users',
      description: 'For API relays, aggregators, and self-hosted gateways: add an "Import to CC Switch" button so users bring your endpoint, key, models, and balance query into Claude Code, Codex, and more in one click.',
      keywords: 'CC Switch integration,CC Switch import button,ccswitch deep link,API relay,New API,Sub2API,Claude Code import',
    },
    tutorials: {
      title: 'CC Switch Tutorials - Official and Community Guides',
      description: 'Curated tutorials for CC Switch covering getting started, practice setups, integrations, troubleshooting, and video walkthroughs from the team and community.',
      keywords: 'CC Switch tutorials,CC Switch guides,Claude Code tutorial,Codex tutorial,failover guide,local routing,community tutorial',
    },
    notFound: {
      title: 'Page Not Found - CC Switch',
      description: 'This CC Switch page does not exist. Return to the official website or open the official documentation.',
    },
  },
  ja: {
    home: {
      title: 'CC Switch 公式サイト - AI コーディングツール統合管理',
      description: 'CC Switch 公式サイト。Claude Code、Claude Desktop、Codex、Gemini CLI、Grok Build、OpenCode、OpenClaw、Hermes Agent、Pi、MiniMax Code、Kimi Code、DeepSeek Harness、Antigravity、Oh My Pi、GitHub Copilot CLI、WorkBuddy、CodeBuddy CLI、ZCode、Qoder CLI のプロバイダー、ローカルルーティング、MCP、Skills、セッション、使用量を統合管理します。',
      keywords: 'CC Switch 公式サイト,AI コーディングツール,Claude Code,Claude Desktop,Codex,Gemini CLI,Grok Build,OpenCode,OpenClaw,Hermes Agent,Pi,MiniMax Code,Kimi Code,DeepSeek Harness,Antigravity,Oh My Pi,GitHub Copilot CLI,WorkBuddy,CodeBuddy CLI,ZCode,Qoder CLI,MCP,Skills,ローカルルーティング,プロバイダー切替',
    },
    download: {
      title: 'CC Switch ダウンロード - macOS / Windows / Linux 公式インストーラー',
      description: 'CC Switch の最新版を公式サイトからダウンロード。macOS（Apple Silicon / Intel 両対応）、Windows（x64 / ARM64 インストーラーとポータブル版）、Linux（x64 / ARM64 の AppImage / deb / rpm）に対応。無料・オープンソース。',
      keywords: 'CC Switch ダウンロード,CC Switch download,CC Switch インストーラー,CC Switch 公式ダウンロード,Claude Code ツール ダウンロード,macOS,Windows,Linux',
    },
    docs: {
      title: 'CC Switch ドキュメント - インストール、設定、使い方',
      description: 'CC Switch 公式ドキュメント。インストール、プロバイダー管理、ローカルルーティング、フェイルオーバー、MCP、Skills、プロンプト、セッション管理を確認できます。',
      keywords: 'CC Switch ドキュメント,CC Switch 使い方,Claude Code 設定,Codex 設定,Gemini CLI 設定,MCP 管理,Skills 管理',
    },
    changelog: {
      title: 'CC Switch 更新履歴 - 公式リリースノート',
      description: 'CC Switch の公式更新履歴。最新機能、改善、修正、インストール変更、バージョン情報を確認できます。',
      keywords: 'CC Switch 更新履歴,CC Switch release notes,CC Switch バージョン,AI CLI ツール更新',
    },
    sponsors: {
      title: 'CC Switch スポンサー - プロジェクトを支えるパートナー',
      description: 'CC Switch の開発を支えるスポンサーとパートナーをご紹介します。スポンサー階層、提携の詳細、スポンサーになる方法を確認できます。',
      keywords: 'CC Switch スポンサー,CC Switch パートナー,オープンソース支援,GitHub Sponsors,AI CLI ツール支援',
    },
    integrate: {
      title: 'CC Switch サービス提供者向け - ワンクリックインポートボタン',
      description: 'API 中継サービス、アグリゲーター、自前ゲートウェイの運営者向け。「CC Switch にインポート」ボタンを置けば、ユーザーはエンドポイント、キー、モデル、残高照会をワンクリックで Claude Code や Codex に追加できます。',
      keywords: 'CC Switch 連携,CC Switch インポートボタン,ccswitch ディープリンク,API 中継,New API,Sub2API,Claude Code インポート',
    },
    tutorials: {
      title: 'CC Switch チュートリアル - 公式とコミュニティの活用ガイド',
      description: '公式とコミュニティが厳選した CC Switch のチュートリアル。入門・実践・連携・トラブルシュート・動画まで、AI コーディング CLI ワークフローを使いこなす情報を集約。',
      keywords: 'CC Switch チュートリアル,CC Switch 使い方,Claude Code チュートリアル,Codex チュートリアル,フェイルオーバー,ローカルルーティング,コミュニティ',
    },
    notFound: {
      title: 'ページが見つかりません - CC Switch',
      description: 'この CC Switch ページは存在しません。公式サイトのホームまたは公式ドキュメントをご確認ください。',
    },
  },
};

export function absoluteUrl(pathOrUrl: string) {
  if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
}
