import anthropicIcon from '@/assets/icons/anthropic.svg';
import codebuddyIconSvg from '@/assets/icons/codebuddy.svg?raw';
import anthropicIconSvg from '@/assets/icons/anthropic.svg?raw';
import deepseekIcon from '@/assets/icons/deepseek.svg';
import copilotIconSvg from '@/assets/icons/githubcopilot.svg?raw';
import geminiIcon from '@/assets/icons/gemini-2.svg';
import grokIcon from '@/assets/icons/grok.svg';
import grokIconSvg from '@/assets/icons/grok.svg?raw';
import hermesIcon from '@/assets/icons/hermes.png';
import kimiCodeIcon from '@/assets/icons/kimi-code.svg';
import kimiCodeIconSvg from '@/assets/icons/kimi-code.svg?raw';
import minimaxIcon from '@/assets/icons/minimax.svg';
import openaiIcon from '@/assets/icons/openai.svg';
import openaiIconSvg from '@/assets/icons/openai.svg?raw';
import openRouterIcon from '@/assets/icons/openrouter.svg';
import openRouterIconSvg from '@/assets/icons/openrouter.svg?raw';
import qoderIconSvg from '@/assets/icons/qoder.svg?raw';
import packyCodeIcon from '@/assets/icons/packycode.svg';
import packyCodeIconSvg from '@/assets/icons/packycode.svg?raw';
import aicodemirrorIcon from '@/assets/icons/sponsors/aicodemirror.svg';
import apinebulaIcon from '@/assets/icons/sponsors/apinebula_icon.png';
import kimiIcon from '@/assets/icons/sponsors/kimi.svg';
import kimiIconSvg from '@/assets/icons/sponsors/kimi.svg?raw';
import patewayIcon from '@/assets/icons/sponsors/pateway.jpg';
import zhipuIcon from '@/assets/icons/zhipu.svg';
import workbuddyIcon from '@/assets/icons/workbuddy.svg';
import zhipuIconSvg from '@/assets/icons/zhipu.svg?raw';
import zcodeIcon from '@/assets/icons/zcode.png';
import { sponsors, type LocalizedText } from '@/content/sponsors';

export interface Provider {
  icon: string;
  iconSvg?: string;
  iconBg: string;
  iconColor?: string;
  name: string;
  /** Shown on the card; usually the provider's official site. */
  subtitle: string;
  /** Where the link goes when it differs from `subtitle` (sponsor referral links). */
  href?: string | LocalizedText;
  /** Plain second line in place of the `subtitle` link (account cards). */
  caption?: LocalizedText;
  /** Right-hand text in place of the quota column (a balance or credits). */
  aside?: LocalizedText;
  time?: string;
  used?: string;
  remaining?: string;
  quota?: {
    updatedMinutes: number;
    tiers: Array<{
      label: string;
      utilization: number;
      resetsIn?: string;
    }>;
  };
  /** The tool's own login: never routed, and only ever the default in Aggregation. */
  official?: boolean;
  /** A dark-on-transparent logo that needs a white tile to show in dark mode. */
  logoOnWhite?: boolean;
  isUrl?: boolean;
  isText?: boolean;
  isSvgUrl?: boolean;
}

// Sponsor cards show the official domain but link to the referral URL kept in
// sponsors.ts, so the two never drift apart.
const sponsorHref = (id: string) => sponsors.find((sponsor) => sponsor.id === id)?.url;

// PatewayAI has presets for Claude Code, Claude Desktop, Codex, Gemini CLI and Grok Build only;
// it sits just before OpenRouter in each of those lists.
const pateway: Provider = {
  icon: patewayIcon,
  iconBg: 'bg-sky-500/15',
  name: 'PatewayAI',
  subtitle: 'https://pateway.ai',
  href: sponsorHref('pateway'),
  isUrl: true,
  isSvgUrl: true,
};

// The demo cards show the Kimi Code plan, not the API platform in sponsors.ts.
const KIMI_CODE_HREF: LocalizedText = {
  zh: 'https://www.kimi.com/code?aff=cc-switch',
  en: 'https://www.kimi.ai/code?aff=cc-switch',
  ja: 'https://www.kimi.ai/code?aff=cc-switch',
};

