import { createContext, useContext, useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, Copy, ExternalLink, KeyRound, Link2, Loader2, Plus, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/i18n/useLanguage';
import antigravityIcon from '@/assets/icons/antigravity.svg';
import claudeIcon from '@/assets/icons/claude.svg';
import codebuddyIconSvg from '@/assets/icons/codebuddy.svg?raw';
import copilotIconSvg from '@/assets/icons/githubcopilot.svg?raw';
import deepseekIcon from '@/assets/icons/deepseek.svg';
import kimiCodeIconSvg from '@/assets/icons/kimi-code.svg?raw';
import openaiIconSvg from '@/assets/icons/openai.svg?raw';
import grokIconSvg from '@/assets/icons/grok.svg?raw';
import qoderIconSvg from '@/assets/icons/qoder.svg?raw';
import workbuddyIcon from '@/assets/icons/workbuddy.svg';
import { InlineSvgIcon } from '@/components/ccswitch/InlineSvgIcon';
import { fill } from './apps';
import { QUOTA_TONE_FILL, QUOTA_TONE_TEXT, quotaTone } from './quotaTone';
import { Btn, DemoSwitch, Floating, HelpTip, IconBtn, MoreMenu, PaneHeader, Pill, Segmented } from './parts';
import { ACCOUNTS, type AuthService, type SampleAccount } from './samples';
import { useShell } from './shellContext';

interface ServiceDef {
  id: AuthService;
  name: string;
  icon: { svg: string } | { src: string };
  /**
   * Device code shown in the card (Copilot / ChatGPT / xAI / Kimi), a browser sign-in page
   * (Claude / DeepSeek / Antigravity / Qoder), a terminal running the CLI's own login (CodeBuddy),
   * or WorkBuddy's: CC Switch can't sign in for it and only saves the account the desktop app is
   * signed in with.
   */
  login: 'device' | 'browser' | 'terminal' | 'import';
  /** Picked before signing in: Copilot's deployment, Kimi's region. */
  chooser?: 'copilot' | 'kimi';
}

/** AuthCenterPanel order; Antigravity's group shows on macOS and Windows in the app. */
const SERVICES: ServiceDef[] = [
  { id: 'claude', name: 'Claude', icon: { src: claudeIcon }, login: 'browser' },
  { id: 'copilot', name: 'GitHub Copilot', icon: { svg: copilotIconSvg }, login: 'device', chooser: 'copilot' },
  { id: 'chatgpt', name: 'ChatGPT', icon: { svg: openaiIconSvg }, login: 'device' },
  { id: 'xai', name: 'xAI', icon: { svg: grokIconSvg }, login: 'device' },
  { id: 'kimi', name: 'Kimi Code', icon: { svg: kimiCodeIconSvg }, login: 'device', chooser: 'kimi' },
  { id: 'dsh', name: 'DeepSeek Harness', icon: { src: deepseekIcon }, login: 'browser' },
  { id: 'agy', name: 'Antigravity', icon: { src: antigravityIcon }, login: 'browser' },
  { id: 'workbuddy', name: 'WorkBuddy', icon: { src: workbuddyIcon }, login: 'import' },
  { id: 'codebuddy', name: 'CodeBuddy', icon: { svg: codebuddyIconSvg }, login: 'terminal' },
  { id: 'qoder', name: 'Qoder', icon: { svg: qoderIconSvg }, login: 'browser' },
];

/** Groups with one account at a time in use ("Default", "Kimi in use", "In use by WorkBuddy"). */
const HAS_DEFAULT: AuthService[] = ['copilot', 'chatgpt', 'xai', 'kimi', 'agy', 'workbuddy', 'codebuddy', 'qoder'];

/** The account a finished demo sign-in adds to each group. */
const NEW_ACCOUNT: Record<AuthService, Omit<SampleAccount, 'signedIn' | 'checkedMinutesAgo'>> = {
  claude: { login: 'me@example.com', plan: 'Pro', quota: [{ tier: 'fiveHour', left: 100 }, { tier: 'weekly', left: 100 }] },
  copilot: { login: 'mona', host: 'github.com', usedBy: 0, quota: [{ tier: 'premium', left: 100 }] },
  chatgpt: { login: 'me@example.com', usedBy: 0, quota: [{ tier: 'fiveHour', left: 100 }, { tier: 'weekly', left: 100 }] },
  xai: { login: 'grok-dev', usedBy: 0, quota: [{ tier: 'weekly', left: 100 }] },
  kimi: { login: 'kimi-new', region: 'mainland-cn', quota: [{ tier: 'fiveHour', left: 100 }, { tier: 'weekly', left: 100 }] },
  dsh: {
    login: 'DeepSeek Dev',
    contact: 'me@example.com',
    wallet: { balance: '¥0.00' },
    quota: [],
  },
  workbuddy: { login: 'wb-new', planText: { zh: '免费版', en: 'Free', ja: '無料版' }, points: { remaining: 500, total: 500 }, quota: [] },
  codebuddy: { login: 'cb-new', planText: { zh: '个人版', en: 'Personal', ja: '個人版' }, quota: [] },
  qoder: { login: 'qd-new', planText: { zh: 'Free', en: 'Free', ja: 'Free' }, quota: [] },
  agy: {
    login: 'me@gmail.com',
    quota: [
      { tier: 'geminiFiveHour', left: 100 },
      { tier: 'claudeGptWeekly', left: 100 },
    ],
  },
};

/** Bumped by the header's Refresh all; every account row refreshes its own quota. */
const RefreshAllContext = createContext(0);

/** What the card is waiting for: a sign-in, or the chooser that comes before it. */
type Pending = { kind: 'add' | 'reauth'; login?: string } | { kind: 'choose' } | null;

export function AuthPane() {
  const { t } = useLanguage();
  const a = t.demo.window.pages.auth;
  const [openBrowser, setOpenBrowser] = useState(true);
  const [refreshAll, setRefreshAll] = useState(0);
  const [refreshingAll, setRefreshingAll] = useState(false);

  useEffect(() => {
    if (!refreshingAll) return;
    const timer = window.setTimeout(() => setRefreshingAll(false), 900);
    return () => window.clearTimeout(timer);
  }, [refreshingAll]);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <PaneHeader
        icon={<KeyRound className="h-5 w-5" strokeWidth={1.5} />}
        title={t.demo.window.nav.auth}
        extra={
          <>
            <HelpTip title={a.helpTitle} body={a.help} />
            <span className="ms-1 inline-flex h-5 items-center rounded-full border border-border px-1.5 text-[11px] font-medium text-[var(--app-fg2)]">
              {a.beta}
            </span>
          </>
        }
        actions={
          <Btn
            variant="quiet"
            disabled={refreshingAll}
            onClick={() => {
              setRefreshingAll(true);
              setRefreshAll((current) => current + 1);
            }}
          >
            <span className="inline-flex items-center gap-1.5">
              <RefreshCw className={cn('h-4 w-4', refreshingAll && 'animate-spin')} strokeWidth={2} />
              <span className="hidden sm:inline">{a.refreshAll}</span>
            </span>
          </Btn>
        }
      />
      <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-10 pt-4 sm:px-6">
        <RefreshAllContext.Provider value={refreshAll}>
          <div className="flex flex-col gap-3">
            <OpenBrowserToggle checked={openBrowser} onChange={setOpenBrowser} />
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} openBrowser={openBrowser} />
            ))}
          </div>
        </RefreshAllContext.Provider>
      </div>
    </div>
  );
}

