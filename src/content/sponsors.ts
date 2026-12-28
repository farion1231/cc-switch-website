import type { Language } from '@/i18n/translations';

import code9527Icon from '@/assets/icons/sponsors/9527code.svg';
import kimiIcon from '@/assets/icons/sponsors/kimi.svg';
import packycodeIcon from '@/assets/icons/sponsors/packycode.svg';
import aicodingIcon from '@/assets/icons/sponsors/aicoding.svg';
import aigocodeIcon from '@/assets/icons/sponsors/aigocode.svg';
import shengsuanyunIcon from '@/assets/icons/sponsors/shengsuanyun.svg';
import aicodemirrorIcon from '@/assets/icons/sponsors/aicodemirror.svg';
import patewayIcon from '@/assets/icons/sponsors/pateway.jpg';
import teamorouterIcon from '@/assets/icons/sponsors/teamorouter-icon-dark.png';
import byteplusIcon from '@/assets/icons/sponsors/byteplus.png';
import huoshanIcon from '@/assets/icons/sponsors/huoshan.png';
import siliconflowIcon from '@/assets/icons/sponsors/siliconflow.svg';
import cubenceIcon from '@/assets/icons/sponsors/cubence.svg';
import ucloudIcon from '@/assets/icons/sponsors/ucloud.svg';
import crazyrouterIcon from '@/assets/icons/sponsors/crazyrouter.svg';
import sssaicodeIcon from '@/assets/icons/sponsors/sssaicode.svg';
import micuIcon from '@/assets/icons/sponsors/micu.svg';
import claudecnIcon from '@/assets/icons/sponsors/claudecn.png';
import runapiIcon from '@/assets/icons/sponsors/runapi.jpg';
import laysoIcon from '@/assets/icons/sponsors/layso.svg';
import modelgoIcon from '@/assets/icons/sponsors/modelgo.svg';
import wahoaiIcon from '@/assets/icons/sponsors/wahoai.svg';
import openmodelIcon from '@/assets/icons/sponsors/openmodel.jpg';
import buytokenIcon from '@/assets/icons/sponsors/buytoken.svg';
import apikeyFunIcon from '@/assets/icons/sponsors/apikeyfun.png';
import apinebulaIcon from '@/assets/icons/sponsors/apinebula_icon.png';
import qiniuIcon from '@/assets/icons/sponsors/qiniu.png';
import haoaiIcon from '@/assets/icons/sponsors/haoai.svg';
import stringaiIcon from '@/assets/icons/sponsors/stringai.png';
import fennoIcon from '@/assets/icons/sponsors/fenno-icon.webp';
import a6apiIcon from '@/assets/icons/sponsors/a6api.png';
import newapiIcon from '@/assets/icons/sponsors/newapi.svg';
import subrouterIcon from '@/assets/icons/sponsors/subrouter.svg';
import sudocodeIcon from '@/assets/icons/sponsors/sudocode.png';
import sudocodeUsIcon from '@/assets/icons/sponsors/sudocode-us.png';
import soleapiIcon from '@/assets/icons/sponsors/soleapi.svg';
import xycaiIcon from '@/assets/icons/sponsors/xycai-icon.png';
import modelflareIcon from '@/assets/icons/sponsors/modelflare.jpg';
import alltokensIcon from '@/assets/icons/sponsors/alltokens.png';
import alltokensSiIcon from '@/assets/icons/sponsors/alltokens-si.png';
import ppioIcon from '@/assets/icons/sponsors/ppio.png';
import fluxaIcon from '@/assets/icons/sponsors/fluxa.png';
import api88Icon from '@/assets/icons/sponsors/88api.png';
import deeprouterIcon from '@/assets/icons/sponsors/deeprouter.png';
import fastaitokenIcon from '@/assets/icons/sponsors/fastaitoken.png';
import apioneIcon from '@/assets/icons/sponsors/apione.png';

import kimiBannerZh from '@/assets/banners/sponsors/kimi-banner-zh.png';
import kimiBannerEn from '@/assets/banners/sponsors/kimi-banner-en.png';

export type SponsorTier = 'flagship' | 'gold' | 'standard';

export type SponsorCategory =
  | 'relay'
  | 'subscription'
  | 'aggregator'
  | 'account-service'
  | 'native-platform';

export type LocalizedText = Record<Language, string>;

export type LocalizedAsset = Partial<Record<Language, string>> & { default: string };

export interface Sponsor {
  id: string;
  name: string | LocalizedText;
  icon: string | LocalizedAsset;
  url: string | LocalizedText;
  tier: SponsorTier;
  category?: SponsorCategory;
  tagline: LocalizedText;
  description: LocalizedText;
  perk?: LocalizedText;
  /** A plain string shows in every language; a per-language map shows only where the code applies. */
  couponCode?: string | Partial<Record<Language, string>>;
  banner?: LocalizedAsset;
  bannerLinks?: Array<{
    label: LocalizedText;
    url: string;
    primary?: boolean;
  }>;
  iconBg?: 'light' | 'dark' | 'auto';
  /**
   * The icon is a full-bleed tile that already carries its own background
   * (a square/circle/squircle filling the whole viewBox). Render it edge to
   * edge instead of shrinking it to the transparent-logo size, and skip the
   * decorative plate behind it — otherwise the tile floats inside a visible
   * ring. Mirrors `shape: "tile"` in the main app's icon metadata.
   */
  iconTile?: boolean;
  iconFollowsTheme?: boolean;
  featured?: boolean;
}

// Mirrors the main project's README order, followed by website-only sponsors.
const sponsorDisplayOrder = [
  'kimi-k2-7-code',
  'aicodemirror',
  'packycode',
  'apinebula',
  'pateway',
  'modelflare',
  'haoai',
  'stringai',
  'fenno',
  'layso',
  'modelgo',
  'wahoai',
  'openmodel',
  'buytoken',
  'fluxa',
  'sudocode',
  'aigocode',
  'teamorouter',
  'aicoding',
  'subrouter',
  'runapi',
  'shengsuanyun',
  '88api',
  'apikey-fun',
  '9527code',
  'ppio',
  'new-api',
  'claudecn',
  'byteplus',
  'siliconflow',
  'a6api',
  'ucloud',
  'sssaicode',
  'soleapi',
  'micu',
  'cubence',
  'crazyrouter',
  'qiniu',
  'sudocode-us',
  'xycai',
  'alltokens',
  'alltokens-si',
  'apione',
  'deeprouter',
  'fastaitoken',
] as const;

const sponsorDisplayRank = new Map<string, number>(
  sponsorDisplayOrder.map((id, index) => [id, index]),
);