// Demo cards stand for providers the user has already added, so their order is the user's own
// (the app's preset picker sorts by display name). By convention: the tool's own official
// provider, then Kimi, then sponsors from the README; OpenRouter closes every list.
export const claudeProviders: Provider[] = [
  {
    icon: anthropicIcon,
    iconSvg: anthropicIconSvg,
    iconBg: 'bg-blue-500/20',
    iconColor: '#D4915D',
    name: 'Claude Official',
    official: true,
    // With the quota query on, the app appends the subscription plan to the subtitle.
    subtitle: 'https://www.anthropic.com/claude-code · Max 20x',
    href: 'https://www.anthropic.com/claude-code',
    time: '1',
    quota: {
      updatedMinutes: 1,
      tiers: [
        { label: '5h', utilization: 36, resetsIn: '2h10m' },
        { label: '7d', utilization: 64, resetsIn: '3d8h' },
        // Claude's model-scoped weekly limit (cc-switch tier seven_day_fable).
        { label: 'fable', utilization: 48, resetsIn: '3d8h' },
      ],
    },
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: kimiIcon,
    iconSvg: kimiIconSvg,
    iconBg: 'bg-slate-500/20',
    iconColor: 'currentColor',
    name: 'Kimi For Coding',
    subtitle: 'https://www.kimi.com/code',
    href: KIMI_CODE_HREF,
    time: '3',
    quota: {
      updatedMinutes: 3,
      tiers: [
        { label: '5h', utilization: 42, resetsIn: '3h35m' },
        { label: '7d', utilization: 18, resetsIn: '5d20h' },
      ],
    },
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: aicodemirrorIcon,
    iconBg: 'bg-cyan-500/15',
    name: 'AICodeMirror',
    subtitle: 'https://www.aicodemirror.net',
    href: sponsorHref('aicodemirror'),
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: packyCodeIcon,
    iconSvg: packyCodeIconSvg,
    iconBg: 'bg-emerald-500/20',
    iconColor: 'currentColor',
    name: 'PackyCode',
    subtitle: 'https://www.packyapi.net',
    href: sponsorHref('packycode'),
    time: '10',
    used: '672',
    remaining: '66',
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: apinebulaIcon,
    iconBg: 'bg-indigo-500/15',
    name: 'APINebula',
    subtitle: 'https://apinebula.cc',
    href: sponsorHref('apinebula'),
    isUrl: true,
    isSvgUrl: true,
  },
  pateway,
  {
    icon: openRouterIcon,
    iconSvg: openRouterIconSvg,
    iconBg: 'bg-orange-500/20',
    iconColor: '#6566F1',
    name: 'OpenRouter',
    subtitle: 'https://openrouter.ai',
    isUrl: true,
    isSvgUrl: true,
  },
];

export const claudeDesktopProviders: Provider[] = [
  {
    icon: anthropicIcon,
    iconSvg: anthropicIconSvg,
    iconBg: 'bg-amber-500/20',
    iconColor: '#D4915D',
    name: 'Claude Desktop Official',
    official: true,
    subtitle: 'https://claude.com/download',
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: kimiIcon,
    iconSvg: kimiIconSvg,
    iconBg: 'bg-slate-500/20',
    iconColor: 'currentColor',
    name: 'Kimi For Coding',
    subtitle: 'https://www.kimi.com/code',
    href: KIMI_CODE_HREF,
    time: '4',
    quota: {
      updatedMinutes: 4,
      tiers: [
        { label: '5h', utilization: 25, resetsIn: '4h10m' },
        { label: '7d', utilization: 33, resetsIn: '4d2h' },
      ],
    },
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: apinebulaIcon,
    iconBg: 'bg-indigo-500/15',
    name: 'APINebula',
    subtitle: 'https://apinebula.cc',
    href: sponsorHref('apinebula'),
    time: '6',
    used: '238',
    remaining: '262',
    isUrl: true,
    isSvgUrl: true,
  },
  pateway,
  {
    icon: openRouterIcon,
    iconSvg: openRouterIconSvg,
    iconBg: 'bg-orange-500/20',
    iconColor: '#6566F1',
    name: 'OpenRouter',
    subtitle: 'https://openrouter.ai',
    isUrl: true,
    isSvgUrl: true,
  },
];