/** Off: sign-ins only copy the link, for people who keep accounts in separate browser profiles. */
function OpenBrowserToggle({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) {
  const { t } = useLanguage();
  const a = t.demo.window.pages.auth;
  const titleId = useId();
  return (
    <div className="flex items-center gap-4 rounded-[10px] border border-border bg-[var(--app-surface)] px-4 py-3">
      <div className="min-w-0 flex-1 space-y-0.5">
        <p id={titleId} className="text-sm font-medium text-foreground">
          {a.openBrowserTitle}
        </p>
        <p className="text-xs text-[var(--app-fg2)]">{a.openBrowserBody}</p>
      </div>
      <DemoSwitch checked={checked} onChange={onChange} label={a.openBrowserTitle} />
    </div>
  );
}

function ServiceIcon({ service }: { service: ServiceDef }) {
  if ('svg' in service.icon) {
    return <InlineSvgIcon svg={service.icon.svg} label={service.name} color="currentColor" className="h-5 w-5" />;
  }
  return <img src={service.icon.src} alt={service.name} className="h-5 w-5 object-contain" />;
}

function ServiceCard({ service, openBrowser }: { service: ServiceDef; openBrowser: boolean }) {
  const { t } = useLanguage();
  const { toast } = useShell();
  const p = t.demo.window.pages;
  const a = p.auth;
  const [accounts, setAccounts] = useState<SampleAccount[]>(ACCOUNTS[service.id]);
  const [pending, setPending] = useState<Pending>(null);
  const help = {
    claude: a.claudeHelp,
    copilot: a.copilotHelp,
    chatgpt: a.chatgptHelp,
    xai: a.xaiHelp,
    kimi: a.kimiHelp,
    dsh: a.dshHelp,
    agy: a.agyHelp,
    workbuddy: a.workbuddyHelp,
    codebuddy: a.codebuddyHelp,
    qoder: a.qoderHelp,
  }[service.id];
  const emptyText = {
    claude: a.claudeEmpty,
    kimi: a.kimiEmpty,
    dsh: a.dshEmpty,
    agy: a.agyEmpty,
    workbuddy: a.workbuddyEmpty,
    codebuddy: a.codebuddyEmpty,
    qoder: a.qoderEmpty,
  }[service.id as 'claude' | 'kimi' | 'dsh' | 'agy' | 'workbuddy' | 'codebuddy' | 'qoder'] ?? fill(a.empty, { service: service.name });

  function addAccount() {
    setAccounts((current) => [
      // DeepSeek Harness holds one sign-in, shared by its Web and Desktop.
      ...current.filter((account) => service.id !== 'dsh' && account.login !== NEW_ACCOUNT[service.id].login),
      {
        ...NEW_ACCOUNT[service.id],
        signedIn: { zh: '今天', en: 'today', ja: '今日' },
        // Groups with a default make the first account it.
        isDefault: HAS_DEFAULT.includes(service.id) && current.length === 0,
        checkedMinutesAgo: 0,
      },
    ]);
    toast({ text: fill(a.toastAdded, { service: service.name }) });
  }

  // The sign-in timer reads the latest version without restarting when it changes.
  const addAccountRef = useRef(addAccount);
  addAccountRef.current = addAccount;

  // The demo "authorizes" a few seconds after the sign-in starts.
  useEffect(() => {
    if (!pending || pending.kind === 'choose') return;
    const timer = window.setTimeout(() => {
      if (pending.kind === 'reauth') {
        setAccounts((current) =>
          current.map((account) => (account.login === pending.login ? { ...account, needsReauth: false, checkedMinutesAgo: 0 } : account)),
        );
        toast({ text: fill(a.toastReauthed, { login: pending.login ?? '' }) });
      } else {
        addAccountRef.current();
      }
      setPending(null);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [pending, service, a, toast]);

  // WorkBuddy has nothing to wait for: the account it is signed in with is saved right away.
  const startAdd = () =>
    service.login === 'import' ? addAccount() : setPending(service.chooser ? { kind: 'choose' } : { kind: 'add' });

  const setDefault = (login: string) => {
    setAccounts((current) => current.map((other) => ({ ...other, isDefault: other.login === login })));
    if (service.id === 'agy') toast({ text: a.agySwitched });
    if (service.id === 'qoder') toast({ text: a.qoderSwitched });
    if (service.id === 'workbuddy') toast({ text: fill(a.workbuddySwitched, { name: login }) });
  };

  return (
    <section className="rounded-[10px] border border-border bg-[var(--app-surface)]">
      <div className="flex h-[52px] items-center gap-3 pe-2.5 ps-4">
        <span className="flex h-7 w-7 items-center justify-center">
          <ServiceIcon service={service} />
        </span>
        <div className="flex min-w-0 flex-1 items-center gap-0.5">
          <h4 className="truncate text-sm font-semibold text-foreground">{service.name}</h4>
          <HelpTip title={fill(a.groupHelpTitle, { service: service.name })} body={help} />
        </div>
        <Btn compact icon={Plus} className="pe-3 ps-2.5" onClick={() => !pending && startAdd()} hideLabelOnMobile>
          {a.addAccount}
        </Btn>
      </div>

      {accounts.map((account) => (
        <AccountRow
          key={account.login}
          service={service.id}
          account={account}
          onSetDefault={() => setDefault(account.login)}
          onReauth={() => setPending({ kind: 'reauth', login: account.login })}
          onRemove={() => setAccounts((current) => current.filter((other) => other.login !== account.login))}
        />
      ))}

      {accounts.length === 0 && (
        <div className="border-t border-border py-3.5 pe-3 ps-4 text-xs text-[var(--app-fg2)]">{emptyText}</div>
      )}

      {pending?.kind === 'choose' &&
        (service.chooser === 'kimi' ? (
          <KimiChooser onCancel={() => setPending(null)} onLogin={() => setPending({ kind: 'add' })} />
        ) : (
          <CopilotChooser onCancel={() => setPending(null)} onLogin={() => setPending({ kind: 'add' })} />
        ))}

      {pending && pending.kind !== 'choose' && (
        <div className="mx-3 mb-3 flex flex-col gap-2 rounded-lg bg-[var(--app-subtle)] px-3.5 py-3">
          <div className="flex items-center gap-2">
            <Loader2 className="h-[15px] w-[15px] animate-spin text-[var(--app-fg2)]" />
            <span className="min-w-0 flex-1 truncate text-[13px] font-medium">
              {pending.kind === 'reauth'
                ? fill(a.pendingReauth, { login: pending.login ?? '' })
                : fill(a.pendingAdd, { service: service.name })}
            </span>
            <Btn compact onClick={() => setPending(null)}>
              {p.common.cancel}
            </Btn>
          </div>
          {service.login === 'terminal' ? (
            <div className="text-xs text-[var(--app-fg2)]">{a.codebuddyPending}</div>
          ) : service.login === 'browser' ? (
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--app-fg2)]">
              <span className="min-w-0 flex-1">{openBrowser ? fill(a.browserNote, { service: service.name }) : a.linkNote}</span>
              {openBrowser ? (
                <Btn compact variant="quiet" icon={ExternalLink}>
                  {a.reopenPage}
                </Btn>
              ) : (
                <Btn compact variant="quiet" icon={Link2} onClick={() => toast({ text: a.linkCopied })}>
                  {a.copyLink}
                </Btn>
              )}
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-2 text-[13px]">
                <span className="text-[var(--app-fg2)]">{a.enterCode}</span>
                <span className="inline-flex h-7 items-center rounded-md border border-[var(--app-border-strong)] bg-[var(--app-surface)] px-2.5 font-mono text-[15px] tracking-[1px]">
                  8F2K-4QXM
                </span>
                <IconBtn icon={Copy} label={a.copyCode} onClick={() => toast({ text: a.codeCopied })} />
                {openBrowser ? (
                  <IconBtn icon={ExternalLink} label={a.openPage} />
                ) : (
                  <IconBtn icon={Link2} label={a.copyLink} onClick={() => toast({ text: a.linkCopied })} />
                )}
              </div>
              <p className="text-xs text-[var(--app-fg2)]">
                {fill(openBrowser ? a.pendingNote : a.linkCodeNote, { service: service.name })}
              </p>
            </>
          )}
        </div>
      )}
    </section>
  );
}

function AccountRow({
  service,
  account,
  onSetDefault,
  onReauth,
  onRemove,
}: {
  service: AuthService;
  account: SampleAccount;
  onSetDefault: () => void;
  onReauth: () => void;
  onRemove: () => void;
}) {
  const { t, language } = useLanguage();
  const p = t.demo.window.pages;
  const a = p.auth;
  const [checked, setChecked] = useState(account.checkedMinutesAgo);
  const [refreshing, setRefreshing] = useState(false);
  const timer = useRef<number>();
  const refreshAll = useContext(RefreshAllContext);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const refresh = () => {
    window.clearTimeout(timer.current);
    setRefreshing(true);
    timer.current = window.setTimeout(() => {
      setRefreshing(false);
      setChecked(0);
    }, 900);
  };

  // The header's Refresh all spins every row, as the shared query cache does in the app; a row
  // added afterwards only answers the next one.
  const seenRefreshAll = useRef(refreshAll);
  useEffect(() => {
    if (refreshAll === seenRefreshAll.current) return;
    seenRefreshAll.current = refreshAll;
    refresh();
  }, [refreshAll]);

  // Each group words its row the way its section in the app does.
  const signedIn = account.signedIn[language];
  const details =
    service === 'claude'
      ? [account.plan, fill(a.addedOn, { date: signedIn })]
      : service === 'kimi'
        ? [account.region === 'global' ? a.kimiGlobal : a.kimiMainland, account.primary ? a.kimiPrimary : undefined]
        : service === 'agy'
          ? [fill(a.addedOn, { date: signedIn })]
          : service === 'dsh'
            ? [account.contact, a.dshShared]
            : service === 'workbuddy' || service === 'codebuddy' || service === 'qoder'
              ? [account.planText?.[language], fill(a.workbuddyAddedOn, { date: signedIn })]
              : [account.host, fill(a.signedInOn, { date: signedIn }), fill(a.usedBy, { count: account.usedBy ?? 0 })];
  const meta = details.filter(Boolean).join(' · ');
  const defaultLabel = {
    kimi: a.kimiCurrent,
    agy: a.agyCurrent,
    workbuddy: a.workbuddyCurrent,
    codebuddy: a.codebuddyCurrent,
    qoder: a.qoderCurrent,
  }[service as 'kimi' | 'agy' | 'workbuddy' | 'codebuddy' | 'qoder'] ?? a.default;
  const setDefaultLabel = {
    kimi: a.kimiUseAccount,
    agy: a.agySwitchTo,
    workbuddy: a.workbuddySwitchTo,
    codebuddy: a.codebuddySwitchTo,
    qoder: a.qoderSwitchTo,
  }[service as 'kimi' | 'agy' | 'workbuddy' | 'codebuddy' | 'qoder'] ?? a.setDefault;
  // Claude and DeepSeek have no default account; Copilot can't sign in again; Claude, DeepSeek and
  // WorkBuddy only offer it once the sign-in has expired.
  const canSetDefault = HAS_DEFAULT.includes(service) && !account.isDefault && !account.needsReauth;
  const canReauth =
    service !== 'copilot' && (!['claude', 'dsh', 'workbuddy'].includes(service) || Boolean(account.needsReauth));
  const removeLabel = service === 'dsh' ? a.dshSignOut : service === 'kimi' && account.primary ? a.kimiDismiss : a.removeAccount;

  return (
    <div className="flex min-h-[56px] items-center gap-3 border-t border-border py-2 pe-2.5 ps-4">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-[var(--app-subtle)] text-xs font-semibold uppercase text-[var(--app-fg2)]">
        {account.login[0]}
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="truncate text-[13px] font-medium text-foreground">{account.login}</span>
          {account.isDefault && <Pill>{defaultLabel}</Pill>}
          {account.needsReauth && <Pill tone="danger">{a.needsReauth}</Pill>}
        </div>
        <span className="truncate text-xs text-[var(--app-fg2)]">{account.needsReauth ? a.xaiReauthNote : meta}</span>
      </div>

      {account.needsReauth ? (
        canReauth && (
          <Btn compact onClick={onReauth} className="hidden sm:inline-flex">
            {a.reauth}
          </Btn>
        )
      ) : (
        <>
          <div className="hidden w-[212px] shrink-0 flex-col gap-0.5 md:flex">
            {account.noSubscription && <span className="text-end text-xs text-[var(--app-fg2)]">{a.kimiNoSubscription}</span>}
            {account.quota.map((quota) => (
              <div key={quota.tier} className="flex h-[18px] items-center gap-2 text-xs">
                <span className="min-w-[52px] shrink-0 whitespace-nowrap text-[var(--app-fg2)]">{a[quota.tier]}</span>
                <span className="relative h-1 min-w-[24px] flex-1 rounded-full bg-[var(--app-chart-grid)]">
                  <span
                    className={cn('absolute inset-y-0 start-0 rounded-full', QUOTA_TONE_FILL[quotaTone(quota.left)])}
                    style={{ width: `${quota.left}%` }}
                  />
                </span>
                <span className={cn('min-w-14 shrink-0 whitespace-nowrap text-end tabular-nums', QUOTA_TONE_TEXT[quotaTone(quota.left)])}>
                  {quota.left === 0 ? a.usedUp : fill(a.quotaLeft, { value: quota.left })}
                </span>
              </div>
            ))}
            {account.resetCredits && <ResetCreditsRow groups={account.resetCredits} />}
            {account.credits && <CreditsRow balance={account.credits} />}
            {account.wallet && <WalletRows wallet={account.wallet} />}
            {account.points && <PointsRow points={account.points} />}
          </div>
          <div className="hidden w-[84px] shrink-0 items-center justify-end gap-0.5 text-xs text-[var(--app-fg3)] sm:flex">
            <span className="truncate">
              {refreshing ? a.updating : checked === 0 ? p.common.justNow : fill(p.common.minutesAgo, { count: checked })}
            </span>
            <button
              type="button"
              onClick={refresh}
              aria-label={a.refresh}
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[var(--app-fg2)] hover:bg-[var(--app-subtle)]"
            >
              <RefreshCw className={cn('h-[13px] w-[13px]', refreshing && 'animate-spin')} strokeWidth={1.5} />
            </button>
          </div>
        </>
      )}

      <MoreMenu
        label={t.demo.window.more}
        width="w-[176px]"
        items={[
          ...(canSetDefault ? [{ label: setDefaultLabel, onSelect: onSetDefault }] : []),
          ...(canReauth ? [{ label: a.reauth, onSelect: onReauth }] : []),
          { label: removeLabel, danger: true, onSelect: onRemove },
        ]}
      />
    </div>
  );
}

/** Kimi asks for the sign-in region first (KimiAccountLogin). */
function KimiChooser({ onCancel, onLogin }: { onCancel: () => void; onLogin: () => void }) {
  const { t } = useLanguage();
  const p = t.demo.window.pages;
  const a = p.auth;
  const [region, setRegion] = useState<'mainland-cn' | 'global'>('mainland-cn');
  return (
    <div className="mx-3 mb-3 flex flex-col gap-2.5 rounded-lg border border-border px-3.5 py-3">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-[13px] text-[var(--app-fg2)]">{a.kimiRegion}</span>
        <Segmented
          small
          layoutId="demo-kimi-region"
          value={region}
          onChange={setRegion}
          items={[
            { id: 'mainland-cn', label: a.kimiMainland },
            { id: 'global', label: a.kimiGlobal },
          ]}
        />
      </div>
      <div className="flex justify-end gap-2">
        <Btn compact onClick={onCancel}>
          {p.common.cancel}
        </Btn>
        <Btn compact variant="solid" onClick={onLogin}>
          {a.kimiSignIn}
        </Btn>
      </div>
    </div>
  );
}

function CopilotChooser({ onCancel, onLogin }: { onCancel: () => void; onLogin: () => void }) {
  const { t } = useLanguage();
  const p = t.demo.window.pages;
  const a = p.auth;
  const [deployment, setDeployment] = useState<'com' | 'enterprise'>('com');
  return (
    <div className="mx-3 mb-3 flex flex-col gap-3 rounded-lg border border-border px-3.5 py-3">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-[13px] text-[var(--app-fg2)]">{a.deploymentType}</span>
        <Segmented
          small
          layoutId="demo-copilot-deployment"
          value={deployment}
          onChange={setDeployment}
          items={[
            { id: 'com', label: 'GitHub.com' },
            { id: 'enterprise', label: 'GitHub Enterprise Server' },
          ]}
        />
      </div>
      {deployment === 'enterprise' && (
        <label className="flex flex-wrap items-center gap-3 text-[13px] text-[var(--app-fg2)]">
          {a.enterpriseDomain}
          <input
            placeholder={a.enterprisePlaceholder}
            className="h-8 w-[260px] max-w-full rounded-md border border-[var(--app-border-strong)] bg-[var(--app-surface)] px-2.5 text-[13px] text-foreground outline-none placeholder:text-[var(--app-fg3)] focus:border-[var(--app-action)]"
          />
        </label>
      )}
      <div className="flex justify-end gap-2">
        <Btn compact onClick={onCancel}>
          {p.common.cancel}
        </Btn>
        <Btn compact variant="solid" onClick={onLogin}>
          {a.loginWithGitHub}
        </Btn>
      </div>
    </div>
  );
}

/** 1 Credit = $0.04 at API prices (cc-switch quotaRules.ts CODEX_USD_PER_CREDIT). */
const USD_PER_CREDIT = 0.04;
const QUOTA_ROW = 'flex h-[18px] items-center gap-2 text-xs';

/**
 * ChatGPT's saved limit resets (cc-switch AccountQuota + QuotaBreakdown): the row shows the
 * earliest expiry; with more than one reset the whole row opens the per-day list.
 */
function ResetCreditsRow({ groups }: { groups: NonNullable<SampleAccount['resetCredits']> }) {
  const { t, language } = useLanguage();
  const a = t.demo.window.pages.auth;
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLButtonElement>(null);
  const count = groups.reduce((sum, group) => sum + group.count, 0);
  const soon = groups[0].expiringSoon;
  const value = fill(a.resetValue, { count });
  const cells = (
    <>
      <span className="min-w-[52px] shrink-0 whitespace-nowrap text-[var(--app-fg2)]">{a.resetLabel}</span>
      <span className="flex min-w-0 flex-1 items-center gap-0.5 text-[var(--app-fg3)]">
        <span className="truncate">{fill(a.resetExpiresOn, { date: groups[0].date[language] })}</span>
        {count > 1 && <ChevronDown className={cn('h-3 w-3 shrink-0 transition-transform', open && 'rotate-180')} strokeWidth={1.5} />}
      </span>
      <span className={cn('w-14 shrink-0 whitespace-nowrap text-end tabular-nums', soon ? 'text-[var(--app-warning-text)]' : 'text-foreground')}>
        {value}
      </span>
    </>
  );

  // A single reset is already spelled out in the row; nothing to open.
  if (count === 1) return <div className={QUOTA_ROW}>{cells}</div>;

  return (
    <>
      <button
        ref={anchor}
        type="button"
        aria-label={fill(a.resetShowAll, { count })}
        onClick={() => setOpen((current) => !current)}
        className={cn(QUOTA_ROW, '-mx-1 rounded-md px-1 text-start transition-colors hover:bg-[var(--app-subtle)]', open && 'bg-[var(--app-subtle)]')}
      >
        {cells}
      </button>
      <Floating anchor={anchor} open={open} onClose={() => setOpen(false)} align="start" className="w-[236px] p-3">
        <div className="mb-2 flex items-baseline justify-between gap-3 text-xs">
          <span className="font-medium text-foreground">{a.resetTitle}</span>
          <span className="whitespace-nowrap tabular-nums text-[var(--app-fg2)]">{value}</span>
        </div>
        <ul className="flex flex-col gap-1 text-xs">
          {groups.map((group) => (
            <li key={group.date.en} className="flex items-center gap-2">
              <span className={cn('whitespace-nowrap', group.expiringSoon ? 'text-[var(--app-warning-text)]' : 'text-foreground')}>
                {group.date[language]}
              </span>
              <span className="min-w-0 flex-1 truncate text-[var(--app-fg3)]">{fill(a.resetInTime, { time: group.inTime })}</span>
              <span className="whitespace-nowrap text-end tabular-nums text-[var(--app-fg2)]">{fill(a.resetTimes, { count: group.count })}</span>
            </li>
          ))}
        </ul>
      </Floating>
    </>
  );
}

/** Codex Credits balance: the count where the bar would be, then the dollar figure last. */
function CreditsRow({ balance }: { balance: number }) {
  const { t, language } = useLanguage();
  const a = t.demo.window.pages.auth;
  const usd = Math.round(balance * USD_PER_CREDIT);
  return (
    <div className={QUOTA_ROW}>
      <span className="min-w-[52px] shrink-0 whitespace-nowrap text-[var(--app-fg2)]">{a.creditsLabel}</span>
      <span className="min-w-0 flex-1 truncate text-[var(--app-fg3)]">{new Intl.NumberFormat(language).format(balance)}</span>
      <span className="w-14 shrink-0 whitespace-nowrap text-end tabular-nums text-foreground">{fill(a.creditsUsd, { usd: `$${usd}` })}</span>
    </div>
  );
}

/** DeepSeek's wallet in place of quota bars (DshBalance): balance, then the bonus under it. */
function WalletRows({ wallet }: { wallet: NonNullable<SampleAccount['wallet']> }) {
  const { t } = useLanguage();
  const a = t.demo.window.pages.auth;
  return (
    <>
      <span className="text-end text-xs tabular-nums text-foreground">{fill(a.dshBalance, { amount: wallet.balance })}</span>
      {wallet.bonus && (
        <span className="text-end text-xs tabular-nums text-[var(--app-fg2)]">{fill(a.dshBonus, { amount: wallet.bonus })}</span>
      )}
    </>
  );
}

/** WorkBuddy credits: a bar like the quota rows, with the count left of the plan's total. */
function PointsRow({ points }: { points: NonNullable<SampleAccount['points']> }) {
  const { t, language } = useLanguage();
  const a = t.demo.window.pages.auth;
  const left = Math.round((points.remaining / points.total) * 100);
  const number = new Intl.NumberFormat(language);
  return (
    <div className={QUOTA_ROW}>
      <span className="min-w-[52px] shrink-0 whitespace-nowrap text-[var(--app-fg2)]">{a.workbuddyCredits}</span>
      <span className="relative h-1 min-w-[24px] flex-1 rounded-full bg-[var(--app-chart-grid)]">
        <span
          className={cn('absolute inset-y-0 start-0 rounded-full', QUOTA_TONE_FILL[quotaTone(left)])}
          style={{ width: `${left}%` }}
        />
      </span>
      <span className={cn('shrink-0 whitespace-nowrap text-end tabular-nums', QUOTA_TONE_TEXT[quotaTone(left)])}>
        {fill(a.workbuddyLeftOf, { remaining: number.format(points.remaining), total: number.format(points.total) })}
      </span>
    </div>
  );
}