export const sponsors: Sponsor[] = ([
  {
    id: 'kimi-k2-7-code',
    name: 'Kimi K3.1 Pro',
    icon: kimiIcon,
    url: {
      zh: 'https://platform.kimi.com?track_id=track-7cf2b91dcde043eda6ef9a95951a042c&aff=cc-switch',
      en: 'https://platform.kimi.ai?track_id=track-674ed6e2af924a5682a87421f7cf753a&aff=cc-switch',
      ja: 'https://platform.kimi.ai?track_id=track-674ed6e2af924a5682a87421f7cf753a&aff=cc-switch',
    },
    tier: 'flagship',
    category: 'native-platform',
    featured: true,
    banner: { zh: kimiBannerZh, en: kimiBannerEn, ja: kimiBannerEn, default: kimiBannerEn },
    bannerLinks: [
      {
        label: { zh: 'Kimi Code 套餐 · 中文站', en: 'Kimi Code Plan · China', ja: 'Kimi Code プラン · 中国向け' },
        url: 'https://www.kimi.com/code?aff=cc-switch',
        primary: true,
      },
      {
        label: { zh: 'Kimi Code 套餐 · 国际站', en: 'Kimi Code Plan · Global', ja: 'Kimi Code プラン · Global' },
        url: 'https://www.kimi.ai/code?aff=cc-switch',
        primary: true,
      },
      {
        label: { zh: 'Kimi API · 中文站', en: 'Kimi API · China', ja: 'Kimi API · 中国向け' },
        url: 'https://platform.kimi.com?track_id=track-7cf2b91dcde043eda6ef9a95951a042c&aff=cc-switch',
      },
      {
        label: { zh: 'Kimi API · 国际站', en: 'Kimi API · Global', ja: 'Kimi API · Global' },
        url: 'https://platform.kimi.ai?track_id=track-674ed6e2af924a5682a87421f7cf753a&aff=cc-switch',
      },
    ],
    tagline: {
      zh: 'Moonshot AI 迄今最强的 3T 级开放权重模型',
      en: "Moonshot AI's most capable 3T-class open-weight model",
      ja: 'Moonshot AI 史上最高性能の 3T クラス・オープンウェイトモデル',
    },
    description: {
      zh: 'Kimi K3.1 Pro 是 Moonshot AI 迄今最强的 3T 级开放权重模型，支持 100 万 Token 上下文。基于 Kimi K3，通过更大规模的后训练计算，K3.1 Pro 在编程、Agent 工作流、3D 创作和推理等方面实现持续提升。借助 CC Switch，你可以在各种 Agentic 工具中轻松配置并切换至 Kimi K3.1 Pro。',
      en: "Kimi K3.1 Pro is Moonshot AI's most capable 3T-class open-weight model to date, with a 1-million-token context window. Built on Kimi K3 with substantially larger post-training compute, it delivers consistent gains across coding, agentic workflows, 3D creation, and reasoning. CC Switch makes it easy to configure and switch to Kimi K3.1 Pro across agentic tools.",
      ja: 'Kimi K3.1 Pro は、Moonshot AI がこれまでに開発した中で最も高性能な 3T クラスのオープンウェイトモデルで、100 万トークンのコンテキストウィンドウに対応しています。Kimi K3 をベースに、より大規模な事後学習の計算資源を投入したことで、コーディング、エージェントワークフロー、3D 制作、推論の各分野で着実に性能が向上しています。CC Switch を使えば、さまざまなエージェントツールで Kimi K3.1 Pro を手軽に設定・切り替えできます。',
    },
    perk: {
      zh: 'API 新用户首充返 10% 额度，最高 ¥1000',
      en: 'New API users: 10% bonus credit on first top-up, up to CNY ¥1,000',
      ja: 'API 新規ユーザー：初回チャージの 10% を還元（最大 CNY ¥1,000）',
    },
  },
  {
    id: 'packycode',
    name: 'PackyCode',
    icon: packycodeIcon,
    url: 'https://www.packyapi.net/register?aff=cc-switch',
    tier: 'standard',
    category: 'relay',
    featured: true,
    iconBg: 'light',
    tagline: {
      zh: '稳定高效的 API 中转服务',
      en: 'Stable, high-performance API relay',
      ja: '安定・高効率の API 中継サービス',
    },
    description: {
      zh: 'PackyCode 是一家稳定、高效的 API 中转服务商，提供 Claude Code、Codex、Gemini 等多种中转服务。注册后填写优惠码可享首充优惠。',
      en: 'PackyCode is a stable, high-performance API relay provider supporting Claude Code, Codex, Gemini, and more. Register and apply the coupon for a first-recharge discount.',
      ja: 'PackyCode は Claude Code、Codex、Gemini などに対応する安定・高効率な API 中継サービスです。登録時にクーポンコードを使うと初回チャージが割引になります。',
    },
    perk: {
      zh: '首次充值 9 折，需在支付时填写优惠码"cc-switch"',
      en: '10% off first recharge — apply coupon "cc-switch" at checkout',
      ja: '初回チャージ 10% オフ（お支払い時にクーポンコード「cc-switch」を入力）',
    },
    couponCode: 'cc-switch',
  },
  {
    id: 'aicoding',
    name: 'AICoding',
    icon: aicodingIcon,
    url: 'https://aicoding.inc/i/CCSWITCH',
    tier: 'standard',
    category: 'relay',
    tagline: {
      zh: '全球大模型 API 超值中转服务',
      en: 'Cost-effective global AI model API relay',
      ja: '高コスパなグローバル AI モデル API 中継',
    },
    description: {
      zh: 'AICoding 提供 Claude Code、GPT、Gemini 及国内主流模型的 API 中转服务，Claude Code 低至 1.9 折、GPT 低至 0.1 折，并支持企业级高并发、极速开票与 7×24 专属技术支持。',
      en: 'AICoding provides API relay access to Claude Code, GPT, Gemini, and major Chinese models, with Claude Code at 19% of the original price and GPT at just 1%. It also supports enterprise-grade concurrency, fast invoicing, and dedicated 24/7 technical support.',
      ja: 'AICoding は Claude Code、GPT、Gemini、中国の主要モデルに対応する API 中継サービスです。Claude Code は 81% オフ、GPT は 99% オフで、エンタープライズ級の高同時接続、迅速な請求書発行、24 時間年中無休の専属テクニカルサポートを提供します。',
    },
    perk: {
      zh: 'CC Switch 用户首充 9 折',
      en: '10% off first top-up for CC Switch users',
      ja: 'CC Switch ユーザーは初回チャージ 10% オフ',
    },
  },
  {
    id: 'aigocode',
    name: 'AIGoCode',
    icon: aigocodeIcon,
    url: 'https://aigocode.net/invite/CC-SWITCH',
    tier: 'standard',
    category: 'aggregator',
    featured: true,
    tagline: {
      zh: '订阅制 AI 编程平台',
      en: 'Subscription-based AI coding platform',
      ja: 'サブスクリプション型 AI コーディングプラットフォーム',
    },
    description: {
      zh: '订阅制 AI 编程平台，不只按 token 算钱。一个账号包月畅用 Claude Code、Codex、Gemini，国内直连、响应快。',
      en: 'A subscription-based AI coding platform, not just pay-per-token. One account, one monthly plan for Claude Code, Codex and Gemini, with direct connection on the mainland and fast responses.',
      ja: 'トークン従量課金だけではない、サブスクリプション型の AI コーディングプラットフォーム。1 つのアカウント・月額プランで Claude Code、Codex、Gemini を使い放題、中国本土から直接接続でき、レスポンスも高速。',
    },
    perk: {
      zh: '通过链接订阅额外送 10% 额度',
      en: 'Extra 10% credits when you subscribe via the link',
      ja: 'リンクからのサブスクリプションで 10% クレジット追加',
    },
  },
  {
    id: 'aicodemirror',
    name: 'AICodeMirror',
    icon: aicodemirrorIcon,
    url: 'https://www.aicodemirror.net/register?invitecode=9915W3',
    tier: 'standard',
    category: 'relay',
    featured: true,
    tagline: {
      zh: '官方高稳定中转服务',
      en: 'High-stability official relay',
      ja: '安定性重視の公式中継サービス',
    },
    description: {
      zh: 'AICodeMirror 提供 Claude Code / Codex / Gemini CLI 官方高稳定中转服务，支持企业级高并发、极速开票、7×24 专属技术支持。Claude Code 低至 3.8 折，Codex 0.2 折，Gemini 0.9 折。',
      en: 'AICodeMirror delivers high-stability official relays for Claude Code, Codex, and Gemini CLI with enterprise concurrency, fast invoicing, and 24/7 dedicated support. Claude Code / Codex / Gemini at as low as 38% / 2% / 9% of the original price.',
      ja: 'AICodeMirror は Claude Code / Codex / Gemini CLI に対応する公式高安定中継サービス。企業向け高並列処理、即日インボイス、24 時間体制の専属サポートを提供。Claude Code / Codex / Gemini は最安で元価格の 38% / 2% / 9%。',
    },
    perk: {
      zh: '首充 8 折，企业最高 7.5 折',
      en: '20% off first recharge (up to 25% for enterprise)',
      ja: '初回 20% オフ（法人は最大 25% オフ）',
    },
  },
  {
    id: 'shengsuanyun',
    name: { zh: '胜算云', en: 'Shengsuanyun', ja: 'Shengsuanyun' },
    icon: shengsuanyunIcon,
    url: 'https://www.shengsuanyun.com/?from=CH_4HHXMRYF',
    tier: 'standard',
    category: 'native-platform',
    featured: true,
    tagline: {
      zh: '工业级 AI 任务并行执行平台',
      en: 'Industrial-grade parallel AI execution',
      ja: '産業グレードの AI 並列実行プラットフォーム',
    },
    description: {
      zh: '胜算云是专为 AI Native Teams 服务的超级工厂，聚合 Claude、ChatGPT、Gemini 等海内外 LLM 及多媒体模型算力。全站 SLA 高达 99.7%，提供企业级专属网关、智能路由、安全防护与 BYOK 密钥托管。',
      en: 'Shengsuanyun is an industrial-grade super factory for AI Native Teams, aggregating Claude, ChatGPT, Gemini, and multimodal model compute. 99.7% SLA with enterprise gateways, smart routing, security, and BYOK key custody.',
      ja: 'Shengsuanyun は AI Native Teams 向けの産業グレードな統合プラットフォーム。Claude や ChatGPT、Gemini など国内外の LLM・マルチモーダルモデルを集約し、99.7% の SLA、専用ゲートウェイ、スマートルーティング、BYOK 鍵管理を提供します。',
    },
    perk: {
      zh: '新用户 10 元模力 + 首充 10% 赠送',
      en: '¥10 credit + 10% bonus on first recharge',
      ja: '新規 ¥10 クレジット + 初回 10% ボーナス',
    },
  },
  {
    id: 'pateway',
    name: 'PatewayAI',
    icon: patewayIcon,
    url: 'https://pateway.ai/?ch=etzpm8&aff=WB6M6F67#/',
    tier: 'standard',
    category: 'relay',
    featured: true,
    iconBg: 'light',
    tagline: {
      zh: '官方渠道高质量 API 中转',
      en: 'Official-channel high-quality relay',
      ja: '公式チャネルの高品質 API 中継',
    },
    description: {
      zh: '面向资深 AI 开发者，完整支持 Claude、GPT 系列与国内主流模型。所有模型来自官方高质量渠道，绝无稀释、绝无伪造，计费明细透明可查；支持企业级并发、专属管理后台、正式合同与发票。',
      en: 'For experienced AI developers, with full support for Claude, GPT, and mainstream Chinese models from official high-quality channels — never diluted, never faked, with transparent billing, enterprise concurrency, a dedicated admin console, and contracts/invoices.',
      ja: '経験豊富な AI 開発者向け。Claude、GPT シリーズ、中国の主要モデルを公式の高品質チャネルからフルサポートし、希釈や偽装は一切なし。課金明細は透明で、企業向け並列処理・専用管理コンソール・契約書とインボイスにも対応。',
    },
    perk: {
      zh: '注册送 $1 试用，经济模式低至 0.5 折，邀请奖励最高 $150',
      en: 'Free $1 trial on signup, economy mode from 5% of the price, referral bonus up to $150',
      ja: '登録で $1 トライアル、エコノミーモードは最安 5%、紹介報酬は最大 $150',
    },
  },
  {
    id: 'teamorouter',
    name: 'TeamoRouter',
    icon: teamorouterIcon,
    url: {
      zh: 'https://teamorouter.com/zh?utm_source=cc_switch&utm_medium=referral&utm_campaign=ai_directory',
      en: 'https://teamorouter.com/?utm_source=cc_switch&utm_medium=referral&utm_campaign=ai_directory',
      ja: 'https://teamorouter.com/?utm_source=cc_switch&utm_medium=referral&utm_campaign=ai_directory',
    },
    tier: 'standard',
    category: 'aggregator',
    iconBg: 'dark',
    tagline: {
      zh: '企业级 Agentic LLM 网关',
      en: 'Enterprise Agentic LLM gateway',
      ja: 'エンタープライズ Agentic LLM ゲートウェイ',
    },
    description: {
      zh: 'TeamoRouter 是面向开发者、AI 团队和企业的企业级 Agentic LLM 网关。无需订阅即可通过统一 API 访问 Claude Code、Codex、Gemini CLI、OpenAI Codex 和其他热门 AI Agent，聚合数百家官方模型提供商与可信基础设施伙伴，提供 99.6% SLA、最高 5,000 QPM 吞吐量、智能路由、团队管理、BYOK 与用量分析。',
      en: 'TeamoRouter is an enterprise-grade Agentic LLM gateway for developers, AI teams, and businesses. Without subscriptions, one unified API provides access to Claude Code, Codex, Gemini CLI, OpenAI Codex, and other popular AI agents, aggregating hundreds of official model providers and trusted infrastructure partners with 99.6% SLA, up to 5,000 QPM, smart routing, team management, BYOK, and usage analytics.',
      ja: 'TeamoRouter は、開発者、AI チーム、企業向けのエンタープライズグレード Agentic LLM ゲートウェイです。サブスクリプション不要で、統一 API から Claude Code、Codex、Gemini CLI、OpenAI Codex などにアクセスでき、数百の公式モデルプロバイダーと信頼できるインフラパートナーを集約します。99.6% SLA、最大 5,000 QPM、スマートルーティング、チーム管理、BYOK、利用分析に対応します。',
    },
    perk: {
      zh: '新用户首次充值 9 折',
      en: '10% off first top-up for new users',
      ja: '新規ユーザー初回チャージ 10% オフ',
    },
  },
  {
    id: 'ppio',
    name: 'PPIO',
    icon: ppioIcon,
    url: 'https://ppio.com/activity/ccswitch',
    tier: 'standard',
    category: 'native-platform',
    tagline: {
      zh: '国内领先的独立 Agentic Cloud',
      en: 'Leading independent Agentic Cloud in China',
      ja: '中国有数の独立系 Agentic Cloud',
    },
    description: {
      zh: 'PPIO 是国内领先的独立 Agentic Cloud 服务商，由 PPTV 创始人姚欣和前 PPTV 首席架构师王闻宇于 2018 年联合创立。一个 API Key 即可调用 DeepSeek-V4-Flash、Kimi-K3、GLM-5.2、MiniMax-M3 等旗舰开源模型；企业 Token Plan 最低 6 折并支持 200 席位，Fusion 融合模型以 1/10 的价格比肩 Fable5。',
      en: 'PPIO is a leading independent Agentic Cloud provider in China, co-founded in 2018 by PPTV founder Yao Xin and former PPTV chief architect Wang Wenyu. One API key provides access to flagship open-source models such as DeepSeek-V4-Flash, Kimi-K3, GLM-5.2, and MiniMax-M3. Its enterprise Token Plan is available at up to 40% off for as many as 200 seats, while the Fusion blended model matches Fable5 at one-tenth of the price.',
      ja: 'PPIO は中国有数の独立系 Agentic Cloud プロバイダーで、PPTV 創業者の姚欣氏と元 PPTV チーフアーキテクトの王聞宇氏が 2018 年に共同設立しました。API キー 1 つで DeepSeek-V4-Flash、Kimi-K3、GLM-5.2、MiniMax-M3 などの主要なオープンソースモデルを利用できます。法人向け Token Plan は最大 40% オフで 200 席まで対応し、Fusion 融合モデルは 1/10 の価格で Fable5 に匹敵します。',
    },
    perk: {
      zh: '实名认证送 ¥10 代金券，邀请充值最高返 15%',
      en: '¥10 voucher after identity verification, plus up to 15% referral cashback',
      ja: '本人確認で ¥10 クーポン、紹介チャージで最大 15% キャッシュバック',
    },
  },
  {
    id: 'byteplus',
    name: { zh: '火山方舟', en: 'Dola Seed', ja: 'Dola Seed' },
    icon: { zh: huoshanIcon, en: byteplusIcon, ja: byteplusIcon, default: byteplusIcon },
    url: {
      zh: 'https://www.volcengine.com/activity/ai618?utm_campaign=hw&utm_content=hw&utm_medium=devrel_tool_web&utm_source=OWO&utm_term=ccswitch',
      en: 'https://www.byteplus.com/en/product/modelark?utm_campaign=hw&utm_content=ccswitch&utm_medium=devrel_tool_web&utm_source=OWO&utm_term=ccswitch',
      ja: 'https://www.byteplus.com/en/product/modelark?utm_campaign=hw&utm_content=ccswitch&utm_medium=devrel_tool_web&utm_source=OWO&utm_term=ccswitch',
    },
    tier: 'standard',
    category: 'native-platform',
    tagline: {
      zh: '字节自研全模态大模型平台',
      en: 'ByteDance full-modal LLM platform',
      ja: 'ByteDance のフルモーダル LLM プラットフォーム',
    },
    description: {
      zh: '方舟 Coding Plan 集成 Doubao-Seed、Doubao-Seedance、Doubao-Seedream 等字节跳动自研模型，覆盖文本、代码、图像、视频等多模态任务。最新支持 MiniMax-M3、DeepSeek-V4 系列、GLM-5.1、Doubao-Seed-2.0 系列、Kimi-K2.6 等模型，工具不限，可为不同任务切换合适的 AI 引擎。',
      en: 'Dola Seed 2.0 is a full-modal general large model by ByteDance. Built on a unified multimodal architecture, it supports text, images, audio, and video. It natively enables agent collaboration with strong reasoning, long-task execution, tool integration, and coding capabilities. Accessible via the ModelArk platform.',
      ja: 'Dola Seed 2.0 は ByteDance がグローバル市場向けに独自開発したフルモーダル汎用大規模モデルです。統一マルチモーダルアーキテクチャを基盤に、テキスト・画像・音声・動画の統合的な理解と生成をサポート。エージェント連携をネイティブに実現し、強力な推論・コーディング能力を備えています。ModelArk プラットフォームから利用可能。',
    },
    perk: {
      zh: '首两个月 2.5 折，叠加邀请码低至 9.4 元/月',
      en: '500K free tokens per model on signup',
      ja: '登録でモデルごとに 50 万トークン無料',
    },
    couponCode: { zh: '6J6FV5N2' },
  },
  {
    id: 'siliconflow',
    name: { zh: '硅基流动', en: 'SiliconFlow', ja: 'SiliconFlow' },
    icon: siliconflowIcon,
    url: 'https://cloud.siliconflow.cn/i/YflgU2Ve',
    tier: 'standard',
    category: 'native-platform',
    tagline: {
      zh: '高性能多模态 AI 基础设施',
      en: 'High-performance multimodal AI infra',
      ja: '高性能なマルチモーダル AI インフラ',
    },
    description: {
      zh: '高性能 AI 基础设施与模型 API 平台，一站式提供语言、语音、图像、视频等多模态模型。支持按量计费、高速推理与企业级稳定性，已兼容 OpenClaw。',
      en: 'High-performance AI infra and model API platform with multimodal models (language, speech, image, video). Pay-as-you-go, fast inference, enterprise-grade stability. Compatible with OpenClaw.',
      ja: '高性能 AI インフラとモデル API プラットフォーム。言語・音声・画像・映像のマルチモーダルモデルをワンストップで提供し、従量課金・高速推論・企業向け安定性を備えています。OpenClaw 対応。',
    },
    perk: {
      zh: '实名注册即送 ¥16',
      en: '¥16 credit on KYC signup',
      ja: '本人確認登録で ¥16',
    },
  },
  {
    id: 'cubence',
    name: 'Cubence',
    icon: cubenceIcon,
    url: 'https://cubence.com/signup?code=CCSWITCH&source=ccs',
    tier: 'standard',
    category: 'relay',
    tagline: {
      zh: '可靠高效的 API 中继',
      en: 'Reliable and efficient API relay',
      ja: '信頼性の高い API 中継',
    },
    description: {
      zh: '可靠高效的 API 中继服务提供商，支持 Claude Code、Codex、Gemini 等模型，提供按量、包月等灵活计费方式。',
      en: 'Reliable, efficient API relay supporting Claude Code, Codex, Gemini, with flexible pay-as-you-go and monthly billing.',
      ja: '信頼性が高く効率的な API 中継サービス。Claude Code、Codex、Gemini に対応し、従量課金や月額プランを選べます。',
    },
    perk: {
      zh: '每次充值 9 折优惠',
      en: '10% off every recharge',
      ja: '毎回チャージ 10% オフ',
    },
    couponCode: 'CCSWITCH',
  },
  {
    id: 'ucloud',
    name: { zh: '优云智算', en: 'Compshare', ja: 'Compshare' },
    icon: ucloudIcon,
    url: 'https://www.compshare.cn/coding-plan?ytag=GPU_YY_YX_git_cc-switch',
    tier: 'standard',
    category: 'subscription',
    iconTile: true,
    tagline: {
      zh: 'UCloud 旗下 AI 云平台',
      en: 'AI cloud platform by UCloud',
      ja: 'UCloud 傘下の AI クラウド',
    },
    description: {
      zh: '优云智算是 UCloud 旗下 AI 云平台，提供国内外稳定模型 API。主打高性价比国模 Coding Plan 套餐，支持 Claude Code、Codex 与 API 调用，企业高并发、7×24 技术支持、自助开票。',
      en: 'Compshare is the AI cloud by UCloud, offering stable Chinese and global model APIs. Cost-effective Coding Plans for Claude Code, Codex, and API access with enterprise concurrency, 24/7 support, and self-serve invoices.',
      ja: 'Compshare は UCloud 傘下の AI クラウドプラットフォーム。国内外の安定したモデル API を提供し、Coding Plan・Claude Code・Codex に対応。法人向けに高並列処理、24 時間サポート、セルフ請求書発行を備えます。',
    },
    perk: {
      zh: '注册送 ¥5 平台体验金',
      en: '¥5 free credit on signup',
      ja: '登録で ¥5 のクレジット',
    },
  },
  {
    id: 'crazyrouter',
    name: 'Crazyrouter',
    icon: crazyrouterIcon,
    url: 'https://crazyrouter.com/register?aff=OZcm&ref=cc-switch',
    tier: 'standard',
    category: 'aggregator',
    tagline: {
      zh: '高性能 AI API 聚合平台',
      en: 'High-performance AI API aggregator',
      ja: '高性能 AI API アグリゲーター',
    },
    description: {
      zh: '一个 API Key 即可访问 300+ 模型，包括 Claude Code、Codex、Gemini CLI 等。全部模型低至官方定价的 55%，支持自动故障转移、智能路由和无限并发。',
      en: 'One API key for 300+ models including Claude Code, Codex, Gemini CLI. From 55% of official pricing with automatic failover, smart routing, and unlimited concurrency.',
      ja: '1 つの API Key で Claude Code、Codex、Gemini CLI を含む 300 以上のモデルへアクセス。公式価格の 55% から利用でき、自動フェイルオーバー・スマートルーティング・無制限並列を実現。',
    },
    perk: {
      zh: '免费 $2 + 首充 30% 奖励',
      en: 'Free $2 + 30% first-recharge bonus',
      ja: '$2 無料 + 初回 30% ボーナス',
    },
    couponCode: 'CCSWITCH',
  },
  {
    id: 'sssaicode',
    name: 'SSSAiCode',
    icon: sssaicodeIcon,
    url: 'https://sssaicodeapi.com/register?ref=DCP0SM',
    tier: 'standard',
    category: 'relay',
    iconTile: true,
    tagline: {
      zh: '稳定平价的 Claude / CodeX 中转',
      en: 'Affordable Claude / CodeX relay',
      ja: '手頃な Claude / CodeX 中継',
    },
    description: {
      zh: '稳定可靠的 API 中转站，致力于提供稳定、可靠、平价的 Claude、CodeX 模型服务，支持当日快速开票。',
      en: 'Reliable API relay focused on stable, affordable Claude and CodeX access with same-day invoicing.',
      ja: '安定・信頼性・低価格にこだわった Claude / CodeX 中継サービス。当日インボイス発行に対応。',
    },
    perk: {
      zh: '每次充值额外 $10 奖励',
      en: 'Extra $10 bonus on every recharge',
      ja: '毎回チャージで $10 ボーナス',
    },
  },
  {
    id: 'micu',
    name: { zh: '米醋 API', en: 'Micu', ja: 'Micu' },
    icon: micuIcon,
    url: 'https://www.micuapi.ai/register?aff=aOYQ',
    tier: 'standard',
    category: 'relay',
    tagline: {
      zh: '试错零成本的中转服务',
      en: 'Zero-risk LLM relay',
      ja: 'リスクゼロの LLM 中継',
    },
    description: {
      zh: '致力于提供极致性价比与高稳定性的全球大模型中转服务。背后有实体企业做核心保障，支持极速正规开票。1 元起充、0 手续费随时退款。',
      en: 'Cost-effective and stable global LLM relay backed by a registered company with fast official invoices. ¥1 minimum recharge with zero-fee refunds anytime.',
      ja: 'コスパと安定性を追求した LLM 中継。実体企業が運営し、即時インボイスを発行。¥1 から利用でき、手数料無料で随時返金可能。',
    },
    perk: {
      zh: '注册并使用优惠码享 9 折',
      en: '10% off with coupon',
      ja: 'クーポンで 10% オフ',
    },
    couponCode: 'ccswitch',
  },
  {
    id: 'claudecn',
    name: 'ClaudeCN',
    icon: claudecnIcon,
    url: 'https://claudecn.ai/register?aff=HEL9',
    tier: 'standard',
    category: 'relay',
    iconBg: 'light',
    tagline: {
      zh: '企业级 AI 中转平台',
      en: 'Enterprise-grade AI gateway',
      ja: 'エンタープライズ向け AI ゲートウェイ',
    },
    description: {
      zh: '实体企业运营的企业级 AI 中转平台，提供 Claude、GPT、DeepSeek 等热门模型的高可用商用 API 服务。支持企业采购流程，可对公打款、签约，服务合规有保障。',
      en: 'Enterprise-grade AI gateway operated by a registered company. High-availability commercial API access to Claude, GPT, and DeepSeek with corporate bank transfers, signed contracts, and full compliance.',
      ja: '実体企業が運営するエンタープライズ向け AI ゲートウェイ。Claude、GPT、DeepSeek など主要モデルへの高可用な商用 API を提供し、法人振込・正式契約・コンプライアンスに対応。',
    },
    perk: {
      zh: '企业采购流程，合规有保障',
      en: 'Enterprise procurement with full compliance',
      ja: '法人調達・コンプライアンス対応',
    },
  },
  {
    id: 'runapi',
    name: 'RunAPI',
    icon: runapiIcon,
    url: 'https://runapi.site/register?aff=iOKB',
    tier: 'standard',
    category: 'aggregator',
    iconBg: 'dark',
    tagline: {
      zh: '150+ 模型低至 1 折',
      en: '150+ models from 10% of official price',
      ja: '150+ モデルを公式価格の 10% から',
    },
    description: {
      zh: '高效稳定的 AI 模型 API 中转平台，一个 API Key 即可访问 OpenAI、Claude、Gemini、DeepSeek、Grok 等 150+ 主流模型，低至 1 折，可无缝兼容 Claude Code、OpenClaw 等工具。',
      en: 'High-performance AI model API gateway — one API key for 150+ models including OpenAI, Claude, Gemini, DeepSeek, and Grok at as low as 10% of official pricing. Seamless with Claude Code and OpenClaw.',
      ja: '高効率で安定した AI モデル API ゲートウェイ。1 つの API Key で OpenAI、Claude、Gemini、DeepSeek、Grok など 150 以上のモデルに公式価格の 10% からアクセス可能。Claude Code や OpenClaw とシームレス連携。',
    },
    perk: {
      zh: '首次充值 9 折',
      en: '10% off first top-up',
      ja: '初回チャージ 10% オフ',
    },
  },
  {
    id: 'layso',
    name: 'LAYSO AI',
    icon: laysoIcon,
    url: 'https://www.layso.ai/?aff=ccswitch',
    tier: 'standard',
    category: 'aggregator',
    iconTile: true,
    tagline: {
      zh: '高稳定、高性价比的 AI API 服务商',
      en: 'Highly stable, cost-effective AI API provider',
      ja: '安定性とコストパフォーマンスに優れた AI API プロバイダー',
    },
    description: {
      zh: 'LAYSO AI 是一家高稳定、高性价比的 AI API 服务商，支持 Claude Code、Codex、Gemini、DeepSeek、Kimi、GLM 等 100+ 主流 AI 模型。GPT 最低 0.025x 倍率，国产模型 2.5 折起，GPT 上下文不额外双倍计费，提供企业专线、智能路由及开票服务。',
      en: 'LAYSO AI is a highly stable, cost-effective AI API provider supporting 100+ mainstream AI models, including Claude Code, Codex, Gemini, DeepSeek, Kimi, and GLM. GPT starts at a 0.025x multiplier, Chinese models start at 25% of the official price, and GPT context carries no extra 2x billing. Enterprise dedicated lines, smart routing, and invoicing are also available.',
      ja: 'LAYSO AI は安定性とコストパフォーマンスに優れた AI API プロバイダーで、Claude Code、Codex、Gemini、DeepSeek、Kimi、GLM など 100 以上の主要 AI モデルに対応しています。GPT は最低 0.025 倍の倍率、中国系モデルは公式価格の 25% から利用でき、GPT のコンテキストに追加の 2 倍課金はありません。企業向け専用回線、スマートルーティング、請求書発行にも対応しています。',
    },
    perk: {
      zh: '新用户首次充值填写优惠码享 9 折',
      en: '10% off the first top-up for new users with the code',
      ja: '新規ユーザーはコード入力で初回チャージ 10% オフ',
    },
    couponCode: 'ccswitch',
  },
  {
    id: 'modelgo',
    name: 'ModelGo',
    icon: modelgoIcon,
    url: 'https://modelgo.ai/?utm_source=cc-switch&utm_medium=sponsorship&utm_content=website&campaign_id=cc-switch&ad_group_id=website',
    tier: 'standard',
    category: 'aggregator',
    iconBg: 'light',
    tagline: {
      zh: '一站式 AI 模型聚合平台',
      en: 'One-stop AI model aggregation platform',
      ja: 'ワンストップの AI モデル統合プラットフォーム',
    },
    description: {
      zh: 'ModelGo 是一站式 AI 模型聚合平台，一个 API Key 即可调用 Claude、GPT、Gemini、DeepSeek 等热门模型和图片、语音、视频模型。兼容 OpenAI 和 Anthropic 协议，无缝接入 Claude Code、Codex、Cursor 等工具。服务可用性 99.99%，并提供 7×24 小时技术支持。调用费用逐笔可查，提供可视化看板，支持预算与消费上限管理。',
      en: "ModelGo is a one-stop AI model aggregation platform. A single API key gives you access to Claude, GPT, Gemini, DeepSeek, and other popular models, as well as image, speech, and video models. It is compatible with the OpenAI and Anthropic protocols and plugs seamlessly into tools such as Claude Code, Codex, and Cursor. The platform offers 99.99% service availability and 24/7 technical support. Every call's cost is itemized, with a visual dashboard plus budget and spending-limit management.",
      ja: 'ModelGo はワンストップの AI モデル統合プラットフォームです。1 つの API キーで Claude、GPT、Gemini、DeepSeek などの人気モデルに加え、画像・音声・動画モデルも利用できます。OpenAI と Anthropic のプロトコルに対応し、Claude Code、Codex、Cursor などのツールにシームレスに接続できます。サービス可用性は 99.99% で、24 時間年中無休のテクニカルサポートを提供します。料金は呼び出しごとに確認でき、可視化ダッシュボードや予算・利用上限の管理にも対応しています。',
    },
    perk: {
      zh: '首充最高赠 25 美元，享 5 折 DeepSeek V4.1 Flash 1214',
      en: 'Up to $25 bonus on your first top-up, plus 50% off DeepSeek V4.1 Flash 1214',
      ja: '初回チャージで最大 25 ドルのボーナス、DeepSeek V4.1 Flash 1214 が 50% オフ',
    },
  },
  {
    id: 'wahoai',
    name: 'WahoAI',
    icon: wahoaiIcon,
    url: {
      zh: 'https://www.wahoai.com/s/2',
      en: 'https://www.wahoai.com/s/2/en',
      ja: 'https://www.wahoai.com/s/2/en',
    },
    tier: 'standard',
    category: 'aggregator',
    tagline: {
      zh: '换渠道，不换 API Key',
      en: 'Switch providers. Keep your API key.',
      ja: 'チャネルを替えても、API キーはそのまま',
    },
    description: {
      zh: '在 WahoAI 模型市场，你可以对比同一模型在不同渠道的价格、成功率和首字延迟，再把 Claude Code、Codex 或 Gemini CLI 的配置一键导入 CC Switch。通过专属链接注册，个人账户首充 9 折，充值页自动填码，活动截至 2027 年 1 月 27 日 17:29（北京时间）。',
      en: 'On the WahoAI model marketplace, you can compare prices, success rates, and time to first token across providers for the same model, then import your Claude Code, Codex, or Gemini CLI configuration into CC Switch in one click. Sign up through the CC Switch link for 10% off your first top-up to your personal balance, applied automatically at checkout. Offer ends January 27, 2027 at 17:29 (UTC+8).',
      ja: 'WahoAI のモデルマーケットでは、同じモデルの価格、成功率、最初のトークンまでの時間をチャネルごとに比較でき、Claude Code、Codex、Gemini CLI の設定をワンクリックで CC Switch にインポートできます。専用リンクから登録すると、個人アカウントの初回チャージが 10% オフになり、コードはチャージ画面で自動入力されます。2027 年 1 月 27 日 17:29（UTC+8）まで。',
    },
    perk: {
      zh: '个人账户首充 9 折，2027 年 1 月 27 日截止',
      en: '10% off first personal top-up until Jan 27',
      ja: '個人の初回チャージ 10% オフ、2027/1/27 まで',
    },
  },
  {
    id: 'openmodel',
    name: 'OpenModel',
    icon: openmodelIcon,
    url: 'https://www.openmodel.ai?ref=cc-switch',
    tier: 'standard',
    category: 'aggregator',
    iconBg: 'light',
    tagline: {
      zh: 'Codex 与 Claude Code 专属折扣',
      en: 'Client-specific discounts for Codex and Claude Code',
      ja: 'Codex / Claude Code 向け専用割引',
    },
    description: {
      zh: 'OpenModel 为 Codex 和 Claude Code 提供客户端专属折扣，所支持的模型通过 Codex 调用最高优惠 90%、通过 Claude Code 调用最高优惠 60%，帮助开发者在不改变工作方式的前提下降低 API 成本。填入 OpenModel API Key 后，系统会自动识别客户端并应用折扣路由，也可为每个 API Key 单独设置回退策略。',
      en: 'OpenModel offers client-specific discounts of up to 90% for Codex and 60% for Claude Code across supported models, helping developers reduce API costs without changing how they work. Connect an OpenModel API key and supported clients are detected automatically with discounted routes applied, plus per-key fallback controls.',
      ja: 'OpenModel は Codex と Claude Code 向けにクライアント専用割引を提供し、対応モデルを Codex 経由で使うと最大 90% オフ、Claude Code 経由で使うと最大 60% オフになります。OpenModel API Key を設定するだけで対応クライアントを自動判別して割引ルートを適用し、API Key ごとのフォールバック策略も設定できます。',
    },
    perk: {
      zh: '优惠码 cc-switch，首次充值 9 折',
      en: '10% off first top-up with code cc-switch',
      ja: 'コード cc-switch で初回チャージ 10% オフ',
    },
    couponCode: 'cc-switch',
  },
  {
    id: 'buytoken',
    name: 'BuyToken',
    icon: buytokenIcon,
    url: 'https://buytoken.work/sign-up?aff=cc-switch',
    tier: 'standard',
    category: 'relay',
    iconTile: true,
    tagline: {
      zh: '支持企业级并发与极速开票的稳定中转',
      en: 'Stable relay with enterprise concurrency and fast invoicing',
      ja: '企業級の同時実行と迅速な請求書発行に対応した安定リレー',
    },
    description: {
      zh: 'BuyToken 提供 Claude Code、Codex、DeepSeek 等各类中转服务，支持企业级并发、可极速开票，做的就是稳定长久站。',
      en: 'BuyToken offers relay services for Claude Code, Codex, DeepSeek, and more, with enterprise-grade concurrency and fast invoicing, built to be a stable, long-running service.',
      ja: 'BuyToken は Claude Code、Codex、DeepSeek などの各種中継サービスを提供し、エンタープライズ級の同時実行と迅速な請求書発行に対応、安定して長く続くサービスを目指しています。',
    },
    perk: {
      zh: '专属链接注册送 3 元体验额度，首充 9 折',
      en: '¥3 trial credit via the exclusive link, 10% off your first top-up',
      ja: '専用リンクから登録で 3 元分のお試しクレジット、初回チャージ 10% オフ',
    },
  },
  {
    id: 'fluxa',
    name: 'FluxA TokenPlan',
    icon: fluxaIcon,
    url: 'https://agentmarket.fluxapay.xyz/marketplace/tokenplans',
    tier: 'standard',
    category: 'subscription',
    iconBg: 'light',
    tagline: {
      zh: 'FluxA × 百度智能云 AgenticPlan',
      en: 'FluxA × Baidu AI Cloud AgenticPlan',
      ja: 'FluxA × Baidu AI Cloud AgenticPlan',
    },
    description: {
      zh: 'FluxA 与百度智能云联合推出 AgenticPlan，内含低至 6 折的百度千帆 TokenPlan，可使用 DeepSeek V4、GLM 5.2、Kimi 等旗舰模型，并获赠 FluxA AgentMarket API 额度，解锁搜索、数据抓取、社交媒体、金融、加密、生图、视频等 13000+ 付费 API。在用户授权下，AI Agent 还可通过官方 Visa 卡自主采购资源、管理 API Key、监控用量并规划续费。',
      en: 'FluxA and Baidu AI Cloud jointly offer AgenticPlan, including Baidu Qianfan TokenPlan at up to 40% off with access to DeepSeek V4, GLM 5.2, Kimi and other flagship models. Bonus FluxA AgentMarket credits unlock 13,000+ paid APIs for search, scraping, social media, finance, crypto, images and video. With user authorization, AI agents can also use the official Visa card to procure resources, manage API keys, monitor usage and plan renewals.',
      ja: 'FluxA と百度智能雲（Baidu AI Cloud）が共同提供する AgenticPlan は、百度千帆 TokenPlan を最大 40% オフで利用でき、DeepSeek V4、GLM 5.2、Kimi などの主力モデルに対応します。特典の FluxA AgentMarket クレジットで、検索・データ取得・SNS・金融・暗号資産・画像生成・動画など 13,000 以上の有料 API も利用できます。ユーザーの承認のもと、AI エージェントは公式 Visa カードでリソースを調達し、API キー管理、使用量監視、更新計画も行えます。',
    },
    perk: {
      zh: '千帆 TokenPlan 低至 6 折，赠 AgentMarket API 额度',
      en: 'Up to 40% off Qianfan TokenPlan + bonus AgentMarket API credits',
      ja: '千帆 TokenPlan 最大 40% オフ＋AgentMarket API クレジット',
    },
  },
  {
    id: '88api',
    name: '88API',
    icon: api88Icon,
    url: 'https://88api.net/sign-up?aff=HSGY',
    tier: 'standard',
    category: 'aggregator',
    iconBg: 'dark',
    tagline: {
      zh: '一站式多模型 API 聚合平台',
      en: 'One-stop multi-model API platform',
      ja: 'ワンストップのマルチモデル API',
    },
    description: {
      zh: '88API 是由香港企业运营的一站式多模型 API 平台，面向开发者、创作者与 AI 应用用户，通过统一接口接入文本、图片、语音和视频模型，覆盖 AI 编程、智能翻译、内容创作、配音、图像生成、视频生成等常见工作流。支持在 CC Switch 中直接添加和切换 Provider，并提供国际主流付款方式、发票与企业级稳定服务。',
      en: '88API is a one-stop multi-model API platform operated by a Hong Kong company for developers, creators, and AI application users. A unified interface gives access to text, image, speech, and video models for workflows such as AI coding, smart translation, content creation, voice-over, image generation, and video generation. It can be added and switched directly in CC Switch, with major international payment methods, invoicing, and enterprise-grade stability.',
      ja: '88API は香港企業が運営するワンストップのマルチモデル API プラットフォームです。開発者、クリエイター、AI アプリユーザー向けに、統一インターフェースからテキスト・画像・音声・動画モデルを利用でき、AI コーディング、スマート翻訳、コンテンツ制作、ナレーション、画像生成、動画生成などをカバーします。CC Switch でそのまま Provider として追加・切り替えでき、主要な国際決済、請求書発行、エンタープライズ級の安定性に対応します。',
    },
    perk: {
      zh: '专属链接注册可获取赠送额度',
      en: 'Bonus credits via exclusive signup link',
      ja: '専用リンク登録で特典クレジット',
    },
  },
  {
    id: 'apikey-fun',
    name: 'APIKEY.FUN',
    icon: apikeyFunIcon,
    url: 'https://apikey.fan/register?aff=CCSwitch',
    tier: 'standard',
    category: 'relay',
    iconBg: 'light',
    tagline: {
      zh: '企业级稳定性，低至 0.7 折',
      en: 'Enterprise-grade stability, as low as 7%',
      ja: 'エンタープライズ級の安定性、公式価格の 7% から',
    },
    description: {
      zh: 'APIKEY.FUN 是一家专业的企业级 AI 中转站，为企业和个人开发者提供稳定、高效、低成本的 AI 模型 API 接入服务。平台支持 Claude、OpenAI、Gemini 等主流热门模型，价格低至官方原价的 7%。',
      en: 'APIKEY.FUN is a professional enterprise-grade AI relay platform for stable, efficient, and low-cost model API access. It supports popular models such as Claude, OpenAI, and Gemini, with prices as low as 7% of official rates.',
      ja: 'APIKEY.FUN は、企業および個人開発者向けに安定・高効率・低コストな AI モデル API 接続を提供するエンタープライズ級 AI リレープラットフォームです。Claude、OpenAI、Gemini などの主要モデルに対応し、公式価格の 7% から利用できます。',
    },
    perk: {
      zh: '专属链接注册，充值永久最高 95 折',
      en: 'Exclusive link: up to permanent 5% off top-ups',
      ja: '専用リンク登録でチャージ永久最大 5% オフ',
    },
  },
  {
    id: '9527code',
    name: '9527CODE',
    icon: code9527Icon,
    url: 'https://9527code.fun/register?channel=ccs',
    tier: 'standard',
    category: 'aggregator',
    iconFollowsTheme: true,
    tagline: {
      zh: '企业级满血中转，服务稳定性 99.9%',
      en: 'Enterprise-grade relay with 99.9% service stability',
      ja: 'エンタープライズ級リレー、サービス安定性 99.9%',
    },
    description: {
      zh: '专注稳定性与服务质量的企业级满血 AI 中转平台，为 Claude Code、Codex 等主流模型提供高速、稳定的中转服务。持续运营一年，服务稳定性达 99.9%，提供 7×24 小时人工技术支持。',
      en: 'An enterprise-grade, full-capability AI relay focused on stability and service quality, providing fast, stable relay for Claude Code, Codex, and other mainstream models. One year of continuous operation, 99.9% service stability, and 7×24 human technical support.',
      ja: '安定性とサービス品質にこだわったエンタープライズ級のフルスペック AI リレー。Claude Code や Codex などの主要モデルに高速で安定したリレーを提供します。1 年間の継続運営、サービス安定性 99.9%、7×24 時間の有人技術サポート。',
    },
    perk: {
      zh: '联系客服领取试用额度，邀请返现无上限',
      en: 'Contact support for trial credit and unlimited referral cashback',
      ja: 'サポート連絡で体験クレジット、紹介還元は上限なし',
    },
  },
  {
    id: 'apinebula',
    name: 'APINEBULA',
    icon: apinebulaIcon,
    url: 'https://apinebula.cc/VjM74M',
    tier: 'standard',
    category: 'aggregator',
    iconBg: 'light',
    tagline: {
      zh: '银河录像局旗下 AI 聚合平台',
      en: 'AI aggregator by Galaxy Video Bureau',
      ja: '銀河録像局傘下の AI 統合基盤',
    },
    description: {
      zh: 'APINEBULA 是银河录像局旗下的企业级 AI 聚合平台，面向开发者、团队与企业用户提供稳定、高性价比的大模型 API 接入服务。平台聚合 Claude、GPT、Gemini 等主流满血模型，支持企业级高并发、正式合同、对公打款与开票服务。',
      en: 'APINEBULA is an enterprise-grade AI aggregation platform under Galaxy Video Bureau, providing stable, cost-effective LLM API access for developers, teams, and enterprises. It aggregates full-powered Claude, GPT, Gemini, and other leading models, with enterprise concurrency, contracts, corporate payment, and invoicing.',
      ja: 'APINEBULA は銀河録像局傘下のエンタープライズ向け AI 統合プラットフォームです。開発者、チーム、企業ユーザーに安定性とコストパフォーマンスに優れた LLM API 接続を提供し、Claude、GPT、Gemini など主要モデルを集約。高並列処理、正式契約、法人口座振込、請求書発行にも対応します。',
    },
    perk: {
      zh: '充值时填写优惠码享 9 折',
      en: '10% off with promo code',
      ja: 'プロモコード入力で 10% オフ',
    },
    couponCode: 'ccswitch',
  },
  {
    id: 'soleapi',
    name: 'SoleAPI',
    icon: soleapiIcon,
    url: 'https://soleapi.com/r/ccswitch',
    tier: 'standard',
    category: 'aggregator',
    iconFollowsTheme: true,
    tagline: {
      zh: '可用性 99.99% 的 AI 模型网关',
      en: 'AI model gateway with 99.99% availability',
      ja: '可用性 99.99% の AI モデルゲートウェイ',
    },
    description: {
      zh: 'SoleAPI 是一个面向开发者与企业的 AI 模型网关，一个 API Key 直达 Claude、GPT、Gemini 等 30+ 主流模型。原生兼容 OpenAI 与 Anthropic 协议，只需替换 Base URL 即可无缝接入 Claude Code、Codex、Cursor 等编码工具与现有 SDK。平台基于延迟与健康度实时智能选路，上游异常毫秒级自动切换备用渠道，服务可用性 99.99%，并提供 7×24 小时技术支持；所有调用一张账单，逐请求的 Token 与费用透明可查。',
      en: 'SoleAPI is an AI model gateway for developers and enterprises: one API key gives you access to 30+ leading models including Claude, GPT, and Gemini. It is natively compatible with the OpenAI and Anthropic protocols, so Claude Code, Codex, Cursor, and existing SDKs work by simply changing the Base URL. Requests are routed in real time by latency and upstream health, with millisecond-level automatic failover, 99.99% availability, 24/7 technical support, and transparent per-request token and cost breakdowns.',
      ja: 'SoleAPI は開発者と企業向けの AI モデルゲートウェイです。1 つの API キーで Claude・GPT・Gemini など 30 以上の主要モデルを利用できます。OpenAI / Anthropic プロトコルにネイティブ対応し、Base URL を差し替えるだけで Claude Code、Codex、Cursor や既存 SDK を接続できます。レイテンシと稼働状況に基づくリアルタイムのスマートルーティング、ミリ秒単位の自動切替、可用性 99.99%、24 時間 365 日の技術サポート、リクエストごとの透明な Token・料金明細を提供します。',
    },
    perk: {
      zh: '专属链接注册即送体验额度，邀请好友充值持续返现',
      en: 'Free trial credits on signup, plus ongoing referral cashback',
      ja: '専用リンク登録で無料体験クレジット、友人紹介で継続キャッシュバック',
    },
  },
  {
    id: 'qiniu',
    name: { zh: '七牛云', en: 'Qiniu', ja: 'Qiniu' },
    icon: qiniuIcon,
    url: 'https://s.qiniu.com/nMvAvy',
    tier: 'standard',
    category: 'aggregator',
    iconBg: 'light',
    tagline: {
      zh: '企业级大模型 MaaS 平台',
      en: 'Enterprise LLM MaaS platform',
      ja: 'エンタープライズ LLM MaaS プラットフォーム',
    },
    description: {
      zh: '企业级大模型MaaS平台。七牛云(02567.HK)旗下企业级 MaaS 平台，一站式调用全球 150+ 主流模型，兼容全球主流模型厂商协议，覆盖文本、图像、音频、视频、文件处理等全模态处理能力，服务超过169万企业及开发者用户。',
      en: 'Enterprise LLM MaaS platform by Qiniu Cloud (02567.HK). It offers one-stop access to 150+ mainstream global models, supports major model-provider protocols worldwide, covers full-modal capabilities across text, image, audio, video, and file processing, and serves over 1.69 million enterprise and developer users.',
      ja: '七牛云（02567.HK）傘下のエンタープライズ向け大規模モデル MaaS プラットフォームです。世界の主要 150+ モデルをワンストップで呼び出せ、主要モデルベンダーのプロトコルに対応し、テキスト、画像、音声、動画、ファイル処理などのフルモーダル能力を提供します。169 万以上の企業・開発者ユーザーに利用されています。',
    },
    perk: {
      zh: '企业用户免费领 1200万 Token',
      en: 'Enterprise users can claim 12M free tokens',
      ja: '企業ユーザーは 1,200 万 Token を無料取得可能',
    },
  },
  {
    id: 'haoai',
    name: 'hao.ai',
    icon: haoaiIcon,
    url: 'https://hao.ai/invite/DTBZS3OR',
    tier: 'standard',
    category: 'aggregator',
    iconTile: true,
    tagline: {
      zh: '高速稳定的大模型统一 API 网关',
      en: 'Fast, stable unified LLM API gateway',
      ja: '高速で安定した LLM 統合 API ゲートウェイ',
    },
    description: {
      zh: 'hao.ai 是面向开发者与团队的高速、稳定大模型统一 API 网关。通过一个 API Key 和统一接口，即可接入 GPT、Claude、xAI Grok 等主流模型，兼容 OpenAI、Anthropic 等常用协议与 SDK。平台提供模型路由、故障回退、团队管理及完整调用日志，模型价格低至官方参考价的 1.5 折，帮助用户更简单、更稳定、更低成本地构建 AI 应用。',
      en: 'hao.ai is a fast, stable unified LLM API gateway for developers and teams. One API key and a unified interface reach GPT, Claude, xAI Grok, and other leading models, compatible with common protocols and SDKs such as OpenAI and Anthropic. The platform offers model routing, failover, team management, and complete request logs, with prices as low as 15% of official reference rates, making AI apps simpler, more stable, and cheaper to build.',
      ja: 'hao.ai は開発者とチーム向けの高速で安定した LLM 統合 API ゲートウェイです。1 つの API キーと統一インターフェースで GPT、Claude、xAI Grok などの主要モデルにアクセスでき、OpenAI や Anthropic などの一般的なプロトコルと SDK に対応しています。モデルルーティング、フェイルオーバー、チーム管理、完全な呼び出しログを備え、価格は公式参考価格の最大 85% オフ。AI アプリをよりシンプルに、安定して、低コストで構築できます。',
    },
    perk: {
      zh: '专属链接注册，首单享 5% 赠送额度',
      en: '5% bonus credit on your first order via the exclusive link',
      ja: '専用リンクから登録で初回注文に 5% のボーナスクレジット',
    },
  },
  {
    id: 'stringai',
    name: { zh: '弦界StringAI', en: 'StringAI', ja: 'StringAI' },
    icon: stringaiIcon,
    url: 'https://www.string.ink/register?ref=661AE533A60AF110',
    tier: 'standard',
    category: 'aggregator',
    iconTile: true,
    tagline: {
      zh: '高性价比、高效稳定的模型 API 平台',
      en: 'Cost-effective, fast, and stable model API platform',
      ja: '高コスパで高速・安定したモデル API プラットフォーム',
    },
    description: {
      zh: '弦界 StringAI 是一个高性价比、高效稳定的模型 API 平台，一站式接入 AI 编程（Coding）、图像生成（Image）、语音合成（TTS）和视频生成（Video）四大能力。汇聚全球多款知名模型，提供自部署、云服务商及官方 API 等多种资源选择，满足高校、企业、个人开发者和创业团队的接入需求，并由专业团队提供接入指导与技术支持。',
      en: 'StringAI is a cost-effective, fast, and stable model API platform with one-stop access to four capabilities: AI coding, image generation, text-to-speech (TTS), and video generation. It brings together many well-known models from around the world, with a choice of self-hosted, cloud-provider, and official API resources for universities, enterprises, individual developers, and startup teams, and a professional team provides onboarding guidance and technical support.',
      ja: 'StringAI（弦界）はコストパフォーマンスに優れ、高速で安定したモデル API プラットフォームで、AI コーディング、画像生成、音声合成（TTS）、動画生成の 4 つの機能にワンストップでアクセスできます。世界の主要なモデルを幅広く集約し、セルフホスト、クラウドプロバイダー、公式 API など複数のリソースから選べるため、大学、企業、個人開発者、スタートアップのニーズに応えます。専門チームが導入支援と技術サポートを提供します。',
    },
    perk: {
      zh: '首充 25 元送 25 元额外奖励额度',
      en: 'First top-up of $3.74 gets $3.74 extra in bonus credit',
      ja: '初回チャージ $3.74 に $3.74 のボーナス額度',
    },
  },
  {
    id: 'fenno',
    name: 'Fenno.ai',
    icon: fennoIcon,
    url: 'https://api.fenno.ai/register?redirect=/purchase?tab=subscription%26group=16&aff=P9MR3D3PLCNL',
    tier: 'standard',
    category: 'relay',
    iconBg: 'light',
    tagline: {
      zh: '专注 Codex 的稳定 API 中转',
      en: 'Stable Codex-focused API relay',
      ja: 'Codex に特化した安定 API リレー',
    },
    description: {
      zh: 'Fenno.ai 是一家稳定、高效的 API 中转服务商，目前主要提供 Codex 中转服务，兼容 OpenAI 及 Anthropic 协议，可接入 Codex、Claude Code、OpenCode 等主流编程工具，并支持企业级高并发、对公结算与开票。',
      en: 'Fenno.ai is a stable, efficient API relay currently focused on Codex routing. It supports OpenAI and Anthropic-compatible protocols for Codex, Claude Code, OpenCode, and other coding tools, with enterprise-grade throughput, B2B settlement, and invoicing.',
      ja: 'Fenno.ai は安定・高効率な API リレーで、現在は Codex の中継を中心に提供しています。OpenAI / Anthropic 互換プロトコルに対応し、Codex、Claude Code、OpenCode などから利用でき、法人決済と請求書発行にも対応します。',
    },
    perk: {
      zh: '$1.99 享 $50 Trial Plan（7 天有效），邀请最高 20% 奖励',
      en: '$1.99 Trial Plan with $50 credit for 7 days, up to 20% referral rewards',
      ja: '$1.99 で $50 相当の Trial Plan（7 日間有効）、紹介特典は最大 20%',
    },
  },
  {
    id: 'a6api',
    name: 'A6API',
    icon: a6apiIcon,
    url: 'https://a6api.vip/register?aff=AqNr',
    tier: 'standard',
    category: 'aggregator',
    iconBg: 'light',
    tagline: {
      zh: '多商家竞价的 AI 模型 API 聚合平台',
      en: 'Multi-vendor AI model API aggregation',
      ja: '複数ベンダー対応の AI モデル API 集約基盤',
    },
    description: {
      zh: 'A6API 是一站式 AI 模型 API 聚合平台，覆盖 Claude、GPT、Gemini、Codex 等主流模型。平台支持多商家供货和竞争报价，通过智能路由自动选择更稳定、更低价的线路，并在失败时自动切换。',
      en: 'A6API is a one-stop API aggregation platform for Claude, GPT, Gemini, Codex, and other mainstream models. Multiple vendors compete on price, while smart routing selects a stable, lower-cost route and automatically fails over when needed.',
      ja: 'A6API は Claude、GPT、Gemini、Codex などの主要モデルに対応するワンストップ API 集約プラットフォームです。複数ベンダーの競争価格とスマートルーティングにより、安定した低価格ルートを自動選択し、障害時には自動で切り替えます。',
    },
    perk: {
      zh: '新用户注册即送免费体验额度',
      en: 'Free trial credits for new users',
      ja: '新規登録で無料トライアルクレジット',
    },
  },
  {
    id: 'new-api',
    name: 'new-api',
    icon: newapiIcon,
    url: 'https://www.newapi.ai/',
    tier: 'standard',
    category: 'aggregator',
    tagline: {
      zh: '开源 AI 基础设施项目',
      en: 'Open-source AI infrastructure',
      ja: 'オープンソース AI インフラ',
    },
    description: {
      zh: 'new-api 是由 QuantumNous（锟腾科技）推出的开源 AI 基础设施项目，也是活跃度与使用规模领先的大模型统一接入与分发项目之一，专注于帮助开发者、团队和企业以更低成本构建可管理、可扩展的 AI 服务平台。',
      en: 'new-api is an open-source AI infrastructure project from QuantumNous and one of the leading unified LLM access and distribution projects by activity and adoption. It helps developers, teams, and enterprises build manageable, scalable AI service platforms at lower cost.',
      ja: 'new-api は QuantumNous（锟腾科技）が開発したオープンソースの AI インフラプロジェクトです。活発さと利用規模の面でリードする LLM 統合アクセス・配信プロジェクトの一つで、開発者・チーム・企業が低コストで管理・拡張可能な AI サービス基盤を構築できるよう支援します。',
    },
    perk: {
      zh: '以更低成本构建可管理、可扩展的 AI 服务平台',
      en: 'Build manageable, scalable AI service platforms at lower cost',
      ja: 'より低コストで管理・拡張可能な AI サービス基盤を構築',
    },
  },
  {
    id: 'subrouter',
    name: 'SubRouter',
    icon: subrouterIcon,
    url: 'https://subrouter.ai/register?aff=l3ri',
    tier: 'standard',
    category: 'aggregator',
    iconTile: true,
    tagline: {
      zh: 'AI 服务公开市场与智能路由平台',
      en: 'AI service marketplace and smart routing',
      ja: 'AI サービス市場とスマートルーティング',
    },
    description: {
      zh: 'SubRouter 是面向 AI 服务经营者的公开市场与智能路由平台。商家可快速开通独立经营站，发布套餐、管理用户与模型价格；用户可在市场发现服务，并通过统一 API 获得稳定高效的模型调用。',
      en: 'SubRouter is a marketplace and smart routing platform for AI service operators. Merchants can launch operating sites, publish packages, and manage users, models, and pricing, while users discover services and access reliable AI models through one unified API.',
      ja: 'SubRouter は、AI サービス事業者向けのマーケットプレイス兼スマートルーティングプラットフォームです。事業者は独立した運営サイトを立ち上げ、プランを公開し、ユーザー・モデル・価格を管理でき、ユーザーは統一 API を通じて安定かつ高効率なモデル呼び出しを利用できます。',
    },
    perk: {
      zh: '一个 Key 接入多个模型与供应商',
      en: 'One key for multiple models and providers',
      ja: '1つのキーで複数のモデルとプロバイダーに接続',
    },
  },
  {
    id: 'sudocode',
    name: 'SudoCode.chat',
    icon: sudocodeIcon,
    url: 'https://links.sudocode.chat/cc-switch-web',
    tier: 'standard',
    category: 'relay',
    tagline: {
      zh: 'Claude Code 和 Codex，共用一个 API 入口',
      en: 'One shared API endpoint for Claude Code and Codex',
      ja: 'Claude Code と Codex で共通の API エンドポイント',
    },
    description: {
      zh: 'SudoCode 让 Claude Code 与 Codex 共用一个 API 入口，一个 Key 即可同时接入两款工具。控制台按模型列出每次请求的 Token 用量与费用，每一笔花销都清清楚楚。',
      en: 'SudoCode gives Claude Code and Codex one shared API endpoint, so a single key works with both tools. Its console breaks down the token usage and cost of every request by model, so you always know where your spend goes.',
      ja: 'SudoCode は Claude Code と Codex で共通の API エンドポイントを提供し、1 つのキーで両方のツールを利用できます。コンソールではリクエストごとのトークン使用量と料金をモデル別に確認でき、支出がひと目でわかります。',
    },
    perk: {
      zh: '注册后加入 QQ 群 1030742788，领取价值 ¥10 的日卡',
      en: 'Sign up, then join QQ group 1030742788 to claim a day pass worth CNY ¥10',
      ja: '登録後 QQ グループ 1030742788 に参加すると、CNY ¥10 相当の1日パスを進呈',
    },
  },
  {
    id: 'sudocode-us',
    name: 'SudoCode.us',
    icon: sudocodeUsIcon,
    url: 'https://sudocode.us',
    tier: 'standard',
    category: 'relay',
    iconBg: 'dark',
    tagline: {
      zh: '面向 AI 编程工具的 API 中转服务',
      en: 'API relay for AI coding tools',
      ja: 'AI コーディングツール向け API 中継',
    },
    description: {
      zh: 'SudoCode.us 提供 Claude Code、Claude Desktop、Codex、Gemini CLI、Grok Build、OpenCode、OpenClaw、Hermes 和 Pi 的 API 接入，支持通过 CC Switch 的对应预设配置，并提供 sudocode.run 备用接入地址。',
      en: 'SudoCode.us provides API access for Claude Code, Claude Desktop, Codex, Gemini CLI, Grok Build, OpenCode, OpenClaw, Hermes, and Pi through their CC Switch presets, with sudocode.run available as an alternative endpoint.',
      ja: 'SudoCode.us は Claude Code、Claude Desktop、Codex、Gemini CLI、Grok Build、OpenCode、OpenClaw、Hermes、Pi 向けの API 接続を提供します。CC Switch の対応プリセットから設定でき、代替接続先として sudocode.run も利用できます。',
    },
  },
  {
    id: 'xycai',
    name: 'XycAi',
    icon: xycaiIcon,
    url: 'https://xycai.us/register?aff=Uhu9',
    tier: 'standard',
    category: 'aggregator',
    tagline: {
      zh: '企业级超级 Token 工厂',
      en: 'Enterprise-grade super token factory',
      ja: 'エンタープライズグレードのスーパートークンファクトリー',
    },
    description: {
      zh: 'XycAi 是企业级超级 Token 工厂，由海滴智能云（中澳合资集团旗下全资）旗下广州星道智能推出。提供 200+ 全球模型一键接入，覆盖文本、推理、图像、音频与视频；全时自建母号，支持专票、GST 税费等相关票据；全网首创 SLA 自动赔付与异常缓存 100% 退还，公开全站缓存命中率，并提供 7×24 小时探针、团队共享余额、智能分区分组和 CN2 回源 API 灾备线路。官方域名 xyc.ai，现用地址 xycai.us。',
      en: 'XycAi is an enterprise-grade super token factory from Guangzhou Xingdao Intelligence under Haidi Intelligent Cloud, part of a Sino-Australian joint venture group. It provides one-click access to 200+ global models across text, reasoning, image, audio, and video; continuously self-managed master accounts; special VAT invoices, GST receipts, and other billing documents; industry-first automatic SLA compensation and 100% refunds for abnormal cache charges; public sitewide cache-hit metrics; 24/7 probes; shared team balances; smart region and group management; and CN2 origin API disaster recovery. Official domain: xyc.ai. Current site: xycai.us.',
      ja: 'XycAi は、海滴智能云（中豪合弁グループ傘下）配下の広州星道智能が提供するエンタープライズグレードのスーパートークンファクトリーです。テキスト、推論、画像、音声、動画を含む 200+ のグローバルモデルへワンクリックで接続でき、常時自社管理のマスターアカウント、専用増値税発票や GST 税務書類などに対応します。業界初の SLA 自動補償と異常キャッシュ料金の 100% 返金、サイト全体のキャッシュヒット率公開、24 時間年中無休のプローブ、チーム残高共有、スマートなリージョン・グループ管理、CN2 オリジン API の災害対策回線を提供します。公式ドメインは xyc.ai、現在のサイトは xycai.us です。',
    },
    perk: {
      zh: 'SLA 自动赔付，异常缓存费用 100% 退还',
      en: 'Automatic SLA compensation and 100% abnormal cache refunds',
      ja: 'SLA 自動補償、異常キャッシュ料金を 100% 返金',
    },
  },
  {
    id: 'modelflare',
    name: 'Modelflare',
    icon: modelflareIcon,
    url: 'https://modelflare.dev/sign-up?utm_source=github&utm_campaign=ccswitch',
    tier: 'standard',
    category: 'aggregator',
    iconBg: 'dark',
    tagline: {
      zh: '满血稳定不掺水，低成本享受全球 SOTA 模型',
      en: 'Full-strength, stable, never watered down: SOTA models at low cost',
      ja: 'フル性能・安定・水増しなし。世界の SOTA モデルを低コストで',
    },
    description: {
      zh: 'Modelflare：满血稳定不掺水，低成本享受全球 SOTA 模型。站点由美国 LLC 主体 Havenbyte LLC 运营，支持 GPT、Claude、Gemini、Grok 等主流模型和常用兼容协议，还支持 40 多种图片和视频模型，支持大陆正规商务合作。缓存补偿是一大亮点：部分 OpenAI 价格优先、稳定和高级分组提供每日 65%、75%、85% 的缓存命中率保障，符合条件的请求没达到目标的，平台补偿差额，结算后可在用量看板查看。',
      en: "Modelflare: full-strength, stable, never watered down, with the world's SOTA models at low cost. The site is operated by Havenbyte LLC, a US limited liability company, and supports GPT, Claude, Gemini, Grok, and other leading models over common compatible protocols, plus 40+ image and video models. Formal business partnerships in mainland China are supported. Cache compensation is a highlight: some of the OpenAI price-first, stable, and premium groups guarantee a daily cache hit rate of 65%, 75%, and 85% respectively; when eligible requests fall short, the platform compensates the difference, visible on the usage dashboard after settlement.",
      ja: 'Modelflare は、性能をフルに発揮し、安定していて水増しなし。世界の SOTA モデルを低コストで利用できます。米国の LLC である Havenbyte LLC が運営し、GPT、Claude、Gemini、Grok などの主要モデルと一般的な互換プロトコルに対応するほか、40 種類以上の画像・動画モデルにも対応。中国本土での正式なビジネス提携にも対応しています。キャッシュ補償が大きな特長で、OpenAI の一部の価格優先・安定・プレミアムグループでは 1 日あたりのキャッシュヒット率をそれぞれ 65%、75%、85% で保証し、条件を満たすリクエストが目標に届かなかった場合は差額が補償されます（精算後に使用量ダッシュボードで確認可能）。',
    },
    perk: {
      zh: '优惠码首充 9 折；单笔充值 US$20 / US$50 解锁 GPT 0.015 倍、Claude 0.03 倍特惠分组',
      en: '10% off your first top-up with the code; top up US$20 / US$50 for the 0.015× GPT / 0.03× Claude groups',
      ja: 'コードで初回チャージ 10% オフ。1 回 US$20 / US$50 チャージで GPT 0.015 倍 / Claude 0.03 倍の特価グループ',
    },
    couponCode: 'CCSWITCH',
  },
  {
    id: 'alltokens',
    name: 'AllTokens',
    icon: alltokensIcon,
    url: 'https://alltokens.cc/register',
    tier: 'standard',
    category: 'aggregator',
    iconBg: 'dark',
    tagline: {
      zh: '稳定为基，真实为本',
      en: 'Built on stability and honesty',
      ja: '安定を基に、誠実を本に',
    },
    description: {
      zh: 'AllTokens 的愿景是让每一次 AI 调用都稳定、真实、值得托付，做一家服务可靠、计费透明、让人放心的 AI Token 中转站。一个平台接入 GPT、Claude、Gemini、Grok、DeepSeek、GLM、Kimi 等主流模型，兼容 OpenAI、Anthropic 与 Gemini 接口；多上游智能调度、自动切换，按量计费、支持配额上限，团队用量一目了然。',
      en: 'AllTokens aims to make every AI call stable, genuine, and trustworthy: an AI token relay with reliable service and transparent billing you can depend on. One platform reaches GPT, Claude, Gemini, Grok, DeepSeek, GLM, Kimi, and other leading models over OpenAI-, Anthropic-, and Gemini-compatible APIs, with smart scheduling and automatic failover across upstreams, pay-as-you-go pricing, spending caps, and clear team usage.',
      ja: 'AllTokens は、すべての AI 呼び出しを安定的で正直、安心して任せられるものにし、信頼できるサービスと透明な課金で安心して使える AI トークン中継サービスを目指しています。GPT、Claude、Gemini、Grok、DeepSeek、GLM、Kimi などの主要モデルを 1 つのプラットフォームで利用でき、OpenAI・Anthropic・Gemini 互換の API に対応します。複数の上流をスマートに振り分けて自動で切り替え、従量課金と利用上限の設定、チームの使用量の可視化に対応しています。',
    },
    perk: {
      zh: '注册送 1 美元体验金',
      en: '$1 free trial credit on sign-up',
      ja: '登録で 1 ドル分のお試しクレジット',
    },
  },
  {
    id: 'alltokens-si',
    name: 'AllTokens SI',
    icon: alltokensSiIcon,
    url: 'https://alltokens.si/enterprise-register',
    tier: 'standard',
    category: 'aggregator',
    tagline: {
      zh: '稳定为基，真实为本——企业 AI Token 中转服务',
      en: 'Built on stability and honesty: an enterprise AI token relay',
      ja: '安定を基に、誠実を本に――企業向け AI トークン中継サービス',
    },
    description: {
      zh: '专为企业打造的 AI 团队协作平台：成员、密钥、用量与余额统一纳入企业控制台，以清晰的权限与额度配置，让团队协作有据可查、安心可控。一个 API Key 即可调用 GPT、Claude、Gemini、Grok 等主流模型，兼容 OpenAI 与 Anthropic 接口。',
      en: 'An AI collaboration platform built for companies: members, keys, usage, and balance all live in one company console, and clear permissions and spending limits keep team usage traceable and under control. One API key reaches GPT, Claude, Gemini, Grok, and other leading models over OpenAI- and Anthropic-compatible APIs.',
      ja: '企業向けに設計された AI チーム協業プラットフォームです。メンバー、キー、使用量、残高を企業コンソールで一元管理し、明確な権限と利用上限の設定により、チームの利用を追跡可能で安心して管理できます。1 つの API キーで GPT、Claude、Gemini、Grok などの主要モデルを利用でき、OpenAI 互換と Anthropic 互換の API に対応します。',
    },
  },
  {
    id: 'apione',
    name: 'APIONE',
    icon: apioneIcon,
    url: 'https://apione.ai/zh?source=ccswitch',
    tier: 'standard',
    category: 'aggregator',
    iconFollowsTheme: true,
    tagline: {
      zh: '一键接入 Claude、GPT、Gemini 等主流 AI 模型',
      en: 'One-click access to Claude, GPT, Gemini, and other leading AI models',
      ja: 'Claude、GPT、Gemini などの主要 AI モデルにワンクリックで接続',
    },
    description: {
      zh: 'APIONE 一键接入 Claude、GPT、Gemini 等主流 AI 模型，畅享高性价比的 AI 编程体验。网页端开箱即用，支持 AI 对话、图片生成、视频生成，多档优惠线路，降低 API 调用成本。',
      en: 'APIONE gives you one-click access to Claude, GPT, Gemini, and other leading AI models for cost-effective AI coding. Its web app works out of the box for AI chat, image generation, and video generation, and multiple discounted routes help lower your API costs.',
      ja: 'APIONE は Claude、GPT、Gemini などの主要 AI モデルにワンクリックで接続でき、コストパフォーマンスの高い AI コーディングを実現します。Web 版はすぐに使え、AI チャット・画像生成・動画生成に対応。複数の割引ルートで API の利用コストを抑えられます。',
    },
    perk: {
      zh: '新用户注册即送 $5 体验额度',
      en: '$5 in trial credit for new users on sign-up',
      ja: '新規登録で $5 分のお試しクレジット',
    },
  },
  {
    id: 'deeprouter',
    name: 'DeepRouter',
    icon: deeprouterIcon,
    url: 'https://deeprouter.top/?from=ccswitch',
    tier: 'standard',
    category: 'aggregator',
    iconTile: true,
    tagline: {
      zh: '稳定省心高性价比 API 平台',
      en: 'A stable, hassle-free API platform at a great price',
      ja: '安定・手間いらずで高コスパの API プラットフォーム',
    },
    description: {
      zh: 'Claude Max 满血号池 0.9 元 = 1 美元，OpenAI 官 Key 直连 0.6 元 = 1 美元，另有 AWS、Azure、Gemini、DeepSeek 国产开源等多个优质官方特惠渠道可选，99%+ 高可用性，多种支付方式，工单自助开票。',
      en: 'Full-strength Claude Max pool at ¥0.9 per $1 of usage and direct access with official OpenAI keys at ¥0.6 per $1, plus a choice of other discounted official channels including AWS, Azure, Gemini, DeepSeek, and Chinese open-source models. 99%+ availability, multiple payment methods, and self-service invoicing via tickets.',
      ja: 'フル性能の Claude Max プールは 0.9 元 = 1 ドル、OpenAI 公式キー直結は 0.6 元 = 1 ドル。AWS、Azure、Gemini、DeepSeek や中国製オープンソースモデルなど、お得な公式チャネルも多数選べます。99% 以上の高可用性、多様な支払い方法、チケットからのセルフ請求書発行に対応。',
    },
    perk: {
      zh: '专属链接注册送 $10 额度，首充赠 10%',
      en: '$10 in credit when you sign up via the exclusive link, plus a 10% bonus on your first top-up',
      ja: '専用リンクから登録で $10 分のクレジット、初回チャージで 10% 増量',
    },
  },
  {
    id: 'fastaitoken',
    name: 'FastAIToken',
    icon: fastaitokenIcon,
    url: 'https://www.fastaitoken.com/register?promo=CC-SWITCH&utm=ccs',
    tier: 'standard',
    category: 'aggregator',
    tagline: {
      zh: 'Claude / GPT / DeepSeek 一站式接入方案',
      en: 'One-stop access to Claude, GPT, and DeepSeek',
      ja: 'Claude / GPT / DeepSeek をワンストップで接続',
    },
    description: {
      zh: 'FastAIToken 为 Claude、GPT、DeepSeek 等主流模型提供一站式接入，统一鉴权、智能路由、会话保持、用量计量与团队配额管理一应俱全，一个 API 即可接入各家 AI 模型。',
      en: 'FastAIToken offers one-stop access to Claude, GPT, DeepSeek, and other leading models, with unified authentication, smart routing, session persistence, usage metering, and team quota management, so one API reaches every AI model.',
      ja: 'FastAIToken は Claude、GPT、DeepSeek などの主要モデルへのワンストップ接続を提供します。統合認証、スマートルーティング、セッション維持、使用量の計測、チームのクォータ管理を備え、1 つの API であらゆる AI モデルに接続できます。',
    },
    perk: {
      zh: '邀请链接注册赠送 $10 额度，最低 0.6 折，支持对公开票',
      en: '$10 in credit when you sign up via the invite link, as low as 6% of list price, with corporate invoicing',
      ja: '招待リンクから登録で $10 分のクレジット、最安で定価の 6%、法人向けの請求書発行に対応',
    },
  },

] satisfies Sponsor[]).sort(
  (left, right) =>
    (sponsorDisplayRank.get(left.id) ?? sponsorDisplayOrder.length) -
    (sponsorDisplayRank.get(right.id) ?? sponsorDisplayOrder.length),
);

export const sponsorsByTier = (tier: SponsorTier): Sponsor[] =>
  sponsors.filter((sponsor) => sponsor.tier === tier);

export const featuredSponsors = sponsors.filter((sponsor) => sponsor.featured);

export function resolveLocalizedAsset(
  asset: string | LocalizedAsset,
  language: Language,
): string {
  if (typeof asset === 'string') return asset;
  return asset[language] ?? asset.default;
}

export function resolveSponsorName(
  name: string | LocalizedText,
  language: Language,
): string {
  if (typeof name === 'string') return name;
  return name[language];
}

export function resolveSponsorUrl(
  url: string | LocalizedText,
  language: Language,
): string {
  if (typeof url === 'string') return url;
  return url[language];
}

export function resolveCouponCode(
  code: Sponsor['couponCode'],
  language: Language,
): string | undefined {
  if (typeof code === 'string') return code;
  return code?.[language];
}