export const codexProviders: Provider[] = [
  {
    icon: openaiIcon,
    iconSvg: openaiIconSvg,
    iconBg: 'bg-slate-500/20',
    iconColor: 'currentColor',
    name: 'OpenAI Official',
    official: true,
    subtitle: 'https://chatgpt.com/codex',
    time: '2',
    quota: {
      updatedMinutes: 2,
      tiers: [
        { label: '5h', utilization: 51, resetsIn: '1h50m' },
        { label: '7d', utilization: 23, resetsIn: '5d12h' },
      ],
    },
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: kimiIcon,
    iconSvg: kimiIconSvg,
    iconBg: 'bg-slate-500/20',
    iconColor: 'currentColor',
    name: 'Kimi For Coding',
    subtitle: 'https://www.kimi.com/code',
    href: KIMI_CODE_HREF,
    time: '5',
    quota: {
      updatedMinutes: 5,
      tiers: [
        { label: '5h', utilization: 19, resetsIn: '4h25m' },
        { label: '7d', utilization: 46, resetsIn: '2d9h' },
      ],
    },
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: aicodemirrorIcon,
    iconBg: 'bg-cyan-500/15',
    name: 'AICodeMirror',
    subtitle: 'https://www.aicodemirror.net',
    href: sponsorHref('aicodemirror'),
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: packyCodeIcon,
    iconSvg: packyCodeIconSvg,
    iconBg: 'bg-emerald-500/20',
    iconColor: 'currentColor',
    name: 'PackyCode',
    subtitle: 'https://www.packyapi.net',
    href: sponsorHref('packycode'),
    time: '5',
    used: '128',
    remaining: '372',
    isUrl: true,
    isSvgUrl: true,
  },
  pateway,
  {
    icon: openRouterIcon,
    iconSvg: openRouterIconSvg,
    iconBg: 'bg-orange-500/20',
    iconColor: '#6566F1',
    name: 'OpenRouter',
    subtitle: 'https://openrouter.ai',
    isUrl: true,
    isSvgUrl: true,
  },
];

export const geminiProviders: Provider[] = [
  {
    icon: geminiIcon,
    iconBg: 'bg-blue-500/20',
    name: 'Google Official',
    official: true,
    subtitle: 'https://ai.google.dev/',
    time: '4',
    quota: {
      updatedMinutes: 4,
      tiers: [
        { label: 'Pro', utilization: 22, resetsIn: '14h' },
        { label: 'Flash', utilization: 8, resetsIn: '14h' },
      ],
    },
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: aicodemirrorIcon,
    iconBg: 'bg-cyan-500/15',
    name: 'AICodeMirror',
    subtitle: 'https://www.aicodemirror.net',
    href: sponsorHref('aicodemirror'),
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: packyCodeIcon,
    iconSvg: packyCodeIconSvg,
    iconBg: 'bg-emerald-500/20',
    iconColor: 'currentColor',
    name: 'PackyCode',
    subtitle: 'https://www.packyapi.net',
    href: sponsorHref('packycode'),
    time: '2',
    used: '256',
    remaining: '744',
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: apinebulaIcon,
    iconBg: 'bg-indigo-500/15',
    name: 'APINebula',
    subtitle: 'https://apinebula.cc',
    href: sponsorHref('apinebula'),
    isUrl: true,
    isSvgUrl: true,
  },
  pateway,
  {
    icon: openRouterIcon,
    iconSvg: openRouterIconSvg,
    iconBg: 'bg-orange-500/20',
    iconColor: '#6566F1',
    name: 'OpenRouter',
    subtitle: 'https://openrouter.ai',
    isUrl: true,
    isSvgUrl: true,
  },
];

export const opencodeProviders: Provider[] = [
  {
    icon: kimiIcon,
    iconSvg: kimiIconSvg,
    iconBg: 'bg-slate-500/20',
    iconColor: 'currentColor',
    name: 'Kimi For Coding',
    subtitle: 'https://www.kimi.com/code',
    href: KIMI_CODE_HREF,
    time: '2',
    quota: {
      updatedMinutes: 2,
      tiers: [
        { label: '5h', utilization: 33, resetsIn: '2h45m' },
        { label: '7d', utilization: 21, resetsIn: '5d6h' },
      ],
    },
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: packyCodeIcon,
    iconSvg: packyCodeIconSvg,
    iconBg: 'bg-emerald-500/20',
    iconColor: 'currentColor',
    name: 'PackyCode',
    subtitle: 'https://www.packyapi.net',
    href: sponsorHref('packycode'),
    time: '4',
    used: '214',
    remaining: '786',
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: apinebulaIcon,
    iconBg: 'bg-indigo-500/15',
    name: 'APINebula',
    subtitle: 'https://apinebula.cc',
    href: sponsorHref('apinebula'),
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: openRouterIcon,
    iconSvg: openRouterIconSvg,
    iconBg: 'bg-orange-500/20',
    iconColor: '#6566F1',
    name: 'OpenRouter',
    subtitle: 'https://openrouter.ai',
    isUrl: true,
    isSvgUrl: true,
  },
];

export const openClawProviders: Provider[] = [
  {
    icon: kimiIcon,
    iconSvg: kimiIconSvg,
    iconBg: 'bg-slate-500/20',
    iconColor: 'currentColor',
    name: 'Kimi For Coding',
    subtitle: 'https://www.kimi.com/code',
    href: KIMI_CODE_HREF,
    time: '8',
    quota: {
      updatedMinutes: 8,
      tiers: [
        { label: '5h', utilization: 72, resetsIn: '45m' },
        { label: '7d', utilization: 27, resetsIn: '4d6h' },
      ],
    },
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: aicodemirrorIcon,
    iconBg: 'bg-cyan-500/15',
    name: 'AICodeMirror',
    subtitle: 'https://www.aicodemirror.net',
    href: sponsorHref('aicodemirror'),
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: packyCodeIcon,
    iconSvg: packyCodeIconSvg,
    iconBg: 'bg-emerald-500/20',
    iconColor: 'currentColor',
    name: 'PackyCode',
    subtitle: 'https://www.packyapi.net',
    href: sponsorHref('packycode'),
    time: '7',
    used: '93',
    remaining: '407',
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: openRouterIcon,
    iconSvg: openRouterIconSvg,
    iconBg: 'bg-orange-500/20',
    iconColor: '#6566F1',
    name: 'OpenRouter',
    subtitle: 'https://openrouter.ai',
    isUrl: true,
    isSvgUrl: true,
  },
];

export const hermesProviders: Provider[] = [
  {
    icon: hermesIcon,
    iconBg: 'bg-violet-500/20',
    name: 'Nous Research',
    subtitle: 'https://nousresearch.com',
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: kimiIcon,
    iconSvg: kimiIconSvg,
    iconBg: 'bg-slate-500/20',
    iconColor: 'currentColor',
    name: 'Kimi For Coding',
    subtitle: 'https://www.kimi.com/code',
    href: KIMI_CODE_HREF,
    time: '3',
    quota: {
      updatedMinutes: 3,
      tiers: [
        { label: '5h', utilization: 14, resetsIn: '4h40m' },
        { label: '7d', utilization: 37, resetsIn: '3d15h' },
      ],
    },
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: packyCodeIcon,
    iconSvg: packyCodeIconSvg,
    iconBg: 'bg-emerald-500/20',
    iconColor: 'currentColor',
    name: 'PackyCode',
    subtitle: 'https://www.packyapi.net',
    href: sponsorHref('packycode'),
    time: '3',
    used: '318',
    remaining: '682',
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: openRouterIcon,
    iconSvg: openRouterIconSvg,
    iconBg: 'bg-orange-500/20',
    iconColor: '#6566F1',
    name: 'OpenRouter',
    subtitle: 'https://openrouter.ai',
    isUrl: true,
    isSvgUrl: true,
  },
];

export const grokBuildProviders: Provider[] = [
  {
    icon: grokIcon,
    iconSvg: grokIconSvg,
    iconBg: 'bg-slate-500/20',
    iconColor: 'currentColor',
    name: 'Grok Official',
    official: true,
    subtitle: 'https://x.ai/grok',
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: packyCodeIcon,
    iconSvg: packyCodeIconSvg,
    iconBg: 'bg-emerald-500/20',
    iconColor: 'currentColor',
    name: 'PackyCode',
    subtitle: 'https://www.packyapi.net',
    href: sponsorHref('packycode'),
    time: '6',
    used: '184',
    remaining: '316',
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: apinebulaIcon,
    iconBg: 'bg-indigo-500/15',
    name: 'APINebula',
    subtitle: 'https://apinebula.cc',
    href: sponsorHref('apinebula'),
    isUrl: true,
    isSvgUrl: true,
  },
  pateway,
  {
    icon: openRouterIcon,
    iconSvg: openRouterIconSvg,
    iconBg: 'bg-orange-500/20',
    iconColor: '#6566F1',
    name: 'OpenRouter',
    subtitle: 'https://openrouter.ai',
    isUrl: true,
    isSvgUrl: true,
  },
];

export const piProviders: Provider[] = [
  {
    icon: kimiIcon,
    iconSvg: kimiIconSvg,
    iconBg: 'bg-slate-500/20',
    iconColor: 'currentColor',
    name: 'Kimi For Coding',
    subtitle: 'https://www.kimi.com/code',
    href: KIMI_CODE_HREF,
    time: '3',
    quota: {
      updatedMinutes: 3,
      tiers: [
        { label: '5h', utilization: 27, resetsIn: '4h05m' },
        { label: '7d', utilization: 41, resetsIn: '2d18h' },
      ],
    },
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: packyCodeIcon,
    iconSvg: packyCodeIconSvg,
    iconBg: 'bg-emerald-500/20',
    iconColor: 'currentColor',
    name: 'PackyCode',
    subtitle: 'https://www.packyapi.net',
    href: sponsorHref('packycode'),
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: zhipuIcon,
    iconSvg: zhipuIconSvg,
    iconBg: 'bg-blue-500/20',
    iconColor: '#0F62FE',
    name: 'Zhipu GLM',
    subtitle: 'https://open.bigmodel.cn',
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: openRouterIcon,
    iconSvg: openRouterIconSvg,
    iconBg: 'bg-orange-500/20',
    iconColor: '#6566F1',
    name: 'OpenRouter',
    subtitle: 'https://openrouter.ai',
    isUrl: true,
    isSvgUrl: true,
  },
];

export const mcodeProviders: Provider[] = [
  {
    icon: minimaxIcon,
    iconBg: 'bg-rose-500/20',
    name: 'MiniMax',
    subtitle: 'https://platform.minimax.cn',
    time: '2',
    quota: {
      updatedMinutes: 2,
      tiers: [
        { label: '5h', utilization: 38, resetsIn: '3h20m' },
        { label: '7d', utilization: 15, resetsIn: '5d9h' },
      ],
    },
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: kimiIcon,
    iconSvg: kimiIconSvg,
    iconBg: 'bg-slate-500/20',
    iconColor: 'currentColor',
    name: 'Kimi For Coding',
    subtitle: 'https://www.kimi.com/code',
    href: KIMI_CODE_HREF,
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: packyCodeIcon,
    iconSvg: packyCodeIconSvg,
    iconBg: 'bg-emerald-500/20',
    iconColor: 'currentColor',
    name: 'PackyCode',
    subtitle: 'https://www.packyapi.net',
    href: sponsorHref('packycode'),
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: deepseekIcon,
    iconBg: 'bg-blue-500/15',
    name: 'DeepSeek',
    subtitle: 'https://platform.deepseek.com',
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: openRouterIcon,
    iconSvg: openRouterIconSvg,
    iconBg: 'bg-orange-500/20',
    iconColor: '#6566F1',
    name: 'OpenRouter',
    subtitle: 'https://openrouter.ai',
    isUrl: true,
    isSvgUrl: true,
  },
];

// Kimi Code: its own login first, then the API-key presets it shares with Pi.
export const kimiCodeProviders: Provider[] = [
  {
    icon: kimiCodeIcon,
    iconSvg: kimiCodeIconSvg,
    iconBg: 'bg-sky-500/15',
    iconColor: 'currentColor',
    name: 'Kimi Official',
    official: true,
    subtitle: 'https://www.kimi.com',
    href: KIMI_CODE_HREF,
    time: '2',
    quota: {
      updatedMinutes: 2,
      tiers: [
        { label: '5h', utilization: 31, resetsIn: '3h40m' },
        { label: '7d', utilization: 46, resetsIn: '4d6h' },
      ],
    },
    isUrl: true,
    isSvgUrl: true,
  },
  ...piProviders.filter((provider) => provider.name !== 'Kimi For Coding' && provider.name !== 'OpenRouter'),
  {
    icon: deepseekIcon,
    iconBg: 'bg-blue-500/15',
    name: 'DeepSeek',
    subtitle: 'https://platform.deepseek.com',
    isUrl: true,
    isSvgUrl: true,
  },
  ...piProviders.filter((provider) => provider.name === 'OpenRouter'),
];

// Antigravity takes the Gemini presets: CC Switch writes the card into agy's Enterprise Gateway
// (genai or openai protocol), one provider at a time, like Gemini CLI.
export const agyProviders: Provider[] = geminiProviders;

// Oh My Pi reuses Pi's provider form and presets.
export const ompProviders: Provider[] = piProviders;

// DeepSeek Harness takes Pi's presets. The signed-in DeepSeek account is not a provider row:
// it shows as an official card at the top of Added, managed in the Auth Center, with no button.
export const DSH_ACCOUNT = 'dev@example.com';
export const dshProviders: Provider[] = [
  {
    icon: deepseekIcon,
    iconBg: 'bg-white',
    logoOnWhite: true,
    name: DSH_ACCOUNT,
    official: true,
    subtitle: 'https://platform.deepseek.com',
    caption: {
      zh: '官方账号 · Web 和 Desktop 共用',
      en: 'Official account · shared by Web and Desktop',
      ja: '公式アカウント · Web と Desktop で共有',
    },
    aside: { zh: '余额 ¥86.40', en: 'Balance ¥86.40', ja: '残高 ¥86.40' },
    isUrl: true,
    isSvgUrl: true,
  },
  ...piProviders,
];

// Copilot CLI: its own GitHub login is a launch card (Open Terminal only); bring-your-own-model
// cards come from Pi's presets and are added to providers.json.
export const COPILOT_OFFICIAL = 'GitHub Copilot';
export const copilotProviders: Provider[] = [
  {
    icon: '',
    iconSvg: copilotIconSvg,
    iconBg: 'bg-slate-500/20',
    iconColor: 'currentColor',
    name: COPILOT_OFFICIAL,
    official: true,
    subtitle: 'https://github.com/features/copilot/cli',
    isUrl: true,
    isSvgUrl: true,
  },
  ...piProviders,
];

// WorkBuddy: one official card per saved account (only the signed-in one is in Added), then
// model cards from Pi's presets written to models.json.
export const WORKBUDDY_OFFICIAL = ['WorkBuddy', 'WorkBuddy · Acme'];
const workbuddyOfficial = (name: string, caption: LocalizedText, aside: LocalizedText): Provider => ({
  icon: workbuddyIcon,
  iconBg: 'bg-teal-500/15',
  name,
  official: true,
  // The preset has no website; the card's second line is the bound account.
  subtitle: '',
  caption,
  aside,
  isUrl: true,
  isSvgUrl: true,
});
export const workbuddyProviders: Provider[] = [
  workbuddyOfficial(
    WORKBUDDY_OFFICIAL[0],
    { zh: 'wb-dev · 专业版', en: 'wb-dev · Pro', ja: 'wb-dev · Pro' },
    { zh: '积分 剩余 1,240 / 2,000', en: 'Credits 1,240 / 2,000 left', ja: 'クレジット 残り 1,240 / 2,000' },
  ),
  workbuddyOfficial(
    WORKBUDDY_OFFICIAL[1],
    { zh: 'acme-team · 团队版', en: 'acme-team · Team', ja: 'acme-team · チーム版' },
    { zh: '积分 剩余 8,600 / 10,000', en: 'Credits 8,600 / 10,000 left', ja: 'クレジット 残り 8,600 / 10,000' },
  ),
  ...piProviders,
];

// Official account cards (CodeBuddy, Qoder): one card per saved account; only the signed-in one
// is in Added, and adding another swaps the login. Neither writes the account into models.json.
const accountCard = (
  name: string,
  icon: Pick<Provider, 'icon' | 'iconSvg' | 'iconColor'>,
  subtitle: string,
  caption: LocalizedText,
): Provider => ({
  ...icon,
  iconBg: 'bg-slate-500/20',
  name,
  official: true,
  subtitle,
  caption,
  isUrl: true,
  isSvgUrl: true,
});

const deepseekProvider: Provider = {
  icon: deepseekIcon,
  iconBg: 'bg-blue-500/15',
  name: 'DeepSeek',
  subtitle: 'https://platform.deepseek.com',
  isUrl: true,
  isSvgUrl: true,
};

// CodeBuddy CLI: its official account cards, then its own small preset list (models.json).
export const CODEBUDDY_OFFICIAL = ['CodeBuddy', 'CodeBuddy · Acme'];
const codebuddyIcon = { icon: '', iconSvg: codebuddyIconSvg, iconColor: 'currentColor' };
export const codebuddyProviders: Provider[] = [
  accountCard(CODEBUDDY_OFFICIAL[0], codebuddyIcon, 'https://www.codebuddy.ai', {
    zh: 'cb-dev · 个人版',
    en: 'cb-dev · Personal',
    ja: 'cb-dev · 個人版',
  }),
  accountCard(CODEBUDDY_OFFICIAL[1], codebuddyIcon, 'https://www.codebuddy.ai', {
    zh: 'acme-team · 团队版',
    en: 'acme-team · Team',
    ja: 'acme-team · チーム版',
  }),
  deepseekProvider,
];

// ZCode: its own preset list, written as rules in provider_config.json.
export const zcodeProviders: Provider[] = [
  {
    icon: zcodeIcon,
    iconBg: 'bg-violet-500/15',
    name: 'Z.ai API Key',
    subtitle: 'https://z.ai',
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: zhipuIcon,
    iconSvg: zhipuIconSvg,
    iconBg: 'bg-blue-500/20',
    iconColor: '#0F62FE',
    name: 'BigModel API Key',
    subtitle: 'https://open.bigmodel.cn',
    isUrl: true,
    isSvgUrl: true,
  },
  {
    icon: kimiIcon,
    iconSvg: kimiIconSvg,
    iconBg: 'bg-slate-500/20',
    iconColor: 'currentColor',
    name: 'Moonshot Kimi',
    subtitle: 'https://platform.moonshot.cn',
    isUrl: true,
    isSvgUrl: true,
  },
  deepseekProvider,
  {
    icon: minimaxIcon,
    iconBg: 'bg-rose-500/20',
    name: 'MiniMax',
    subtitle: 'https://platform.minimaxi.com',
    isUrl: true,
    isSvgUrl: true,
  },
];

// Qoder CLI: one official card per account (switching accounts = adding another), then Pi's presets.
export const QODER_OFFICIAL = ['Qoder', 'Qoder · Acme'];
const qoderIcon = { icon: '', iconSvg: qoderIconSvg, iconColor: 'currentColor' };
export const qoderProviders: Provider[] = [
  accountCard(QODER_OFFICIAL[0], qoderIcon, 'https://qoder.com', {
    zh: 'qd-dev · Pro',
    en: 'qd-dev · Pro',
    ja: 'qd-dev · Pro',
  }),
  accountCard(QODER_OFFICIAL[1], qoderIcon, 'https://qoder.com', {
    zh: 'acme-team · 团队版',
    en: 'acme-team · Teams',
    ja: 'acme-team · チーム版',
  }),
  ...piProviders,
];

export const defaultProviders = claudeProviders;
