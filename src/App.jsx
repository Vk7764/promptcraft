import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Sparkles,
  Terminal,
  Send,
  Square,
  Copy,
  Check,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Sliders,
  Cpu,
  Zap,
  Brain,
  Trophy,
  MessageSquare,
  Code,
  X,
  Plus,
  Trash2,
  Bookmark,
  RotateCcw,
  ChevronRight,
  Layers,
  Bot,
  User,
  CheckCircle2,
  Wand2,
  BarChart3,
  FileCode2,
  ArrowUpRight
} from 'lucide-react';

// ============================================================================
// 1. STUDIO THEME TOKENS & DESIGN SYSTEM
// ============================================================================
const THEMES = {
  obsidianDark: {
    id: 'obsidianDark',
    name: 'Obsidian Pro Dark',
    shortName: 'Obsidian Dark',
    icon: Moon,
    isDark: true,
    bg: '#090A0F',
    surface: '#11131C',
    surfaceAlt: '#171A26',
    surfaceElevated: '#1D2130',
    border: '#222638',
    borderStrong: '#323852',
    ink: '#F8FAFC',
    inkMuted: '#94A3B8',
    inkSubtle: '#64748B',
    primary: '#6366F1',
    primaryHover: '#4F46E5',
    primarySoft: 'rgba(99, 102, 241, 0.16)',
    primaryText: '#FFFFFF',
    emerald: '#10B981',
    emeraldSoft: 'rgba(16, 185, 129, 0.15)',
    amber: '#F59E0B',
    amberSoft: 'rgba(245, 158, 11, 0.15)',
    cyan: '#06B6D4',
    cyanSoft: 'rgba(6, 182, 212, 0.15)',
    codeBg: '#07080C',
  },
  cleanLight: {
    id: 'cleanLight',
    name: 'Clean Paper Light',
    shortName: 'Paper Light',
    icon: Sun,
    isDark: false,
    bg: '#F4F6FA',
    surface: '#FFFFFF',
    surfaceAlt: '#F8FAFC',
    surfaceElevated: '#F1F5F9',
    border: '#E2E8F0',
    borderStrong: '#CBD5E1',
    ink: '#0F172A',
    inkMuted: '#475569',
    inkSubtle: '#64748B',
    primary: '#2563EB',
    primaryHover: '#1D4ED8',
    primarySoft: '#EFF6FF',
    primaryText: '#FFFFFF',
    emerald: '#059669',
    emeraldSoft: '#ECFDF5',
    amber: '#D97706',
    amberSoft: '#FFFBEB',
    cyan: '#0284C7',
    cyanSoft: '#F0F9FF',
    codeBg: '#0F172A',
  },
  midnightIndigo: {
    id: 'midnightIndigo',
    name: 'Midnight Indigo',
    shortName: 'Midnight Indigo',
    icon: Sparkles,
    isDark: true,
    bg: '#0B0D1E',
    surface: '#131631',
    surfaceAlt: '#1A1E42',
    surfaceElevated: '#222754',
    border: '#2A3066',
    borderStrong: '#3C448C',
    ink: '#F1F5F9',
    inkMuted: '#A5B4FC',
    inkSubtle: '#818CF8',
    primary: '#8B5CF6',
    primaryHover: '#7C3AED',
    primarySoft: 'rgba(139, 92, 246, 0.2)',
    primaryText: '#FFFFFF',
    emerald: '#34D399',
    emeraldSoft: 'rgba(52, 211, 153, 0.16)',
    amber: '#FBBF24',
    amberSoft: 'rgba(251, 191, 36, 0.16)',
    cyan: '#38BDF8',
    cyanSoft: 'rgba(56, 189, 248, 0.16)',
    codeBg: '#080A17',
  },
};

const WIDGET_SWATCHES = [
  { name: 'Electric Indigo', hex: '#6366F1' },
  { name: 'Emerald Pulse', hex: '#10B981' },
  { name: 'Rose Coral', hex: '#F43F5E' },
  { name: 'Amber Gold', hex: '#F59E0B' },
  { name: 'Cyan Sky', hex: '#0EA5E9' },
];

// ============================================================================
// 2. PERSONA PRESETS & RICH CURATED RESPONSE KNOWLEDGE BASE
// ============================================================================
const PERSONAS = [
  {
    id: 'copywriter',
    name: 'SaaS UX Copywriter',
    badge: 'Conversion & Microcopy',
    icon: Wand2,
    systemPrompt:
      'You are an elite SaaS Product & UX Copywriter. Write crisp, high-converting, human-centric microcopy, onboarding flows, and pricing headlines. Avoid fluff, lead with clear user outcomes, and format structured recommendations.',
    quickPrompts: [
      'Write a high-converting hero headline & CTA for an AI workflow app',
      'Rewrite an empty-state screen to boost first-project activation',
      'Craft an upgrade nudge modal when a free user hits 80% quota',
      'Write 3 pricing tier taglines that anchor Pro as the best value',
    ],
  },
  {
    id: 'architect',
    name: 'React Code Architect',
    badge: 'Frontend Systems',
    icon: Code,
    systemPrompt:
      'You are a Principal React & TypeScript Architect. Design zero-dependency, accessible, high-performance UI patterns with clean hooks, deterministic state transitions, and crisp Tailwind CSS.',
    quickPrompts: [
      'Build a custom useStreamingText hook with abort & speed metrics',
      'Architect an optimistic UI mutation pattern with rollback',
      'Create an accessible keyboard-navigable command palette hook',
      'Optimize a high-frequency real-time telemetry list without re-renders',
    ],
  },
  {
    id: 'roaster',
    name: 'Startup Pitch Roaster',
    badge: 'YC Partner Critique',
    icon: Zap,
    systemPrompt:
      'You are a razor-sharp Seed & Series A Startup Partner. Audit positioning, defensibility, ICP clarity, and go-to-market wedge. Be constructively ruthless, specific, and actionable.',
    quickPrompts: [
      'Roast our pitch: "We are an AI copilot that helps teams work 10x faster"',
      'Stress-test a $29/mo PLG SaaS motion targeting enterprise legal teams',
      'Identify the #1 retention risk in AI wrapper products & how to fix it',
      'Turn a generic feature list into an undeniable category-creation wedge',
    ],
  },
  {
    id: 'analyst',
    name: 'SQL & Data Analyst',
    badge: 'Product Analytics',
    icon: BarChart3,
    systemPrompt:
      'You are a Staff Product Data Analyst. Write clean, index-friendly PostgreSQL queries using CTEs and window functions, and explain cohort retention, activation funnels, and NRR clearly.',
    quickPrompts: [
      'Write a PostgreSQL query for Day-1, Day-7, and Day-30 user retention',
      'Calculate Net Dollar Retention (NDR) across monthly subscription cohorts',
      'Build a funnel conversion SQL query from signup to paid activation',
      'Detect power-user activation threshold correlating with 90-day retention',
    ],
  },
];

// Curated structured responses mapped to quick prompts + intelligent fallback builder
const CURATED_RESPONSES = {
  'Write a high-converting hero headline & CTA for an AI workflow app': {
    summary:
      'Shift the value proposition from "AI automation" (feature) to eliminating repetitive operational handoffs within 60 seconds of signup (outcome).',
    bullets: [
      'Lead with a concrete time-to-value promise in the H1 rather than abstract AI buzzwords.',
      'Pair the primary CTA with a friction-reducing micro-label ("No credit card • Live sandbox in 30s").',
      'Use social proof directly beneath the fold anchored to measurable hours saved per week.',
    ],
    snippetTitle: 'Hero Section Copy & Component Structure',
    snippetLang: 'tsx',
    snippetCode: `<section className="max-w-3xl mx-auto text-center space-y-5">
  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400">
    Trusted by 4,200+ fast-moving product teams
  </span>
  <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
    Turn messy cross-tool busywork into one-click autonomous workflows.
  </h1>
  <p className="text-base text-slate-400 max-w-xl mx-auto">
    Connect Slack, Linear, and Notion in 30 seconds. Automate triage, status updates, and customer follow-ups with human-in-the-loop control.
  </p>
  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
    <button className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-bold shadow-lg">
      Launch Free Workspace →
    </button>
    <span className="text-xs text-slate-500">Free forever for up to 500 runs/mo</span>
  </div>
</section>`,
    followUps: [
      'Write 3 A/B test variants of this headline for technical founders',
      'Create matching onboarding tooltip copy for Step 1',
      'Draft a 3-sentence product hunt launch tagline',
    ],
  },
  'Rewrite an empty-state screen to boost first-project activation': {
    summary:
      'High-performing empty states eliminate blank-canvas paralysis by offering a 1-click starter template alongside a clear primary creation action.',
    bullets: [
      'Replace passive "No projects found" labels with an encouraging action-oriented headline.',
      'Provide a single-click "Start with Sample Data" option so users experience the "Aha!" moment immediately.',
      'Keep secondary documentation links subtle so visual hierarchy stays locked on creation.',
    ],
    snippetTitle: 'Activation Empty-State Microcopy',
    snippetLang: 'json',
    snippetCode: `{
  "eyebrow": "WORKSPACE READY",
  "headline": "Create your first automated workflow in 45 seconds",
  "body": "Start from a blank canvas or clone our most popular Customer Triage template to see live results immediately.",
  "primaryCta": "+ Create Blank Workflow",
  "secondaryCta": "Clone Sample Template (1-Click)"
}`,
    followUps: [
      'Write the celebratory toast message after they run their first workflow',
      'Design a 3-step onboarding checklist progress bar',
      'Write re-engagement microcopy if they stall after 24 hours',
    ],
  },
  'Craft an upgrade nudge modal when a free user hits 80% quota': {
    summary:
      'Frame the 80% usage threshold as a milestone of momentum rather than a punitive paywall, highlighting uninterrupted continuity.',
    bullets: [
      'Celebrate the exact value generated so far (e.g., "You automated 400 tasks this month!").',
      'Show a visual progress meter at 80% so the limit feels transparent and predictable.',
      'Offer an instant 14-day Pro trial or prorated upgrade with zero workflow downtime.',
    ],
    snippetTitle: 'Quota Milestone Upgrade Banner Copy',
    snippetLang: 'tsx',
    snippetCode: `<div className="p-5 rounded-2xl border border-amber-500/30 bg-amber-500/10">
  <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
    80% of Monthly Runs Used (400 / 500)
  </p>
  <h3 className="text-lg font-bold mt-1">
    Your automations are flying — keep them running uninterrupted
  </h3>
  <p className="text-sm text-slate-300 mt-1">
    Upgrade to Pro for 10,000 monthly runs, priority webhook speed, and team seats.
  </p>
  <button className="mt-4 px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm">
    Unlock Pro Quota ($29/mo)
  </button>
</div>`,
    followUps: [
      'Write the 100% hard-limit graceful fallback state',
      'Draft an annual-billing discount toggle subtext',
      'Write an in-app notification for workspace admins',
    ],
  },
  'Write 3 pricing tier taglines that anchor Pro as the best value': {
    summary:
      'Effective SaaS tier taglines segment buyers by organizational maturity while framing the middle Pro tier as the natural default for growing teams.',
    bullets: [
      'Starter ($19/mo): "For solo builders validating core workflows."',
      'Pro ($49/mo — Most Popular): "For scaling teams that need speed, collaboration, and zero limits."',
      'Scale ($149/mo): "For multi-team organizations requiring SSO, audit logs, and dedicated SLAs."',
    ],
    snippetTitle: 'Tier Positioning Matrix',
    snippetLang: 'markdown',
    snippetCode: `| Tier | Price | Target Buyer | Conversion Hook |
| :--- | :--- | :--- | :--- |
| **Starter** | $19/mo | Solo Creators | "Everything to launch your first workflow" |
| **Pro ★** | $49/mo | Growing Teams | "Unlimited runs + shared team libraries" |
| **Scale** | $149/mo | Enterprise | "SAML SSO, SOC2 reports & custom rate limits" |`,
    followUps: [
      'Write FAQ answers addressing "Can I switch plans anytime?"',
      'Generate annual savings badge copy',
      'Create a comparison table callout for Enterprise security',
    ],
  },
  'Build a custom useStreamingText hook with abort & speed metrics': {
    summary:
      'Use a ref-backed interval or ReadableStream reader paired with AbortController and performance.now() to compute accurate TTFT and live tokens/sec without stale closures.',
    bullets: [
      'Track startTimeRef before dispatch to capture exact Time-To-First-Token (TTFT) in milliseconds.',
      'Calculate tokens/sec using rolling character-to-token estimation (~4 chars/token) divided by elapsed stream seconds.',
      'Always expose an abort() method and clean up active timers/readers on component unmount.',
    ],
    snippetTitle: 'useStreamingText.ts',
    snippetLang: 'typescript',
    snippetCode: `import { useState, useRef, useCallback, useEffect } from 'react';

export function useStreamingText() {
  const [text, setText] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [metrics, setMetrics] = useState({ ttftMs: 0, tokPerSec: 0, tokens: 0 });
  const timerRef = useRef<number | null>(null);

  const stop = useCallback(() => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = null;
    setIsStreaming(false);
  }, []);

  const stream = useCallback((fullContent: string, ttft = 42) => {
    stop();
    setText('');
    setIsStreaming(true);
    const t0 = performance.now();

    window.setTimeout(() => {
      const ttftMs = Math.round(performance.now() - t0);
      const streamStart = performance.now();
      let cursor = 0;

      timerRef.current = window.setInterval(() => {
        cursor = Math.min(fullContent.length, cursor + 6);
        const slice = fullContent.slice(0, cursor);
        const elapsedSec = Math.max(0.05, (performance.now() - streamStart) / 1000);
        const tokens = Math.max(1, Math.round(slice.length / 4));

        setText(slice);
        setMetrics({ ttftMs, tokens, tokPerSec: Math.round(tokens / elapsedSec) });

        if (cursor >= fullContent.length) stop();
      }, 22);
    }, ttft);
  }, [stop]);

  useEffect(() => stop, [stop]);
  return { text, isStreaming, metrics, stream, stop };
}`,
    followUps: [
      'Add auto-scroll lock detection so users can scroll up mid-stream',
      'Show how to parse fenced code blocks incrementally while streaming',
      'Add exponential backoff retry handling for SSE streams',
    ],
  },
  'Architect an optimistic UI mutation pattern with rollback': {
    summary:
      'Snapshot previous state before applying the optimistic update, then either reconcile with server truth on success or cleanly restore the snapshot on failure.',
    bullets: [
      'Assign deterministic client-side IDs (e.g., crypto.randomUUID()) so list keys never flicker upon server confirmation.',
      'Store a rollback snapshot inside a ref or closure so concurrent mutations do not clobber unrelated state.',
      'Surface a non-blocking inline retry pill if the network request fails.',
    ],
    snippetTitle: 'useOptimisticList.ts',
    snippetLang: 'typescript',
    snippetCode: `const toggleItemOptimistic = async (id: string) => {
  const previousSnapshot = items;
  setItems((curr) =>
    curr.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
  );

  try {
    await api.patchItem(id);
  } catch (err) {
    setItems(previousSnapshot); // Instant deterministic rollback
    setToast('Sync failed — reverted change');
  }
};`,
    followUps: [
      'Extend this pattern to support queued offline mutations',
      'Add subtle visual pending indicators for unconfirmed items',
      'Write unit tests covering race-condition rollbacks',
    ],
  },
  'Create an accessible keyboard-navigable command palette hook': {
    summary:
      'Bind a global Cmd/Ctrl+K listener, trap focus inside the modal dialog, and manage active index wrapping with ArrowUp, ArrowDown, and Enter.',
    bullets: [
      'Reset activeIndex to 0 whenever the filtered search query changes so Enter always executes the top match.',
      'Use aria-activedescendant on the search input rather than moving DOM focus away from typing.',
      'Support Escape to clear the query first, and close the palette on a second press.',
    ],
    snippetTitle: 'useCommandPalette.ts',
    snippetLang: 'typescript',
    snippetCode: `useEffect(() => {
  const onKeyDown = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      setIsOpen((prev) => !prev);
    }
  };
  window.addEventListener('keydown', onKeyDown);
  return () => window.removeEventListener('keydown', onKeyDown);
}, []);`,
    followUps: [
      'Add fuzzy subsequence highlighting for matched characters',
      'Include recent commands persistence in localStorage',
      'Add ARIA live-region announcements for screen readers',
    ],
  },
  'Optimize a high-frequency real-time telemetry list without re-renders': {
    summary:
      'Decouple incoming WebSocket/tick ingestion from React render cycles by buffering updates in a ref and flushing to state on a 60fps requestAnimationFrame cadence.',
    bullets: [
      'Never call setState inside a raw socket message handler firing >30 times per second.',
      'Use CSS tabular-nums on numeric telemetry columns to prevent layout thrashing.',
      'Memoize row components with primitive props so unchanged rows skip reconciliation.',
    ],
    snippetTitle: 'Buffered Telemetry Ingestion',
    snippetLang: 'typescript',
    snippetCode: `const bufferRef = useRef<MetricTick[]>([]);

const onIncomingTick = (tick: MetricTick) => {
  bufferRef.current.push(tick);
};

useEffect(() => {
  const id = window.setInterval(() => {
    if (bufferRef.current.length === 0) return;
    const batch = bufferRef.current.splice(0);
    setEvents((prev) => [...batch.reverse(), ...prev].slice(0, 100));
  }, 100); // Smooth 10Hz UI flush
  return () => window.clearInterval(id);
}, []);`,
    followUps: [
      'Add a ring-buffer circular array for zero-GC memory stability',
      'Implement pause-on-hover so operators can inspect rows',
      'Show how to render sparklines on HTML5 Canvas',
    ],
  },
  'Roast our pitch: "We are an AI copilot that helps teams work 10x faster"': {
    summary:
      'Verdict: Indistinguishable from 4,000 other landing pages. "Teams" is not an ICP, and "10x faster" is an unprovable cliché investors immediately tune out.',
    bullets: [
      'Specify the exact persona and hair-on-fire workflow (e.g., "Revenue Ops teams reconciling HubSpot & Stripe").',
      'Replace "10x faster" with a verifiable workflow compression metric (e.g., "Cut month-end close from 4 days to 45 minutes").',
      'Name your proprietary data moat—why does your copilot improve after 30 days of usage compared to raw ChatGPT?',
    ],
    snippetTitle: 'Before vs. After Investor Positioning',
    snippetLang: 'markdown',
    snippetCode: `❌ WEAK: "We are an AI copilot that helps teams work 10x faster."

✅ SHARP: "Autonomous RevOps agent for B2B SaaS finance teams—reconciling Stripe invoices, usage logs, and HubSpot renewals in 15 minutes instead of 4 days."`,
    followUps: [
      'Write a 3-slide Seed deck narrative arc around this sharpened wedge',
      'Identify the top 3 skeptical questions a Tier-1 VC will ask next',
      'Draft a cold outbound email to VP of Finance prospects',
    ],
  },
  'Stress-test a $29/mo PLG SaaS motion targeting enterprise legal teams': {
    summary:
      'Channel mismatch alert: $29/mo self-serve PLG collides head-on with enterprise legal procurement, InfoSec reviews, and zero-tolerance compliance.',
    bullets: [
      'Enterprise legal counsel cannot swipe a credit card for sensitive contract data without SOC2 Type II & DPA sign-off.',
      'At $29/mo ($348 ACV), a single security questionnaire destroys your unit economics.',
      'Either pivot upmarket to $18k–$36k annual team contracts OR target solo boutique attorneys with self-serve PLG.',
    ],
    snippetTitle: 'Unit Economics Reality Check',
    snippetLang: 'markdown',
    snippetCode: `- Current Price: $29/mo ($348/yr ACV)
- Typical Enterprise Legal Sales Cycle: 45–90 days + InfoSec review
- Fix: Introduce a $499/mo "Legal Team Pod" (5 seats + Zero-Data-Retention BAA/DPA) to support high-touch onboarding.`,
    followUps: [
      'Design a 3-tier enterprise pricing ladder for Legal Ops',
      'Write the security & zero-data-retention trust banner copy',
      'Model CAC payback at $6,000 ACV vs $348 ACV',
    ],
  },
  'Identify the #1 retention risk in AI wrapper products & how to fix it': {
    summary:
      'The #1 churn driver is "Prompt Fatigue": forcing users to write clever prompts from scratch every session instead of embedding AI into repeatable state.',
    bullets: [
      'Users churn once novelty fades if they have to re-explain context on every single run.',
      'Embed persistent workspace memory, saved templates, and structured output cards rather than a bare chat box.',
      'Create system-of-record lock-in by storing approved outputs, version history, and team workflows.',
    ],
    snippetTitle: 'Retention Moat Checklist',
    snippetLang: 'markdown',
    snippetCode: `1. Context Persistence -> Auto-inject brand voice, schema, or repo rules
2. One-Click Recipes   -> Replace blank prompts with parameterized workflows
3. Structured Output   -> Export directly to JSX, SQL, CSV, or Slack`,
    followUps: [
      'Design a workspace memory schema that boosts Day-30 retention',
      'Write an onboarding prompt recipe selector',
      'Suggest 3 telemetry metrics to track AI product stickiness',
    ],
  },
  'Turn a generic feature list into an undeniable category-creation wedge': {
    summary:
      'Stop selling a Swiss Army knife of 12 AI tools. Wedge into one high-frequency daily pain point, win the workflow, and expand horizontally.',
    bullets: [
      'Pick the single workflow that happens daily and has immediate budget visibility.',
      'Name the old painful status quo ("Spreadsheet Triage") so your product becomes the obvious modern standard.',
      'Make the output shareable externally so every artifact acts as viral distribution.',
    ],
    snippetTitle: 'Wedge Positioning Formula',
    snippetLang: 'markdown',
    snippetCode: `For [Specific Role] who struggle with [Daily Painful Bottleneck],
[Product Name] is the [New Category] that [Quantified Transformation]—without [Legacy Friction].`,
    followUps: [
      'Generate 3 category names for an AI UX prototyping studio',
      'Write a viral "Powered by" footer badge for shared artifacts',
      'Draft a founder manifesto tweet thread',
    ],
  },
  'Write a PostgreSQL query for Day-1, Day-7, and Day-30 user retention': {
    summary:
      'Group users by their signup cohort date, join against distinct activity dates, and compute exact retention percentages using conditional aggregation.',
    bullets: [
      'Normalize all timestamps to UTC dates via DATE_TRUNC(\'day\', ...) to avoid timezone boundary drift.',
      'Filter cohort maturity (e.g., CURRENT_DATE - cohort_date >= 30) so immature cohorts do not artificially depress Day-30 rates.',
      'Index (user_id, created_at) on your events table for sub-100ms execution.',
    ],
    snippetTitle: 'cohort_retention.sql',
    snippetLang: 'sql',
    snippetCode: `WITH cohorts AS (
  SELECT
    id AS user_id,
    DATE_TRUNC('day', created_at)::date AS cohort_date
  FROM users
  WHERE created_at >= CURRENT_DATE - INTERVAL '60 days'
),
activity AS (
  SELECT DISTINCT
    user_id,
    DATE_TRUNC('day', occurred_at)::date AS active_date
  FROM product_events
)
SELECT
  c.cohort_date,
  COUNT(DISTINCT c.user_id) AS cohort_size,
  ROUND(100.0 * COUNT(DISTINCT CASE WHEN a.active_date = c.cohort_date + 1 THEN c.user_id END) / COUNT(DISTINCT c.user_id), 1) AS d1_pct,
  ROUND(100.0 * COUNT(DISTINCT CASE WHEN a.active_date = c.cohort_date + 7 THEN c.user_id END) / COUNT(DISTINCT c.user_id), 1) AS d7_pct,
  ROUND(100.0 * COUNT(DISTINCT CASE WHEN a.active_date = c.cohort_date + 30 THEN c.user_id END) / COUNT(DISTINCT c.user_id), 1) AS d30_pct
FROM cohorts c
LEFT JOIN activity a ON c.user_id = a.user_id
GROUP BY 1
ORDER BY 1 DESC;`,
    followUps: [
      'Modify this query to segment retention by acquisition channel',
      'Add a rolling 7-day average window function',
      'Write a query to find the exact activation event driving D30 retention',
    ],
  },
  'Calculate Net Dollar Retention (NDR) across monthly subscription cohorts': {
    summary:
      'Compare starting MRR from customers active 12 months ago against their current MRR today (including upgrades, downgrades, and churn, excluding new logos).',
    bullets: [
      'NDR > 100% proves your existing customer base grows organically even without new sales.',
      'Exclude customers acquired after the baseline month so expansion isn\'t masked by new acquisition.',
      'Separate contraction MRR from logo churn to diagnose pricing-tier friction.',
    ],
    snippetTitle: 'net_dollar_retention.sql',
    snippetLang: 'sql',
    snippetCode: `WITH baseline AS (
  SELECT customer_id, SUM(mrr_amount) AS start_mrr
  FROM monthly_subscriptions
  WHERE billing_month = DATE_TRUNC('month', CURRENT_DATE - INTERVAL '12 months')
  GROUP BY 1
),
current_period AS (
  SELECT customer_id, SUM(mrr_amount) AS end_mrr
  FROM monthly_subscriptions
  WHERE billing_month = DATE_TRUNC('month', CURRENT_DATE)
  GROUP BY 1
)
SELECT
  SUM(b.start_mrr) AS baseline_mrr,
  SUM(COALESCE(c.end_mrr, 0)) AS retained_and_expanded_mrr,
  ROUND(100.0 * SUM(COALESCE(c.end_mrr, 0)) / NULLIF(SUM(b.start_mrr), 0), 2) AS ndr_pct
FROM baseline b
LEFT JOIN current_period c ON b.customer_id = c.customer_id;`,
    followUps: [
      'Break down Gross Dollar Retention (GDR) vs Net Dollar Retention',
      'Identify the top 10 accounts with expansion MRR this quarter',
      'Write a churn-risk alert query for accounts dropping >30% usage',
    ],
  },
  'Build a funnel conversion SQL query from signup to paid activation': {
    summary:
      'Track each user\'s earliest timestamp per milestone step to enforce strict chronological progression across Signup → Workspace Created → First Run → Paid Plan.',
    bullets: [
      'Enforce step_2_at >= step_1_at so out-of-order backfilled events never inflate funnel rates.',
      'Compute both step-to-step conversion and overall top-of-funnel conversion.',
      'Measure median time-to-convert between steps to spot onboarding bottlenecks.',
    ],
    snippetTitle: 'activation_funnel.sql',
    snippetLang: 'sql',
    snippetCode: `WITH user_steps AS (
  SELECT
    u.id AS user_id,
    u.created_at AS signed_up_at,
    MIN(CASE WHEN e.event_name = 'workflow_created' THEN e.occurred_at END) AS created_at,
    MIN(CASE WHEN e.event_name = 'workflow_executed' THEN e.occurred_at END) AS activated_at,
    MIN(CASE WHEN e.event_name = 'subscription_started' THEN e.occurred_at END) AS paid_at
  FROM users u
  LEFT JOIN product_events e ON u.id = e.user_id
  GROUP BY 1, 2
)
SELECT
  COUNT(*) AS step1_signups,
  COUNT(created_at) AS step2_created,
  COUNT(activated_at) AS step3_activated,
  COUNT(paid_at) AS step4_paid,
  ROUND(100.0 * COUNT(paid_at) / NULLIF(COUNT(*), 0), 2) AS signup_to_paid_pct
FROM user_steps;`,
    followUps: [
      'Add median minutes between signup and first workflow execution',
      'Segment this funnel by Free vs. Google OAuth signup',
      'Find which template correlates with highest Step 3 → Step 4 conversion',
    ],
  },
  'Detect power-user activation threshold correlating with 90-day retention': {
    summary:
      'Bucket users by their first-7-day action count to pinpoint the inflection point (the "Magic Number") where 90-day retention jumps dramatically.',
    bullets: [
      'Compare 90-day retention across 1, 2, 3, 5, and 10+ first-week actions.',
      'The inflection point becomes your product team\'s North Star onboarding goal.',
      'Validate sample sizes per bucket to avoid small-N statistical noise.',
    ],
    snippetTitle: 'magic_number_correlation.sql',
    snippetLang: 'sql',
    snippetCode: `WITH week1_actions AS (
  SELECT
    u.id AS user_id,
    u.created_at,
    COUNT(e.id) AS actions_w1
  FROM users u
  LEFT JOIN product_events e
    ON u.id = e.user_id
    AND e.occurred_at BETWEEN u.created_at AND u.created_at + INTERVAL '7 days'
  WHERE u.created_at <= CURRENT_DATE - INTERVAL '90 days'
  GROUP BY 1, 2
)
SELECT
  LEAST(actions_w1, 10) AS week1_action_bucket,
  COUNT(*) AS users_in_bucket,
  ROUND(100.0 * AVG(CASE WHEN EXISTS (
    SELECT 1 FROM product_events r
    WHERE r.user_id = week1_actions.user_id
      AND r.occurred_at >= week1_actions.created_at + INTERVAL '90 days'
  ) THEN 1 ELSE 0 END), 1) AS retained_d90_pct
FROM week1_actions
GROUP BY 1
ORDER BY 1;`,
    followUps: [
      'Turn this magic number into a real-time onboarding progress bar',
      'Analyze which specific action carries the highest retention lift',
      'Write a weekly Slack digest query for activation rate changes',
    ],
  },
};

// Dynamic contextual generator for ANY custom user prompt
function synthesizeStructuredResponse(promptText, persona, temperature) {
  const exact = CURATED_RESPONSES[promptText.trim()];
  if (exact) return exact;

  const cleanTopic = promptText.trim().replace(/[?.!]+$/, '');
  const styleLabel =
    temperature >= 0.7
      ? 'high-leverage creative'
      : temperature <= 0.3
      ? 'deterministic, precision-engineered'
      : 'balanced, production-ready';

  if (persona.id === 'architect') {
    return {
      summary: `Here is a ${styleLabel} React architecture for "${cleanTopic}" built with clean state isolation, zero external dependencies, and predictable performance.`,
      bullets: [
        'Encapsulate side effects and cleanup inside a dedicated custom hook so UI components stay purely declarative.',
        'Use ref-backed caches for high-frequency updates to avoid unnecessary reconciliation cascades.',
        'Include explicit loading, error, and deterministic reset states for rock-solid UX.',
      ],
      snippetTitle: 'CustomComponentArchitecture.tsx',
      snippetLang: 'tsx',
      snippetCode: `import React, { useState, useCallback } from 'react';

// Generated for: ${cleanTopic}
export function FeatureModule() {
  const [status, setStatus] = useState<'idle' | 'running' | 'ready'>('idle');
  const [payload, setPayload] = useState<string>('');

  const execute = useCallback((input: string) => {
    setStatus('running');
    // Deterministic state transition
    setPayload(\`Processed: \${input.trim()}\`);
    setStatus('ready');
  }, []);

  return (
    <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/80 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase text-indigo-400">{status}</span>
        <button
          onClick={() => execute('${cleanTopic.slice(0, 36)}')}
          className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold"
        >
          Run Action
        </button>
      </div>
      {payload && <p className="text-sm text-slate-200">{payload}</p>}
    </div>
  );
}`,
      followUps: [
        `Add TypeScript generics & strict error boundaries to this implementation`,
        `Optimize keyboard accessibility and ARIA attributes`,
        `Write unit test cases covering edge-case inputs`,
      ],
    };
  }

  if (persona.id === 'roaster') {
    return {
      summary: `Candid partner take on "${cleanTopic}": the core instinct is promising, but buyers will hesitate unless you sharpen the immediate ROI proof and narrow your initial wedge.`,
      bullets: [
        'Cut abstract adjectives in half—anchor your opening claim to a specific dollar or hour metric.',
        'Show the interactive product magic within 15 seconds rather than hiding behind a "Book a Demo" wall.',
        'Make sure your pricing scales with customer value delivered rather than penalizing team adoption.',
      ],
      snippetTitle: 'Sharpened Positioning Rewrite',
      snippetLang: 'markdown',
      snippetCode: `### Strategic Audit: ${cleanTopic}
- **ICP Focus:** Narrow to the exact buyer who feels this pain weekly.
- **Proof Hook:** Replace generic speed claims with a live interactive sandbox.
- **Defensibility:** Capture workflow state so switching costs compound every week.`,
      followUps: [
        `Rewrite this into a 2-sentence elevator pitch for investors`,
        `Identify the biggest objection a buyer will raise on a sales call`,
        `Suggest a high-converting PLG wedge feature`,
      ],
    };
  }

  if (persona.id === 'analyst') {
    return {
      summary: `Structured analytical breakdown for "${cleanTopic}" using clean CTE pipelines, defensive null handling, and cohort-normalized metrics.`,
      bullets: [
        'Use Common Table Expressions (CTEs) to separate raw event deduplication from metric aggregation.',
        'Guard all division operations with NULLIF(..., 0) to guarantee zero runtime division errors.',
        'Segment outputs by user cohort or plan tier so blended averages do not mask underlying trends.',
      ],
      snippetTitle: 'analytics_query.sql',
      snippetLang: 'sql',
      snippetCode: `-- Analytical Query: ${cleanTopic}
WITH base_events AS (
  SELECT
    user_id,
    DATE_TRUNC('week', occurred_at)::date AS event_week,
    COUNT(*) AS action_count
  FROM product_events
  WHERE occurred_at >= CURRENT_DATE - INTERVAL '90 days'
  GROUP BY 1, 2
)
SELECT
  event_week,
  COUNT(DISTINCT user_id) AS active_users,
  ROUND(AVG(action_count), 2) AS avg_actions_per_user
FROM base_events
GROUP BY 1
ORDER BY 1 DESC;`,
      followUps: [
        `Add week-over-week percentage growth using LAG() window functions`,
        `Segment this output by Free vs. Pro subscription tier`,
        `Create an executive KPI summary definition for this metric`,
      ],
    };
  }

  // Default: SaaS UX Copywriter structured response
  return {
    summary: `Here is a ${styleLabel} UX & conversion copy blueprint for "${cleanTopic}" engineered to maximize clarity, trust, and immediate user action.`,
    bullets: [
      'Lead with the user\'s desired end-state in 8 words or fewer so the value lands before they scroll.',
      'Pair every primary CTA with risk-reversal microcopy that eliminates signup hesitation.',
      'Use scannable structural hierarchy (Eyebrow → Outcome Headline → Proof → Action).',
    ],
    snippetTitle: 'Structured UX Copy Block',
    snippetLang: 'tsx',
    snippetCode: `<div className="p-6 rounded-2xl border border-indigo-500/20 bg-slate-900 text-white space-y-3">
  <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-400">
    INSTANT WORKFLOW CLARITY
  </span>
  <h2 className="text-2xl font-black tracking-tight">
    ${cleanTopic.charAt(0).toUpperCase() + cleanTopic.slice(1)} — without the manual busywork.
  </h2>
  <p className="text-sm text-slate-300 leading-relaxed">
    Ship faster with guided AI workflows, real-time telemetry, and one-click templates built for modern product teams.
  </p>
  <button className="px-5 py-2.5 rounded-xl bg-indigo-600 font-bold text-sm">
    Try It Live Now →
  </button>
</div>`,
    followUps: [
      `Write 3 punchier microcopy variants for a mobile onboarding card`,
      `Draft matching tooltip guidance for first-time visitors`,
      `Create an email subject line & preview text for this launch`,
    ],
  };
}

// ============================================================================
// 3. TACTILE WEB AUDIO API MICRO-CHIME SYNTHESIZER
// ============================================================================
class PromptAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.lastTick = 0;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      this.ctx = new AudioCtx();
    } catch {
      this.ctx = null;
    }
  }

  setEnabled(val) {
    this.enabled = val;
  }

  playTick(pitch = 1.0) {
    if (!this.enabled) return;
    const nowMs = performance.now();
    if (nowMs - this.lastTick < 40) return;
    this.lastTick = nowMs;

    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(260, now + 0.018);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.02);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.022);
  }

  playStreamStart() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    [523.25, 783.99].forEach((freq, i) => {
      const start = now + i * 0.04;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.065, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0005, start + 0.16);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.18);
    });
  }

  playStreamComplete() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    [587.33, 880.0, 1174.66].forEach((freq, i) => {
      const start = now + i * 0.045;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.06, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0005, start + 0.24);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.26);
    });
  }

  dispose() {
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

// ============================================================================
// 4. CUSTOM SVG TERMINAL-SPARK STUDIO LOGO
// ============================================================================
function PromptCraftLogo({ primaryColor, emeraldColor }) {
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0">
      <rect x="2" y="2" width="36" height="36" rx="10" fill={primaryColor} />
      {/* Crisp Terminal Chevron >_ */}
      <path
        d="M 11 15 L 17 20 L 11 25"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="19"
        y1="25"
        x2="26"
        y2="25"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Four-Point AI Sparkle Star */}
      <path
        d="M 28.5 8 L 29.8 11.7 L 33.5 13 L 29.8 14.3 L 28.5 18 L 27.2 14.3 L 23.5 13 L 27.2 11.7 Z"
        fill={emeraldColor}
      />
    </svg>
  );
}

// ============================================================================
// 5. MAIN APPLICATION COMPONENT: PROMPTCRAFT STUDIO
// ============================================================================
export default function App() {
  const audioRef = useRef(null);
  if (!audioRef.current) {
    audioRef.current = new PromptAudioEngine();
  }

  // Persisted Theme & Audio State
  const [themeId, setThemeId] = useState(() => {
    try {
      const saved = localStorage.getItem('promptcraft_theme');
      return THEMES[saved] ? saved : 'obsidianDark';
    } catch {
      return 'obsidianDark';
    }
  });
  const theme = THEMES[themeId] || THEMES.obsidianDark;

  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      return localStorage.getItem('promptcraft_sound') !== 'false';
    } catch {
      return true;
    }
  });

  // Active Studio Mode Tab: 'playground' | 'arena' | 'widget'
  const [activeTab, setActiveTab] = useState('playground');

  // ==========================================================================
  // TAB 1 STATE: AI COPILOT PLAYGROUND
  // ==========================================================================
  const [selectedPersonaId, setSelectedPersonaId] = useState(() => {
    try {
      return localStorage.getItem('promptcraft_persona') || 'copywriter';
    } catch {
      return 'copywriter';
    }
  });

  const activePersona = useMemo(
    () => PERSONAS.find((p) => p.id === selectedPersonaId) || PERSONAS[0],
    [selectedPersonaId]
  );

  const [systemInstructions, setSystemInstructions] = useState(() => {
    try {
      return (
        localStorage.getItem('promptcraft_system_prompt') ||
        PERSONAS[0].systemPrompt
      );
    } catch {
      return PERSONAS[0].systemPrompt;
    }
  });

  const [temperature, setTemperature] = useState(() => {
    try {
      const val = parseFloat(localStorage.getItem('promptcraft_temp'));
      return Number.isFinite(val) ? val : 0.4;
    } catch {
      return 0.4;
    }
  });

  const [maxTokens, setMaxTokens] = useState(() => {
    try {
      const val = parseInt(localStorage.getItem('promptcraft_max_tokens'), 10);
      return Number.isFinite(val) ? val : 1024;
    } catch {
      return 1024;
    }
  });

  const [savedTemplates, setSavedTemplates] = useState(() => {
    try {
      const raw = localStorage.getItem('promptcraft_saved_templates');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {}
    return [
      {
        id: 'tpl-1',
        label: 'PLG Onboarding Checklist Copy',
        prompt: 'Rewrite an empty-state screen to boost first-project activation',
        personaId: 'copywriter',
      },
      {
        id: 'tpl-2',
        label: 'D1/D7/D30 Cohort SQL',
        prompt: 'Write a PostgreSQL query for Day-1, Day-7, and Day-30 user retention',
        personaId: 'analyst',
      },
    ];
  });

  const [messages, setMessages] = useState(() => [
    {
      id: 'welcome-msg',
      role: 'assistant',
      personaName: 'SaaS UX Copywriter',
      ttftMs: 38,
      tokPerSec: 124,
      tokenCount: 168,
      isStreaming: false,
      structured: CURATED_RESPONSES[
        'Write a high-converting hero headline & CTA for an AI workflow app'
      ],
      streamedCharCount: 99999,
    },
  ]);

  const [promptInput, setPromptInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState(null);
  const [copiedSnippetId, setCopiedSnippetId] = useState(null);
  const streamIntervalRef = useRef(null);
  const streamTimeoutRef = useRef(null);
  const chatEndRef = useRef(null);

  // ==========================================================================
  // TAB 2 STATE: SIDE-BY-SIDE MODEL ARENA
  // ==========================================================================
  const [arenaPrompt, setArenaPrompt] = useState(
    'Design a high-converting onboarding flow for an AI developer tool'
  );
  const [arenaStreaming, setArenaStreaming] = useState(false);
  const [arenaVotes, setArenaVotes] = useState(() => {
    try {
      const raw = localStorage.getItem('promptcraft_arena_votes');
      if (raw) return JSON.parse(raw);
    } catch {}
    return { flash: 14, pro: 19 };
  });
  const [votedSide, setVotedSide] = useState(null);

  const [arenaRun, setArenaRun] = useState({
    prompt: 'Design a high-converting onboarding flow for an AI developer tool',
    flash: {
      ttftMs: 28,
      tokPerSec: 168,
      tokens: 94,
      cost: '$0.0007',
      done: true,
      fullText: `1. Instant GitHub OAuth + Zero-Config Sandbox\nSkip API key forms on Screen 1. Drop developers straight into a pre-seeded interactive workspace with sample telemetry running.\n\n2. 3-Step Interactive Checklist\n• Connect first repository (15s)\n• Run your first AI prompt recipe (10s)\n• Export production JSX or webhook (5s)\n\n3. Value-First Paywall\nLet developers ship 3 complete workflows before asking for a credit card.`,
      displayedText: `1. Instant GitHub OAuth + Zero-Config Sandbox\nSkip API key forms on Screen 1. Drop developers straight into a pre-seeded interactive workspace with sample telemetry running.\n\n2. 3-Step Interactive Checklist\n• Connect first repository (15s)\n• Run your first AI prompt recipe (10s)\n• Export production JSX or webhook (5s)\n\n3. Value-First Paywall\nLet developers ship 3 complete workflows before asking for a credit card.`,
    },
    pro: {
      ttftMs: 142,
      tokPerSec: 82,
      tokens: 186,
      cost: '$0.0058',
      done: true,
      fullText: `ARCHITECTURAL ONBOARDING BLUEPRINT\n\nPhase 1: Time-to-First-Value (< 30 Seconds)\n• Progressive Disclosure: Defer organization billing, team invites, and webhook secrets until after the user executes their first live run.\n• Pre-Seeded State: Populate the canvas with a working reference pipeline so the user edits working code rather than facing a blank canvas.\n\nPhase 2: Activation Telemetry & Guardrails\n• Track 'first_artifact_exported' as your North Star activation event (correlates 3.4x with Day-30 retention).\n• Surface live latency (TTFT ms) and token cost meters so engineering leads trust production predictability.\n\nPhase 3: Natural Team Expansion Trigger\n• Prompt workspace sharing right after a successful export ("Share interactive preview link with your PM or designer").`,
      displayedText: `ARCHITECTURAL ONBOARDING BLUEPRINT\n\nPhase 1: Time-to-First-Value (< 30 Seconds)\n• Progressive Disclosure: Defer organization billing, team invites, and webhook secrets until after the user executes their first live run.\n• Pre-Seeded State: Populate the canvas with a working reference pipeline so the user edits working code rather than facing a blank canvas.\n\nPhase 2: Activation Telemetry & Guardrails\n• Track 'first_artifact_exported' as your North Star activation event (correlates 3.4x with Day-30 retention).\n• Surface live latency (TTFT ms) and token cost meters so engineering leads trust production predictability.\n\nPhase 3: Natural Team Expansion Trigger\n• Prompt workspace sharing right after a successful export ("Share interactive preview link with your PM or designer").`,
    },
  });
  const arenaTimersRef = useRef([]);

  // ==========================================================================
  // TAB 3 STATE: EMBEDDABLE AI WIDGET CUSTOMIZER
  // ==========================================================================
  const [widgetConfig, setWidgetConfig] = useState(() => {
    try {
      const saved = localStorage.getItem('promptcraft_widget_config');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.assistantName) return parsed;
      }
    } catch {}
    return {
      assistantName: 'Nova AI',
      subtitle: 'Product & Onboarding Copilot',
      welcomeGreeting:
        'Hi there! 👋 I’m Nova, your AI product guide. Ask me about setup, pricing, or API integrations!',
      accentColor: '#6366F1',
      position: 'bottom-right', // 'bottom-right' | 'bottom-left'
      starterQuestions: [
        'How fast can I integrate the SDK?',
        'What is included in the Pro plan?',
        'Do you offer SOC2 & SSO support?',
      ],
    };
  });

  const [newStarterQuestion, setNewStarterQuestion] = useState('');
  const [widgetOpen, setWidgetOpen] = useState(true);
  const [widgetMessages, setWidgetMessages] = useState([
    {
      id: 'w-init',
      role: 'assistant',
      text: 'Hi there! 👋 I’m Nova, your AI product guide. Ask me about setup, pricing, or API integrations!',
    },
  ]);
  const [widgetInput, setWidgetInput] = useState('');
  const [widgetTyping, setWidgetTyping] = useState(false);

  // Sync welcome greeting preview when user edits welcomeGreeting
  useEffect(() => {
    setWidgetMessages((prev) =>
      prev.map((m, idx) =>
        idx === 0 && m.role === 'assistant'
          ? { ...m, text: widgetConfig.welcomeGreeting }
          : m
      )
    );
  }, [widgetConfig.welcomeGreeting]);

  // Export Modal State
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [copiedExportJsx, setCopiedExportJsx] = useState(false);

  // ==========================================================================
  // PERSISTENCE & AUDIO SYNC EFFECTS
  // ==========================================================================
  useEffect(() => {
    audioRef.current.setEnabled(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    return () => {
      if (streamIntervalRef.current) clearInterval(streamIntervalRef.current);
      if (streamTimeoutRef.current) clearTimeout(streamTimeoutRef.current);
      arenaTimersRef.current.forEach((id) => clearInterval(id));
      if (audioRef.current) audioRef.current.dispose();
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('promptcraft_theme', themeId);
      localStorage.setItem('promptcraft_sound', String(soundEnabled));
      localStorage.setItem('promptcraft_persona', selectedPersonaId);
      localStorage.setItem('promptcraft_system_prompt', systemInstructions);
      localStorage.setItem('promptcraft_temp', String(temperature));
      localStorage.setItem('promptcraft_max_tokens', String(maxTokens));
      localStorage.setItem(
        'promptcraft_saved_templates',
        JSON.stringify(savedTemplates)
      );
      localStorage.setItem(
        'promptcraft_widget_config',
        JSON.stringify(widgetConfig)
      );
      localStorage.setItem(
        'promptcraft_arena_votes',
        JSON.stringify(arenaVotes)
      );
    } catch {}
  }, [
    themeId,
    soundEnabled,
    selectedPersonaId,
    systemInstructions,
    temperature,
    maxTokens,
    savedTemplates,
    widgetConfig,
    arenaVotes,
  ]);

  // ==========================================================================
  // LIVE TELEMETRY CALCULATIONS (LEFT SIDEBAR)
  // ==========================================================================
  const telemetry = useMemo(() => {
    const sysTokens = Math.max(12, Math.round(systemInstructions.length / 4));
    const historyTokens = messages.reduce(
      (acc, m) => acc + (m.tokenCount || 45),
      0
    );
    const estInputTokens = sysTokens + historyTokens;
    const estOutputTokens = Math.round(maxTokens * 0.42);
    const contextLimit = 128000;
    const contextPct = Math.min(
      100,
      Math.max(1, ((estInputTokens + estOutputTokens) / contextLimit) * 100)
    );
    // Realistic blended token pricing per 1K runs
    const costPer1kRuns = (
      (estInputTokens * 0.0015 + estOutputTokens * 0.0045) /
      1000
    ).toFixed(4);

    return {
      estInputTokens,
      estOutputTokens,
      contextPct,
      costPer1kRuns,
    };
  }, [systemInstructions, messages, maxTokens]);

  // ==========================================================================
  // TAB 1: SIMULATED TOKEN-BY-TOKEN STREAMING ENGINE
  // ==========================================================================
  const stopStreaming = useCallback(() => {
    if (streamTimeoutRef.current) {
      clearTimeout(streamTimeoutRef.current);
      streamTimeoutRef.current = null;
    }
    if (streamIntervalRef.current) {
      clearInterval(streamIntervalRef.current);
      streamIntervalRef.current = null;
    }
    setIsStreaming(false);
    setMessages((prev) =>
      prev.map((m) => (m.isStreaming ? { ...m, isStreaming: false } : m))
    );
  }, []);

  const handleSendPrompt = useCallback(
    (overrideText) => {
      const textToSend = (
        typeof overrideText === 'string' ? overrideText : promptInput
      ).trim();
      if (!textToSend || isStreaming) return;

      audioRef.current.playStreamStart();
      if (typeof overrideText !== 'string') {
        setPromptInput('');
      }

      const userMsgId = `u-${Date.now()}`;
      const assistantMsgId = `a-${Date.now() + 1}`;
      const structured = synthesizeStructuredResponse(
        textToSend,
        activePersona,
        temperature
      );

      // Total character budget across summary + bullets + snippet for smooth progressive reveal
      const totalChars =
        structured.summary.length +
        structured.bullets.join(' ').length +
        structured.snippetCode.length;
      const estimatedTotalTokens = Math.max(
        48,
        Math.min(maxTokens, Math.round(totalChars / 3.8))
      );

      const simulatedTtft = Math.round(34 + temperature * 26 + Math.random() * 14);

      setMessages((prev) => [
        ...prev,
        {
          id: userMsgId,
          role: 'user',
          text: textToSend,
          tokenCount: Math.max(6, Math.round(textToSend.length / 4)),
        },
        {
          id: assistantMsgId,
          role: 'assistant',
          personaName: activePersona.name,
          ttftMs: simulatedTtft,
          tokPerSec: 0,
          tokenCount: 0,
          isStreaming: true,
          structured,
          streamedCharCount: 0,
        },
      ]);

      setIsStreaming(true);

      streamTimeoutRef.current = setTimeout(() => {
        const streamStart = performance.now();
        let currentChars = 0;

        streamIntervalRef.current = setInterval(() => {
          // Adaptive chunk size so every response completes in ~1.2s - 2.0s crisply
          const step = Math.max(7, Math.ceil(totalChars / 52));
          currentChars = Math.min(totalChars, currentChars + step);
          const elapsedSec = Math.max(
            0.08,
            (performance.now() - streamStart) / 1000
          );
          const progressRatio = currentChars / Math.max(1, totalChars);
          const currentTokens = Math.max(
            1,
            Math.round(estimatedTotalTokens * progressRatio)
          );
          const liveTokPerSec = Math.min(
            185,
            Math.max(88, Math.round(currentTokens / elapsedSec))
          );

          const finished = currentChars >= totalChars;

          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId
                ? {
                    ...m,
                    streamedCharCount: currentChars,
                    tokenCount: currentTokens,
                    tokPerSec: liveTokPerSec,
                    isStreaming: !finished,
                  }
                : m
            )
          );

          if (finished) {
            clearInterval(streamIntervalRef.current);
            streamIntervalRef.current = null;
            setIsStreaming(false);
            audioRef.current.playStreamComplete();
          }
        }, 26);
      }, simulatedTtft);
    },
    [promptInput, isStreaming, activePersona, temperature, maxTokens]
  );

  // Auto-scroll chat canvas smoothly on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages.length]);

  const handleSelectPersona = (persona) => {
    audioRef.current.playTick(1.15);
    setSelectedPersonaId(persona.id);
    setSystemInstructions(persona.systemPrompt);
  };

  const handleSaveCurrentPrompt = () => {
    const trimmed = promptInput.trim();
    if (!trimmed) return;
    audioRef.current.playStreamComplete();
    const newTpl = {
      id: `tpl-${Date.now()}`,
      label: trimmed.length > 34 ? `${trimmed.slice(0, 34)}…` : trimmed,
      prompt: trimmed,
      personaId: selectedPersonaId,
    };
    setSavedTemplates((prev) => [newTpl, ...prev.slice(0, 7)]);
  };

  const handleCopyFullResponse = async (msg) => {
    audioRef.current.playTick(1.2);
    const s = msg.structured;
    const formatted = `${s.summary}\n\nKey Takeaways:\n${s.bullets
      .map((b) => `• ${b}`)
      .join('\n')}\n\n${s.snippetTitle}:\n${s.snippetCode}`;
    try {
      await navigator.clipboard.writeText(formatted);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = formatted;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedMsgId(msg.id);
    setTimeout(() => setCopiedMsgId(null), 1800);
  };

  const handleCopySnippet = async (msgId, codeText) => {
    audioRef.current.playTick(1.25);
    try {
      await navigator.clipboard.writeText(codeText);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = codeText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedSnippetId(msgId);
    setTimeout(() => setCopiedSnippetId(null), 1800);
  };

  // ==========================================================================
  // TAB 2: SIDE-BY-SIDE MODEL ARENA EXECUTION
  // ==========================================================================
  const handleRunArenaBattle = (customPrompt) => {
    const q = (typeof customPrompt === 'string' ? customPrompt : arenaPrompt).trim();
    if (!q || arenaStreaming) return;

    if (typeof customPrompt === 'string') {
      setArenaPrompt(customPrompt);
    }

    audioRef.current.playStreamStart();
    arenaTimersRef.current.forEach((id) => clearInterval(id));
    arenaTimersRef.current = [];
    setVotedSide(null);
    setArenaStreaming(true);

    const flashFull = `FAST EXECUTION SUMMARY (${q.slice(0, 48)})\n\n1. Immediate Action\nShip a focused, zero-friction entry point that proves value in under 20 seconds.\n\n2. Core Implementation\n• Strip optional fields from initial user setup\n• Pre-populate smart defaults based on workspace role\n• Surface real-time feedback pills on every action\n\n3. Bottom Line\nOptimized for sub-30ms response latency and crisp scannability.`;

    const proFull = `DEEP REASONING & STRUCTURED SPECIFICATION\nPrompt: "${q}"\n\n1. Architectural & UX Diagnosis\nMost teams over-index on surface polish while leaving state transitions and edge cases ambiguous. By anchoring the experience around progressive disclosure, users build immediate confidence without cognitive overload.\n\n2. Multi-Layer Execution Blueprint\n• Layer 1 (Activation): Provide 1-click starter templates paired with live telemetry feedback so first-time users succeed immediately.\n• Layer 2 (Reliability): Guard against latency spikes with optimistic UI updates, deterministic fallback states, and clear error recovery.\n• Layer 3 (Expansion): Design outputs as modular, exportable artifacts that naturally circulate across engineering and product teams.\n\n3. Verification Criteria\nMeasure Day-7 retention lift (+18% target) and median time-to-first-export (< 45 seconds).`;

    const flashTtft = 26 + Math.round(Math.random() * 10);
    const proTtft = 135 + Math.round(Math.random() * 25);

    setArenaRun({
      prompt: q,
      flash: {
        ttftMs: flashTtft,
        tokPerSec: 0,
        tokens: 0,
        cost: '$0.0007',
        done: false,
        fullText: flashFull,
        displayedText: '',
      },
      pro: {
        ttftMs: proTtft,
        tokPerSec: 0,
        tokens: 0,
        cost: '$0.0058',
        done: false,
        fullText: proFull,
        displayedText: '',
      },
    });

    let flashDone = false;
    let proDone = false;

    const checkBothDone = () => {
      if (flashDone && proDone) {
        setArenaStreaming(false);
        audioRef.current.playStreamComplete();
      }
    };

    // Fast Flash Stream (starts rapidly, high tok/s)
    setTimeout(() => {
      const t0 = performance.now();
      let idx = 0;
      const id = setInterval(() => {
        idx = Math.min(flashFull.length, idx + 12);
        const slice = flashFull.slice(0, idx);
        const elapsed = Math.max(0.05, (performance.now() - t0) / 1000);
        const tokens = Math.max(1, Math.round(slice.length / 4));
        const speed = Math.min(195, Math.max(145, Math.round(tokens / elapsed)));
        const done = idx >= flashFull.length;

        setArenaRun((prev) => ({
          ...prev,
          flash: {
            ...prev.flash,
            displayedText: slice,
            tokens,
            tokPerSec: speed,
            done,
          },
        }));

        if (done) {
          clearInterval(id);
          flashDone = true;
          checkBothDone();
        }
      }, 22);
      arenaTimersRef.current.push(id);
    }, flashTtft);

    // Deep Reasoning Pro Stream (longer TTFT, deliberate measured cadence)
    setTimeout(() => {
      const t0 = performance.now();
      let idx = 0;
      const id = setInterval(() => {
        idx = Math.min(proFull.length, idx + 9);
        const slice = proFull.slice(0, idx);
        const elapsed = Math.max(0.08, (performance.now() - t0) / 1000);
        const tokens = Math.max(1, Math.round(slice.length / 4));
        const speed = Math.min(96, Math.max(72, Math.round(tokens / elapsed)));
        const done = idx >= proFull.length;

        setArenaRun((prev) => ({
          ...prev,
          pro: {
            ...prev.pro,
            displayedText: slice,
            tokens,
            tokPerSec: speed,
            done,
          },
        }));

        if (done) {
          clearInterval(id);
          proDone = true;
          checkBothDone();
        }
      }, 34);
      arenaTimersRef.current.push(id);
    }, proTtft);
  };

  // ==========================================================================
  // TAB 3: LIVE EMBEDDABLE WIDGET MINI-CHAT SIMULATION
  // ==========================================================================
  const handleSendWidgetMessage = (questionText) => {
    const q = (typeof questionText === 'string' ? questionText : widgetInput).trim();
    if (!q || widgetTyping) return;

    audioRef.current.playTick(1.15);
    if (typeof questionText !== 'string') setWidgetInput('');

    setWidgetMessages((prev) => [
      ...prev,
      { id: `wu-${Date.now()}`, role: 'user', text: q },
    ]);
    setWidgetTyping(true);

    setTimeout(() => {
      const lower = q.toLowerCase();
      let reply = `Great question! With ${widgetConfig.assistantName}, teams typically launch their first automated workflow in under 5 minutes using our drop-in React & REST SDK.`;

      if (lower.includes('sdk') || lower.includes('integrate') || lower.includes('fast')) {
        reply =
          'You can drop our zero-dependency React widget into your app in 60 seconds—just paste the exported JSX snippet and connect your webhook endpoint!';
      } else if (lower.includes('pro') || lower.includes('plan') || lower.includes('pric')) {
        reply =
          'Our Pro plan ($49/mo) includes 10,000 monthly AI runs, custom brand theming, priority latency routing, and unlimited team seats.';
      } else if (lower.includes('soc2') || lower.includes('sso') || lower.includes('security')) {
        reply =
          'Yes! Enterprise & Scale workspaces include SOC2 Type II attestation, SAML 2.0 SSO, and zero-data-retention inference routing.';
      }

      setWidgetTyping(false);
      audioRef.current.playStreamComplete();
      setWidgetMessages((prev) => [
        ...prev,
        { id: `wa-${Date.now()}`, role: 'assistant', text: reply },
      ]);
    }, 520);
  };

  // ==========================================================================
  // EXPORT WIDGET JSX CODE GENERATOR
  // ==========================================================================
  const generatedWidgetJsx = useMemo(() => {
    const posClass =
      widgetConfig.position === 'bottom-left' ? 'left-5' : 'right-5';
    const startersJson = JSON.stringify(widgetConfig.starterQuestions, null, 2);

    return `import React, { useState } from 'react';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';

const STARTER_QUESTIONS = ${startersJson};

export function EmbeddedAICopilotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: ${JSON.stringify(widgetConfig.welcomeGreeting)},
    },
  ]);

  const handleSend = (textToSend) => {
    const query = (textToSend ?? input).trim();
    if (!query) return;
    if (!textToSend) setInput('');

    setMessages((prev) => [
      ...prev,
      { id: String(Date.now()), role: 'user', text: query },
      {
        id: String(Date.now() + 1),
        role: 'assistant',
        text: \`Thanks for asking about "\${query}". Our team and AI copilot are ready to help you get started!\`,
      },
    ]);
  };

  return (
    <div className="fixed bottom-5 ${posClass} z-50 font-sans">
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 rounded-2xl bg-slate-950 text-white border border-slate-800 shadow-2xl overflow-hidden">
          {/* Header */}
          <div
            className="px-4 py-3.5 flex items-center justify-between"
            style={{ backgroundColor: '${widgetConfig.accentColor}' }}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-sm font-bold leading-tight">
                  ${widgetConfig.assistantName}
                </div>
                <div className="text-[11px] text-white/85">
                  ${widgetConfig.subtitle}
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg hover:bg-black/20 transition-colors"
              aria-label="Close AI Copilot"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>

          {/* Messages */}
          <div className="p-4 space-y-3 max-h-72 overflow-y-auto bg-slate-900/70">
            {messages.map((m) => (
              <div
                key={m.id}
                className={\`text-xs leading-relaxed p-3 rounded-xl \${
                  m.role === 'user'
                    ? 'ml-8 text-white font-medium'
                    : 'mr-6 bg-slate-800 text-slate-100 border border-slate-700'
                }\`}
                style={
                  m.role === 'user'
                    ? { backgroundColor: '${widgetConfig.accentColor}' }
                    : undefined
                }
              >
                {m.text}
              </div>
            ))}

            {/* Starter Quick Questions */}
            <div className="pt-1 flex flex-wrap gap-1.5">
              {STARTER_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => handleSend(q)}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors text-left"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-2.5 bg-slate-950 border-t border-slate-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask ${widgetConfig.assistantName} anything..."
              className="flex-1 bg-slate-900 text-xs text-white px-3 py-2 rounded-xl border border-slate-800 outline-none"
            />
            <button
              type="submit"
              className="p-2 rounded-xl text-white transition-transform active:scale-95"
              style={{ backgroundColor: '${widgetConfig.accentColor}' }}
              aria-label="Send message"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Launcher Bubble */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        className="w-13 h-13 rounded-full shadow-xl flex items-center justify-center text-white transition-transform hover:scale-105 active:scale-95 ml-auto"
        style={{ backgroundColor: '${widgetConfig.accentColor}' }}
        aria-label="Toggle AI Copilot"
      >
        {isOpen ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
      </button>
    </div>
  );
}`;
  }, [widgetConfig]);

  const handleCopyExportJsx = async () => {
    audioRef.current.playStreamComplete();
    try {
      await navigator.clipboard.writeText(generatedWidgetJsx);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = generatedWidgetJsx;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedExportJsx(true);
    setTimeout(() => setCopiedExportJsx(false), 2000);
  };

  // Helper to progressively slice structured response fields while streaming
  const getStreamedSlices = (msg) => {
    const s = msg.structured;
    if (!msg.isStreaming) {
      return {
        summaryText: s.summary,
        visibleBullets: s.bullets,
        codeText: s.snippetCode,
        showFollowUps: true,
      };
    }

    let rem = msg.streamedCharCount;
    const summaryText = s.summary.slice(0, rem);
    rem = Math.max(0, rem - s.summary.length);

    const visibleBullets = [];
    for (const b of s.bullets) {
      if (rem <= 0) break;
      visibleBullets.push(b.slice(0, rem));
      rem = Math.max(0, rem - b.length);
    }

    const codeText = rem > 0 ? s.snippetCode.slice(0, rem) : '';
    return {
      summaryText,
      visibleBullets,
      codeText,
      showFollowUps: false,
    };
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col transition-colors duration-200"
      style={{
        backgroundColor: theme.bg,
        color: theme.ink,
        fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
      }}
    >
      {/* Embedded Typography, Tabular Numerals & Micro-Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;600;700&display=swap');

        .font-tabular {
          font-variant-numeric: tabular-nums;
        }
        .font-mono-code {
          font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
          font-variant-numeric: tabular-nums;
        }

        input[type='range'].studio-slider {
          -webkit-appearance: none;
          appearance: none;
          height: 5px;
          border-radius: 999px;
          outline: none;
          cursor: pointer;
        }
        input[type='range'].studio-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 15px;
          height: 15px;
          border-radius: 50%;
          background: var(--thumb-fill, #6366F1);
          border: 2px solid var(--thumb-ring, #11131C);
          box-shadow: 0 1px 4px rgba(0,0,0,0.35);
          cursor: pointer;
          transition: transform 0.12s ease;
        }
        input[type='range'].studio-slider::-webkit-slider-thumb:hover {
          transform: scale(1.18);
        }

        @keyframes pulseCursor {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.15; }
        }
        .stream-cursor {
          animation: pulseCursor 0.75s ease-in-out infinite;
        }

        @keyframes modalPop {
          0% { opacity: 0; transform: scale(0.96) translateY(8px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        .modal-pop {
          animation: modalPop 0.18s cubic-bezier(0.22, 1, 0.36, 1);
        }
      `}</style>

      {/* ====================================================================
          1. TOP STUDIO HEADER
         ==================================================================== */}
      <header
        className="sticky top-0 z-30 backdrop-blur-md border-b px-4 sm:px-6 py-3 transition-colors duration-200"
        style={{
          backgroundColor: theme.isDark
            ? 'rgba(17, 19, 28, 0.88)'
            : 'rgba(255, 255, 255, 0.92)',
          borderColor: theme.border,
        }}
      >
        <div className="max-w-[1460px] mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Brand Logo + Title + Badge */}
          <div className="flex items-center gap-3">
            <PromptCraftLogo
              primaryColor={theme.primary}
              emeraldColor={theme.emerald}
            />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-base sm:text-lg font-black tracking-tight leading-none">
                  PromptCraft Studio
                </h1>
                <span
                  className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full"
                  style={{
                    backgroundColor: theme.primarySoft,
                    color: theme.primary,
                  }}
                >
                  AI Product UX & Widget Lab
                </span>
              </div>
              <p
                className="text-[11px] font-medium hidden sm:block mt-0.5"
                style={{ color: theme.inkSubtle }}
              >
                Streaming Copilot Prototyping, Latency Arena & Embeddable Widget Builder
              </p>
            </div>
          </div>

          {/* Center: 3 Workspace Mode Tabs */}
          <nav
            className="flex items-center p-1 rounded-2xl border gap-1 overflow-x-auto max-w-full"
            style={{
              backgroundColor: theme.surfaceAlt,
              borderColor: theme.border,
            }}
            aria-label="Studio Mode Tabs"
          >
            {[
              {
                id: 'playground',
                label: 'AI Copilot Playground',
                shortLabel: 'Playground',
                icon: Terminal,
              },
              {
                id: 'arena',
                label: 'Side-by-Side Model Arena',
                shortLabel: 'Model Arena',
                icon: Layers,
              },
              {
                id: 'widget',
                label: 'Embeddable AI Widget Customizer',
                shortLabel: 'Widget Builder',
                icon: MessageSquare,
              },
            ].map((tab) => {
              const IconComp = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    audioRef.current.playTick(1.15);
                    setActiveTab(tab.id);
                  }}
                  style={{
                    backgroundColor: active ? theme.primary : 'transparent',
                    color: active ? theme.primaryText : theme.inkMuted,
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all active:scale-95 cursor-pointer"
                >
                  <IconComp className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden lg:inline">{tab.label}</span>
                  <span className="lg:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Theme Switcher, Sound Effects Toggle, Export Widget JSX */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Theme Switcher */}
            <div
              className="inline-flex items-center p-0.5 rounded-xl border"
              style={{
                backgroundColor: theme.surfaceAlt,
                borderColor: theme.border,
              }}
              role="group"
              aria-label="Studio Theme"
            >
              {Object.values(THEMES).map((t) => {
                const IconComp = t.icon;
                const active = themeId === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      audioRef.current.playTick(1.1);
                      setThemeId(t.id);
                    }}
                    style={{
                      backgroundColor: active ? theme.surface : 'transparent',
                      color: active ? theme.primary : theme.inkSubtle,
                      boxShadow: active ? '0 1px 2px rgba(0,0,0,0.12)' : 'none',
                    }}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer"
                    title={t.name}
                  >
                    <IconComp className="w-3.5 h-3.5" />
                    <span className="hidden xl:inline">{t.shortName}</span>
                  </button>
                );
              })}
            </div>

            {/* Sound Effects Toggle */}
            <button
              type="button"
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next) {
                  setTimeout(() => audioRef.current.playStreamComplete(), 20);
                }
              }}
              style={{
                backgroundColor: theme.surfaceAlt,
                borderColor: theme.border,
                color: soundEnabled ? theme.ink : theme.inkSubtle,
              }}
              className="p-2 rounded-xl border transition-transform active:scale-95 cursor-pointer"
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              title={soundEnabled ? 'Sound Effects On' : 'Sound Effects Muted'}
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>

            {/* Primary Export Widget JSX CTA */}
            <button
              type="button"
              onClick={() => {
                audioRef.current.playStreamStart();
                setIsExportModalOpen(true);
              }}
              style={{
                backgroundColor: theme.primary,
                color: theme.primaryText,
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold shadow-sm transition-all hover:brightness-110 active:scale-95 cursor-pointer"
            >
              <FileCode2 className="w-4 h-4" />
              <span>Export Widget JSX</span>
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
          2. MAIN STUDIO WORKSPACE
         ==================================================================== */}
      <main className="flex-1 max-w-[1460px] w-full mx-auto px-4 sm:px-6 py-5 pb-12">
        {/* ==================================================================
            TAB 1: AI COPILOT PLAYGROUND (DEFAULT VIEW)
           ================================================================== */}
        {activeTab === 'playground' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT SYSTEM CONFIGURATION SIDEBAR (4 Cols) */}
            <aside
              className="lg:col-span-4 rounded-3xl p-5 border space-y-5"
              style={{
                backgroundColor: theme.surface,
                borderColor: theme.border,
              }}
            >
              {/* Persona / System Prompt Presets */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span
                    className="text-[11px] font-extrabold uppercase tracking-wider"
                    style={{ color: theme.inkSubtle }}
                  >
                    Persona / System Presets
                  </span>
                  <Sliders className="w-3.5 h-3.5" style={{ color: theme.primary }} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                  {PERSONAS.map((persona) => {
                    const IconComp = persona.icon;
                    const isSelected = selectedPersonaId === persona.id;
                    return (
                      <button
                        key={persona.id}
                        type="button"
                        onClick={() => handleSelectPersona(persona)}
                        style={{
                          backgroundColor: isSelected
                            ? theme.primarySoft
                            : theme.surfaceAlt,
                          borderColor: isSelected ? theme.primary : theme.border,
                        }}
                        className="w-full flex items-center justify-between px-3 py-2.5 rounded-2xl border text-left transition-all active:scale-98 cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className="w-7 h-7 rounded-xl flex items-center justify-center shrink-0"
                            style={{
                              backgroundColor: isSelected
                                ? theme.primary
                                : theme.surfaceElevated,
                              color: isSelected ? theme.primaryText : theme.inkMuted,
                            }}
                          >
                            <IconComp className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-xs font-extrabold truncate">
                            {persona.name}
                          </span>
                        </div>
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ml-2"
                          style={{
                            backgroundColor: isSelected
                              ? theme.surface
                              : theme.surfaceElevated,
                            color: isSelected ? theme.primary : theme.inkSubtle,
                          }}
                        >
                          {persona.badge}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Editable System Instructions */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="system-instructions"
                    className="text-xs font-extrabold"
                  >
                    System Instructions
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      audioRef.current.playTick(1.1);
                      setSystemInstructions(activePersona.systemPrompt);
                    }}
                    className="text-[11px] font-bold inline-flex items-center gap-1 hover:underline cursor-pointer"
                    style={{ color: theme.primary }}
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset
                  </button>
                </div>
                <textarea
                  id="system-instructions"
                  rows={3}
                  value={systemInstructions}
                  onChange={(e) => setSystemInstructions(e.target.value)}
                  className="w-full rounded-2xl p-3 text-xs font-medium leading-relaxed outline-none border resize-none transition-colors"
                  style={{
                    backgroundColor: theme.surfaceAlt,
                    borderColor: theme.borderStrong,
                    color: theme.ink,
                  }}
                />
              </div>

              {/* Temperature & Max Output Tokens Sliders */}
              <div className="space-y-4">
                {/* Temperature Slider */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold">Temperature</span>
                    <div className="flex items-center gap-1.5">
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded-md"
                        style={{
                          backgroundColor: theme.surfaceElevated,
                          color: theme.inkMuted,
                        }}
                      >
                        {temperature <= 0.3
                          ? 'Precise'
                          : temperature >= 0.7
                          ? 'Creative'
                          : 'Balanced'}
                      </span>
                      <span
                        className="font-tabular text-xs font-black px-2 py-0.5 rounded-md"
                        style={{
                          backgroundColor: theme.primarySoft,
                          color: theme.primary,
                        }}
                      >
                        {temperature.toFixed(1)}
                      </span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.1}
                    value={temperature}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value);
                      audioRef.current.playTick(0.85 + val * 0.45);
                      setTemperature(val);
                    }}
                    className="studio-slider w-full"
                    style={{
                      '--thumb-fill': theme.primary,
                      '--thumb-ring': theme.surface,
                      background: `linear-gradient(to right, ${theme.primary} 0%, ${theme.primary} ${temperature * 100}%, ${theme.border} ${temperature * 100}%, ${theme.border} 100%)`,
                    }}
                  />
                  <div
                    className="flex justify-between text-[10px] font-semibold"
                    style={{ color: theme.inkSubtle }}
                  >
                    <span>0.0 Precise</span>
                    <span>1.0 Creative</span>
                  </div>
                </div>

                {/* Max Output Tokens Slider */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold">Max Output Tokens</span>
                    <span
                      className="font-tabular text-xs font-black px-2 py-0.5 rounded-md"
                      style={{
                        backgroundColor: theme.primarySoft,
                        color: theme.primary,
                      }}
                    >
                      {maxTokens.toLocaleString()} tok
                    </span>
                  </div>
                  <input
                    type="range"
                    min={256}
                    max={4096}
                    step={128}
                    value={maxTokens}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      audioRef.current.playTick(0.9 + (val / 4096) * 0.4);
                      setMaxTokens(val);
                    }}
                    className="studio-slider w-full"
                    style={{
                      '--thumb-fill': theme.primary,
                      '--thumb-ring': theme.surface,
                      background: `linear-gradient(to right, ${theme.primary} 0%, ${theme.primary} ${((maxTokens - 256) / (4096 - 256)) * 100}%, ${theme.border} ${((maxTokens - 256) / (4096 - 256)) * 100}%, ${theme.border} 100%)`,
                    }}
                  />
                </div>
              </div>

              {/* LIVE TELEMETRY CARD */}
              <div
                className="rounded-2xl p-4 border space-y-3"
                style={{
                  backgroundColor: theme.surfaceAlt,
                  borderColor: theme.borderStrong,
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5" style={{ color: theme.emerald }} />
                    <span className="text-[11px] font-extrabold uppercase tracking-wider">
                      Live Session Telemetry
                    </span>
                  </div>
                  <span
                    className="font-tabular text-[11px] font-extrabold px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: theme.emeraldSoft,
                      color: theme.emerald,
                    }}
                  >
                    ${telemetry.costPer1kRuns} / 1K runs
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div
                    className="p-2.5 rounded-xl border"
                    style={{
                      backgroundColor: theme.surface,
                      borderColor: theme.border,
                    }}
                  >
                    <div className="text-[10px] font-semibold" style={{ color: theme.inkSubtle }}>
                      Est. Input Tokens
                    </div>
                    <div className="font-tabular text-sm font-black mt-0.5">
                      {telemetry.estInputTokens.toLocaleString()}
                    </div>
                  </div>
                  <div
                    className="p-2.5 rounded-xl border"
                    style={{
                      backgroundColor: theme.surface,
                      borderColor: theme.border,
                    }}
                  >
                    <div className="text-[10px] font-semibold" style={{ color: theme.inkSubtle }}>
                      Est. Output Budget
                    </div>
                    <div className="font-tabular text-sm font-black mt-0.5">
                      {telemetry.estOutputTokens.toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Context Window Usage Bar */}
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold mb-1">
                    <span style={{ color: theme.inkMuted }}>Context Window Usage</span>
                    <span className="font-tabular">{telemetry.contextPct.toFixed(1)}% of 128k</span>
                  </div>
                  <div
                    className="w-full h-2 rounded-full overflow-hidden"
                    style={{ backgroundColor: theme.border }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.max(4, telemetry.contextPct)}%`,
                        backgroundColor: theme.emerald,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Saved Prompt Templates (Persisted in localStorage) */}
              {savedTemplates.length > 0 && (
                <div>
                  <span
                    className="block text-[11px] font-extrabold uppercase tracking-wider mb-2"
                    style={{ color: theme.inkSubtle }}
                  >
                    Saved Prompt Recipes
                  </span>
                  <div className="space-y-1.5">
                    {savedTemplates.map((tpl) => (
                      <div
                        key={tpl.id}
                        className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs"
                        style={{
                          backgroundColor: theme.surfaceAlt,
                          borderColor: theme.border,
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (tpl.personaId) {
                              const found = PERSONAS.find((p) => p.id === tpl.personaId);
                              if (found) {
                                setSelectedPersonaId(found.id);
                                setSystemInstructions(found.systemPrompt);
                              }
                            }
                            handleSendPrompt(tpl.prompt);
                          }}
                          className="font-bold truncate text-left flex-1 hover:underline cursor-pointer"
                        >
                          {tpl.label}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            audioRef.current.playTick(0.9);
                            setSavedTemplates((prev) =>
                              prev.filter((item) => item.id !== tpl.id)
                            );
                          }}
                          className="p-1 rounded-lg opacity-65 hover:opacity-100 cursor-pointer"
                          aria-label="Remove saved template"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </aside>

            {/* RIGHT INTERACTIVE AI CHAT & STRUCTURED OUTPUT CANVAS (8 Cols) */}
            <section
              className="lg:col-span-8 rounded-3xl border flex flex-col overflow-hidden"
              style={{
                backgroundColor: theme.surface,
                borderColor: theme.border,
                minHeight: '720px',
              }}
            >
              {/* Top Quick-Fire Prompt Chips Bar */}
              <div
                className="p-4 border-b space-y-2.5"
                style={{
                  backgroundColor: theme.surfaceAlt,
                  borderColor: theme.border,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5" style={{ color: theme.primary }} />
                    <span className="text-[11px] font-extrabold uppercase tracking-wider">
                      Quick-Fire Prompts • {activePersona.name}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      stopStreaming();
                      audioRef.current.playTick(1.0);
                      setMessages([]);
                    }}
                    className="text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-colors cursor-pointer"
                    style={{
                      backgroundColor: theme.surface,
                      borderColor: theme.borderStrong,
                      color: theme.inkMuted,
                    }}
                  >
                    Clear Thread
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {activePersona.quickPrompts.map((qp) => (
                    <button
                      key={qp}
                      type="button"
                      disabled={isStreaming}
                      onClick={() => handleSendPrompt(qp)}
                      style={{
                        backgroundColor: theme.surface,
                        borderColor: theme.borderStrong,
                        color: theme.ink,
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all hover:border-indigo-500 active:scale-95 disabled:opacity-50 cursor-pointer"
                    >
                      <span>{qp}</span>
                      <ArrowUpRight className="w-3 h-3 shrink-0 opacity-60" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Conversation & Structured Output Stream Area */}
              <div className="flex-1 p-4 sm:p-6 space-y-6 overflow-y-auto max-h-[600px]">
                {messages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-16 px-4">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3"
                      style={{
                        backgroundColor: theme.primarySoft,
                        color: theme.primary,
                      }}
                    >
                      <Bot className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-black">
                      Ready to test {activePersona.name}
                    </h3>
                    <p
                      className="text-xs font-medium max-w-md mt-1"
                      style={{ color: theme.inkMuted }}
                    >
                      Click any Quick-Fire Prompt chip above or type your own prompt below to inspect token-by-token streaming, TTFT latency, and structured UX cards.
                    </p>
                  </div>
                ) : (
                  messages.map((msg) => {
                    if (msg.role === 'user') {
                      return (
                        <div key={msg.id} className="flex justify-end">
                          <div className="max-w-xl flex items-start gap-2.5">
                            <div
                              className="px-4 py-3 rounded-2xl rounded-tr-sm text-sm font-semibold leading-relaxed shadow-xs"
                              style={{
                                backgroundColor: theme.primary,
                                color: theme.primaryText,
                              }}
                            >
                              {msg.text}
                            </div>
                            <div
                              className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border"
                              style={{
                                backgroundColor: theme.surfaceAlt,
                                borderColor: theme.borderStrong,
                              }}
                            >
                              <User className="w-4 h-4" />
                            </div>
                          </div>
                        </div>
                      );
                    }

                    const slices = getStreamedSlices(msg);

                    return (
                      <div key={msg.id} className="flex items-start gap-3">
                        <div
                          className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                          style={{
                            backgroundColor: theme.primarySoft,
                            color: theme.primary,
                          }}
                        >
                          <Bot className="w-4 h-4" />
                        </div>

                        <div
                          className="flex-1 min-w-0 rounded-3xl p-4 sm:p-5 border space-y-4"
                          style={{
                            backgroundColor: theme.surfaceAlt,
                            borderColor: theme.borderStrong,
                          }}
                        >
                          {/* Top AI Metadata Pills + Copy Response Button */}
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b" style={{ borderColor: theme.border }}>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-xs font-black">
                                {msg.personaName}
                              </span>

                              <span
                                className="font-tabular text-[11px] font-extrabold px-2 py-0.5 rounded-md"
                                style={{
                                  backgroundColor: theme.emeraldSoft,
                                  color: theme.emerald,
                                }}
                              >
                                {msg.ttftMs} ms TTFT
                              </span>

                              <span
                                className="font-tabular text-[11px] font-extrabold px-2 py-0.5 rounded-md"
                                style={{
                                  backgroundColor: theme.cyanSoft,
                                  color: theme.cyan,
                                }}
                              >
                                {msg.tokPerSec} tok/s
                              </span>

                              <span
                                className="font-tabular text-[11px] font-bold px-2 py-0.5 rounded-md"
                                style={{
                                  backgroundColor: theme.surface,
                                  color: theme.inkMuted,
                                }}
                              >
                                {msg.tokenCount} tokens
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleCopyFullResponse(msg)}
                              style={{
                                backgroundColor: theme.surface,
                                borderColor: theme.borderStrong,
                                color:
                                  copiedMsgId === msg.id
                                    ? theme.emerald
                                    : theme.ink,
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-extrabold transition-transform active:scale-95 cursor-pointer"
                            >
                              {copiedMsgId === msg.id ? (
                                <>
                                  <Check className="w-3 h-3" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" />
                                  <span>Copy Response</span>
                                </>
                              )}
                            </button>
                          </div>

                          {/* 1. Executive Summary Callout */}
                          <div
                            className="rounded-2xl p-3.5 border-l-4"
                            style={{
                              backgroundColor: theme.surface,
                              borderLeftColor: theme.primary,
                            }}
                          >
                            <div
                              className="text-[10px] font-extrabold uppercase tracking-wider mb-1"
                              style={{ color: theme.primary }}
                            >
                              Executive Summary
                            </div>
                            <p className="text-xs sm:text-sm font-semibold leading-relaxed">
                              {slices.summaryText}
                              {msg.isStreaming && slices.visibleBullets.length === 0 && (
                                <span className="stream-cursor inline-block ml-0.5 font-bold">
                                  ▋
                                </span>
                              )}
                            </p>
                          </div>

                          {/* 2. Actionable Bullet Points */}
                          {slices.visibleBullets.length > 0 && (
                            <div className="space-y-2">
                              <div
                                className="text-[11px] font-extrabold uppercase tracking-wider"
                                style={{ color: theme.inkSubtle }}
                              >
                                Actionable Takeaways
                              </div>
                              <ul className="space-y-2">
                                {slices.visibleBullets.map((bullet, bIdx) => (
                                  <li
                                    key={bIdx}
                                    className="flex items-start gap-2 text-xs sm:text-sm font-medium leading-relaxed"
                                  >
                                    <CheckCircle2
                                      className="w-4 h-4 shrink-0 mt-0.5"
                                      style={{ color: theme.emerald }}
                                    />
                                    <span>
                                      {bullet}
                                      {msg.isStreaming &&
                                        bIdx === slices.visibleBullets.length - 1 &&
                                        !slices.codeText && (
                                          <span className="stream-cursor inline-block ml-0.5 font-bold">
                                            ▋
                                          </span>
                                        )}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* 3. Copyable Code / Copy Snippet Card */}
                          {slices.codeText && (
                            <div
                              className="rounded-2xl overflow-hidden border"
                              style={{
                                backgroundColor: theme.codeBg,
                                borderColor: theme.borderStrong,
                              }}
                            >
                              <div className="px-3.5 py-2 flex items-center justify-between bg-slate-900/90 border-b border-slate-800">
                                <div className="flex items-center gap-2">
                                  <span className="text-[11px] font-bold text-slate-300">
                                    {msg.structured.snippetTitle}
                                  </span>
                                  <span className="text-[10px] font-mono-code uppercase px-1.5 py-0.5 rounded bg-slate-800 text-indigo-300">
                                    {msg.structured.snippetLang}
                                  </span>
                                </div>

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleCopySnippet(
                                      msg.id,
                                      msg.structured.snippetCode
                                    )
                                  }
                                  className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
                                >
                                  {copiedSnippetId === msg.id ? (
                                    <>
                                      <Check className="w-3 h-3 text-emerald-400" />
                                      <span className="text-emerald-400">Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3 h-3" />
                                      <span>Copy Snippet</span>
                                    </>
                                  )}
                                </button>
                              </div>

                              <pre className="font-mono-code text-xs leading-relaxed p-3.5 text-slate-100 overflow-x-auto">
                                <code>
                                  {slices.codeText}
                                  {msg.isStreaming && (
                                    <span className="stream-cursor inline-block ml-0.5">
                                      ▋
                                    </span>
                                  )}
                                </code>
                              </pre>
                            </div>
                          )}

                          {/* 4. Follow-Up Suggestions Chips */}
                          {slices.showFollowUps &&
                            msg.structured.followUps?.length > 0 && (
                              <div className="pt-1">
                                <div
                                  className="text-[10px] font-extrabold uppercase tracking-wider mb-2"
                                  style={{ color: theme.inkSubtle }}
                                >
                                  Follow-Up Suggestions
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {msg.structured.followUps.map((fup) => (
                                    <button
                                      key={fup}
                                      type="button"
                                      disabled={isStreaming}
                                      onClick={() => handleSendPrompt(fup)}
                                      style={{
                                        backgroundColor: theme.surface,
                                        borderColor: theme.borderStrong,
                                        color: theme.ink,
                                      }}
                                      className="inline-flex items-center gap-1 text-[11px] font-bold px-3 py-1.5 rounded-full border transition-all hover:border-indigo-500 active:scale-95 disabled:opacity-50 cursor-pointer"
                                    >
                                      <span>{fup}</span>
                                      <ChevronRight
                                        className="w-3 h-3"
                                        style={{ color: theme.primary }}
                                      />
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Bottom Interactive Composer Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendPrompt();
                }}
                className="p-3.5 sm:p-4 border-t flex items-center gap-2.5"
                style={{
                  backgroundColor: theme.surfaceAlt,
                  borderColor: theme.border,
                }}
              >
                <input
                  type="text"
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  placeholder={`Ask ${activePersona.name} anything or test custom UX copy...`}
                  className="flex-1 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium outline-none border transition-colors"
                  style={{
                    backgroundColor: theme.surface,
                    borderColor: theme.borderStrong,
                    color: theme.ink,
                  }}
                />

                <button
                  type="button"
                  onClick={handleSaveCurrentPrompt}
                  disabled={!promptInput.trim()}
                  title="Save prompt to recipes"
                  style={{
                    backgroundColor: theme.surface,
                    borderColor: theme.borderStrong,
                    color: theme.inkMuted,
                  }}
                  className="p-2.5 rounded-2xl border transition-transform active:scale-95 disabled:opacity-40 cursor-pointer"
                >
                  <Bookmark className="w-4 h-4" />
                </button>

                {isStreaming ? (
                  <button
                    type="button"
                    onClick={stopStreaming}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-extrabold bg-rose-600 text-white shadow-sm transition-transform active:scale-95 cursor-pointer"
                  >
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>Stop</span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!promptInput.trim()}
                    style={{
                      backgroundColor: theme.primary,
                      color: theme.primaryText,
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-extrabold shadow-sm transition-all hover:brightness-110 active:scale-95 disabled:opacity-45 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Generate</span>
                  </button>
                )}
              </form>
            </section>
          </div>
        )}

        {/* ==================================================================
            TAB 2: SIDE-BY-SIDE MODEL ARENA
           ================================================================== */}
        {activeTab === 'arena' && (
          <div className="space-y-5">
            {/* Shared Arena Prompt Bar */}
            <section
              className="rounded-3xl p-5 border space-y-3.5"
              style={{
                backgroundColor: theme.surface,
                borderColor: theme.border,
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base sm:text-lg font-black tracking-tight">
                    Side-by-Side Latency & UX Model Arena
                  </h2>
                  <p className="text-xs font-medium" style={{ color: theme.inkMuted }}>
                    Stream two model architectures simultaneously to compare TTFT speed, token throughput, and structural depth
                  </p>
                </div>

                {/* Live Arena Scoreboard */}
                <div
                  className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-2xl border text-xs font-extrabold"
                  style={{
                    backgroundColor: theme.surfaceAlt,
                    borderColor: theme.borderStrong,
                  }}
                >
                  <span style={{ color: theme.cyan }}>
                    ⚡ Flash Wins: {arenaVotes.flash}
                  </span>
                  <span style={{ color: theme.borderStrong }}>|</span>
                  <span style={{ color: theme.primary }}>
                    🧠 Reasoning Pro Wins: {arenaVotes.pro}
                  </span>
                </div>
              </div>

              {/* Benchmark Chips */}
              <div className="flex flex-wrap gap-1.5">
                {[
                  'Design a high-converting onboarding flow for an AI developer tool',
                  'Write a pricing page subheadline that increases annual plan upgrades',
                  'Explain optimistic UI rollbacks with a concise TypeScript example',
                ].map((benchPrompt) => (
                  <button
                    key={benchPrompt}
                    type="button"
                    disabled={arenaStreaming}
                    onClick={() => handleRunArenaBattle(benchPrompt)}
                    style={{
                      backgroundColor: theme.surfaceAlt,
                      borderColor: theme.borderStrong,
                      color: theme.ink,
                    }}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full border transition-all hover:border-indigo-500 active:scale-95 disabled:opacity-50 cursor-pointer"
                  >
                    {benchPrompt}
                  </button>
                ))}
              </div>

              {/* Arena Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleRunArenaBattle();
                }}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="text"
                  value={arenaPrompt}
                  onChange={(e) => setArenaPrompt(e.target.value)}
                  placeholder="Enter any prompt to race both models side-by-side..."
                  className="flex-1 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium outline-none border"
                  style={{
                    backgroundColor: theme.surfaceAlt,
                    borderColor: theme.borderStrong,
                    color: theme.ink,
                  }}
                />
                <button
                  type="submit"
                  disabled={!arenaPrompt.trim() || arenaStreaming}
                  style={{
                    backgroundColor: theme.primary,
                    color: theme.primaryText,
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black shadow-sm transition-all hover:brightness-110 active:scale-95 disabled:opacity-50 cursor-pointer"
                >
                  <Zap className="w-4 h-4" />
                  <span>{arenaStreaming ? 'Streaming Battle...' : 'Run Arena Battle'}</span>
                </button>
              </form>
            </section>

            {/* Split-Screen 2-Model Output Comparison */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
              {/* LEFT PANE: FAST FLASH MODEL */}
              <div
                className="rounded-3xl p-5 sm:p-6 border flex flex-col justify-between transition-all"
                style={{
                  backgroundColor: theme.surface,
                  borderColor:
                    votedSide === 'flash' ? theme.emerald : theme.border,
                  borderWidth: votedSide === 'flash' ? '2px' : '1px',
                }}
              >
                <div>
                  {/* Model Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b" style={{ borderColor: theme.border }}>
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center"
                        style={{
                          backgroundColor: theme.cyanSoft,
                          color: theme.cyan,
                        }}
                      >
                        <Zap className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-black">
                          Fast Flash Model — Low Latency
                        </h3>
                        <p className="text-[11px] font-semibold" style={{ color: theme.inkSubtle }}>
                          Sub-35ms TTFT • Real-time autocomplete & copilot UX
                        </p>
                      </div>
                    </div>

                    {/* Telemetry Pills */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className="font-tabular text-[11px] font-extrabold px-2 py-0.5 rounded-md"
                        style={{
                          backgroundColor: theme.emeraldSoft,
                          color: theme.emerald,
                        }}
                      >
                        {arenaRun.flash.ttftMs} ms TTFT
                      </span>
                      <span
                        className="font-tabular text-[11px] font-extrabold px-2 py-0.5 rounded-md"
                        style={{
                          backgroundColor: theme.cyanSoft,
                          color: theme.cyan,
                        }}
                      >
                        {arenaRun.flash.tokPerSec} tok/s
                      </span>
                      <span
                        className="font-tabular text-[11px] font-bold px-2 py-0.5 rounded-md"
                        style={{
                          backgroundColor: theme.surfaceAlt,
                          color: theme.inkMuted,
                        }}
                      >
                        {arenaRun.flash.tokens} tok • {arenaRun.flash.cost}
                      </span>
                    </div>
                  </div>

                  {/* Streamed Content */}
                  <div className="text-xs sm:text-sm font-medium leading-relaxed whitespace-pre-line min-h-[260px]">
                    {arenaRun.flash.displayedText}
                    {!arenaRun.flash.done && (
                      <span className="stream-cursor inline-block ml-0.5 font-bold">
                        ▋
                      </span>
                    )}
                  </div>
                </div>

                {/* Vote Better UX Button */}
                <div className="pt-5 mt-5 border-t flex items-center justify-between gap-3" style={{ borderColor: theme.border }}>
                  <span className="text-[11px] font-semibold" style={{ color: theme.inkSubtle }}>
                    Best for instant inline interactions
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      audioRef.current.playStreamComplete();
                      setVotedSide('flash');
                      setArenaVotes((v) => ({ ...v, flash: v.flash + 1 }));
                    }}
                    style={{
                      backgroundColor:
                        votedSide === 'flash' ? theme.emerald : theme.surfaceAlt,
                      color: votedSide === 'flash' ? '#FFFFFF' : theme.ink,
                      borderColor:
                        votedSide === 'flash'
                          ? theme.emerald
                          : theme.borderStrong,
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-extrabold transition-all active:scale-95 cursor-pointer"
                  >
                    <Trophy className="w-3.5 h-3.5" />
                    <span>
                      {votedSide === 'flash' ? 'Voted Winner!' : 'Vote Better UX'}
                    </span>
                  </button>
                </div>
              </div>

              {/* RIGHT PANE: DEEP REASONING PRO MODEL */}
              <div
                className="rounded-3xl p-5 sm:p-6 border flex flex-col justify-between transition-all"
                style={{
                  backgroundColor: theme.surface,
                  borderColor:
                    votedSide === 'pro' ? theme.emerald : theme.border,
                  borderWidth: votedSide === 'pro' ? '2px' : '1px',
                }}
              >
                <div>
                  {/* Model Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b" style={{ borderColor: theme.border }}>
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center"
                        style={{
                          backgroundColor: theme.primarySoft,
                          color: theme.primary,
                        }}
                      >
                        <Brain className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-black">
                          Deep Reasoning Pro — Structured Output
                        </h3>
                        <p className="text-[11px] font-semibold" style={{ color: theme.inkSubtle }}>
                          Multi-step synthesis • Architectural & product specs
                        </p>
                      </div>
                    </div>

                    {/* Telemetry Pills */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className="font-tabular text-[11px] font-extrabold px-2 py-0.5 rounded-md"
                        style={{
                          backgroundColor: theme.amberSoft,
                          color: theme.amber,
                        }}
                      >
                        {arenaRun.pro.ttftMs} ms TTFT
                      </span>
                      <span
                        className="font-tabular text-[11px] font-extrabold px-2 py-0.5 rounded-md"
                        style={{
                          backgroundColor: theme.primarySoft,
                          color: theme.primary,
                        }}
                      >
                        {arenaRun.pro.tokPerSec} tok/s
                      </span>
                      <span
                        className="font-tabular text-[11px] font-bold px-2 py-0.5 rounded-md"
                        style={{
                          backgroundColor: theme.surfaceAlt,
                          color: theme.inkMuted,
                        }}
                      >
                        {arenaRun.pro.tokens} tok • {arenaRun.pro.cost}
                      </span>
                    </div>
                  </div>

                  {/* Streamed Content */}
                  <div className="text-xs sm:text-sm font-medium leading-relaxed whitespace-pre-line min-h-[260px]">
                    {arenaRun.pro.displayedText}
                    {!arenaRun.pro.done && (
                      <span className="stream-cursor inline-block ml-0.5 font-bold">
                        ▋
                      </span>
                    )}
                  </div>
                </div>

                {/* Vote Better UX Button */}
                <div className="pt-5 mt-5 border-t flex items-center justify-between gap-3" style={{ borderColor: theme.border }}>
                  <span className="text-[11px] font-semibold" style={{ color: theme.inkSubtle }}>
                    Best for complex architecture & strategy
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      audioRef.current.playStreamComplete();
                      setVotedSide('pro');
                      setArenaVotes((v) => ({ ...v, pro: v.pro + 1 }));
                    }}
                    style={{
                      backgroundColor:
                        votedSide === 'pro' ? theme.emerald : theme.surfaceAlt,
                      color: votedSide === 'pro' ? '#FFFFFF' : theme.ink,
                      borderColor:
                        votedSide === 'pro'
                          ? theme.emerald
                          : theme.borderStrong,
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-extrabold transition-all active:scale-95 cursor-pointer"
                  >
                    <Trophy className="w-3.5 h-3.5" />
                    <span>
                      {votedSide === 'pro' ? 'Voted Winner!' : 'Vote Better UX'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================
            TAB 3: EMBEDDABLE AI WIDGET CUSTOMIZER
           ================================================================== */}
        {activeTab === 'widget' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT CUSTOMIZER CONTROLS (4 Cols) */}
            <aside
              className="lg:col-span-4 rounded-3xl p-5 border space-y-4"
              style={{
                backgroundColor: theme.surface,
                borderColor: theme.border,
              }}
            >
              <div>
                <h2 className="text-base font-black tracking-tight">
                  Floating AI Widget Customizer
                </h2>
                <p className="text-xs font-medium mt-0.5" style={{ color: theme.inkMuted }}>
                  Configure branding, position & starter prompts for your site
                </p>
              </div>

              {/* Assistant Name & Subtitle */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <div>
                  <label className="block text-xs font-extrabold mb-1">
                    Assistant Name
                  </label>
                  <input
                    type="text"
                    value={widgetConfig.assistantName}
                    onChange={(e) =>
                      setWidgetConfig((prev) => ({
                        ...prev,
                        assistantName: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl text-xs font-bold outline-none border"
                    style={{
                      backgroundColor: theme.surfaceAlt,
                      borderColor: theme.borderStrong,
                      color: theme.ink,
                    }}
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold mb-1">
                    Role Subtitle
                  </label>
                  <input
                    type="text"
                    value={widgetConfig.subtitle}
                    onChange={(e) =>
                      setWidgetConfig((prev) => ({
                        ...prev,
                        subtitle: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl text-xs font-bold outline-none border"
                    style={{
                      backgroundColor: theme.surfaceAlt,
                      borderColor: theme.borderStrong,
                      color: theme.ink,
                    }}
                  />
                </div>
              </div>

              {/* Welcome Greeting */}
              <div>
                <label className="block text-xs font-extrabold mb-1">
                  Welcome Greeting
                </label>
                <textarea
                  rows={3}
                  value={widgetConfig.welcomeGreeting}
                  onChange={(e) =>
                    setWidgetConfig((prev) => ({
                      ...prev,
                      welcomeGreeting: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl text-xs font-medium leading-relaxed outline-none border resize-none"
                  style={{
                    backgroundColor: theme.surfaceAlt,
                    borderColor: theme.borderStrong,
                    color: theme.ink,
                  }}
                />
              </div>

              {/* Brand Accent Color (5 Swatches) */}
              <div>
                <span className="block text-xs font-extrabold mb-2">
                  Brand Accent Color
                </span>
                <div className="flex items-center gap-2.5">
                  {WIDGET_SWATCHES.map((swatch) => {
                    const active = widgetConfig.accentColor === swatch.hex;
                    return (
                      <button
                        key={swatch.hex}
                        type="button"
                        onClick={() => {
                          audioRef.current.playTick(1.2);
                          setWidgetConfig((prev) => ({
                            ...prev,
                            accentColor: swatch.hex,
                          }));
                        }}
                        style={{
                          backgroundColor: swatch.hex,
                          boxShadow: active
                            ? `0 0 0 2px ${theme.surface}, 0 0 0 4px ${swatch.hex}`
                            : 'none',
                        }}
                        className="w-8 h-8 rounded-full transition-transform active:scale-90 cursor-pointer"
                        title={swatch.name}
                        aria-label={swatch.name}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Widget Screen Position */}
              <div>
                <span className="block text-xs font-extrabold mb-2">
                  Screen Position
                </span>
                <div
                  className="grid grid-cols-2 p-1 rounded-xl border gap-1"
                  style={{
                    backgroundColor: theme.surfaceAlt,
                    borderColor: theme.border,
                  }}
                >
                  {[
                    { id: 'bottom-right', label: 'Bottom-Right' },
                    { id: 'bottom-left', label: 'Bottom-Left' },
                  ].map((pos) => {
                    const active = widgetConfig.position === pos.id;
                    return (
                      <button
                        key={pos.id}
                        type="button"
                        onClick={() => {
                          audioRef.current.playTick(1.1);
                          setWidgetConfig((prev) => ({
                            ...prev,
                            position: pos.id,
                          }));
                        }}
                        style={{
                          backgroundColor: active ? theme.primary : 'transparent',
                          color: active ? theme.primaryText : theme.inkMuted,
                        }}
                        className="py-1.5 px-3 rounded-lg text-xs font-extrabold transition-all cursor-pointer"
                      >
                        {pos.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Starter Quick Questions */}
              <div>
                <span className="block text-xs font-extrabold mb-1.5">
                  Starter Quick Questions
                </span>
                <div className="space-y-1.5 mb-2">
                  {widgetConfig.starterQuestions.map((q, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl border text-xs"
                      style={{
                        backgroundColor: theme.surfaceAlt,
                        borderColor: theme.border,
                      }}
                    >
                      <span className="font-semibold truncate">{q}</span>
                      <button
                        type="button"
                        onClick={() => {
                          audioRef.current.playTick(0.95);
                          setWidgetConfig((prev) => ({
                            ...prev,
                            starterQuestions: prev.starterQuestions.filter(
                              (_, i) => i !== idx
                            ),
                          }));
                        }}
                        className="p-1 rounded-md opacity-65 hover:opacity-100 cursor-pointer"
                        aria-label="Delete starter question"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={newStarterQuestion}
                    onChange={(e) => setNewStarterQuestion(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        const val = newStarterQuestion.trim();
                        if (!val) return;
                        audioRef.current.playTick(1.2);
                        setWidgetConfig((prev) => ({
                          ...prev,
                          starterQuestions: [...prev.starterQuestions, val],
                        }));
                        setNewStarterQuestion('');
                      }
                    }}
                    placeholder="Add starter question..."
                    className="flex-1 px-3 py-1.5 rounded-xl text-xs font-medium outline-none border"
                    style={{
                      backgroundColor: theme.surfaceAlt,
                      borderColor: theme.borderStrong,
                      color: theme.ink,
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const val = newStarterQuestion.trim();
                      if (!val) return;
                      audioRef.current.playTick(1.2);
                      setWidgetConfig((prev) => ({
                        ...prev,
                        starterQuestions: [...prev.starterQuestions, val],
                      }));
                      setNewStarterQuestion('');
                    }}
                    style={{
                      backgroundColor: theme.primary,
                      color: theme.primaryText,
                    }}
                    className="px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer"
                    aria-label="Add starter question"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </aside>

            {/* RIGHT LIVE INTERACTIVE SAAS WEBPAGE & FLOATING WIDGET PREVIEW (8 Cols) */}
            <section
              className="lg:col-span-8 rounded-3xl border overflow-hidden relative flex flex-col"
              style={{
                backgroundColor: theme.surface,
                borderColor: theme.border,
                minHeight: '660px',
              }}
            >
              {/* Mock Browser Chrome Bar */}
              <div
                className="px-4 py-2.5 border-b flex items-center justify-between gap-3"
                style={{
                  backgroundColor: theme.surfaceAlt,
                  borderColor: theme.border,
                }}
              >
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <div
                  className="px-3 py-1 rounded-lg text-[11px] font-mono-code truncate max-w-xs"
                  style={{
                    backgroundColor: theme.surface,
                    color: theme.inkSubtle,
                  }}
                >
                  https://app.acmeflow.io • Live Interactive Preview
                </div>
                <button
                  type="button"
                  onClick={() => {
                    audioRef.current.playStreamStart();
                    setIsExportModalOpen(true);
                  }}
                  style={{ color: theme.primary }}
                  className="text-xs font-extrabold hover:underline cursor-pointer"
                >
                  Get JSX →
                </button>
              </div>

              {/* Miniature Host SaaS Webpage Canvas */}
              <div className="flex-1 p-6 sm:p-8 relative flex flex-col justify-between">
                {/* Host App Navbar */}
                <div className="flex items-center justify-between pb-6 border-b" style={{ borderColor: theme.border }}>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-7 h-7 rounded-lg"
                      style={{ backgroundColor: widgetConfig.accentColor }}
                    />
                    <span className="text-sm font-black tracking-tight">
                      AcmeFlow Cloud
                    </span>
                  </div>
                  <div className="hidden sm:flex items-center gap-5 text-xs font-bold" style={{ color: theme.inkMuted }}>
                    <span>Product</span>
                    <span>Integrations</span>
                    <span>Pricing</span>
                    <span>Docs</span>
                  </div>
                </div>

                {/* Host App Hero & Metric Skeleton */}
                <div className="my-auto py-8 max-w-lg space-y-4">
                  <span
                    className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full"
                    style={{
                      backgroundColor: `${widgetConfig.accentColor}22`,
                      color: widgetConfig.accentColor,
                    }}
                  >
                    Interactive Widget Sandbox
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                    Ship automated customer onboarding without manual tickets.
                  </h3>
                  <p className="text-xs sm:text-sm font-medium leading-relaxed" style={{ color: theme.inkMuted }}>
                    Test your customized floating AI assistant directly in the corner below—click starter chips or type a message to experience the live widget UX.
                  </p>

                  <div className="grid grid-cols-3 gap-3 pt-2">
                    {[
                      { k: '99.98%', v: 'Uptime SLA' },
                      { k: '42 ms', v: 'Median TTFT' },
                      { k: '4.9 / 5', v: 'CSAT Score' },
                    ].map((stat) => (
                      <div
                        key={stat.v}
                        className="p-3 rounded-2xl border"
                        style={{
                          backgroundColor: theme.surfaceAlt,
                          borderColor: theme.border,
                        }}
                      >
                        <div className="font-tabular text-sm font-black">
                          {stat.k}
                        </div>
                        <div className="text-[10px] font-semibold" style={{ color: theme.inkSubtle }}>
                          {stat.v}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ============================================================
                    LIVE WORKING FLOATING AI WIDGET INSIDE PREVIEW STAGE
                   ============================================================ */}
                <div
                  className={`absolute bottom-5 ${
                    widgetConfig.position === 'bottom-left'
                      ? 'left-5 items-start'
                      : 'right-5 items-end'
                  } z-20 flex flex-col max-w-[calc(100%-2.5rem)]`}
                >
                  {widgetOpen && (
                    <div
                      className="mb-3 w-80 sm:w-[340px] rounded-2xl border shadow-2xl overflow-hidden modal-pop"
                      style={{
                        backgroundColor: theme.surface,
                        borderColor: theme.borderStrong,
                      }}
                    >
                      {/* Widget Header */}
                      <div
                        className="px-4 py-3 flex items-center justify-between text-white"
                        style={{ backgroundColor: widgetConfig.accentColor }}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                            <Sparkles className="w-4 h-4 text-white" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-black truncate">
                              {widgetConfig.assistantName || 'Nova AI'}
                            </div>
                            <div className="text-[10px] text-white/85 truncate">
                              {widgetConfig.subtitle || 'AI Product Copilot'}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            audioRef.current.playTick(0.95);
                            setWidgetOpen(false);
                          }}
                          className="p-1.5 rounded-lg hover:bg-black/20 transition-colors cursor-pointer"
                          aria-label="Minimize preview widget"
                        >
                          <X className="w-4 h-4 text-white" />
                        </button>
                      </div>

                      {/* Widget Chat Stream */}
                      <div
                        className="p-3.5 space-y-2.5 max-h-60 overflow-y-auto"
                        style={{ backgroundColor: theme.surfaceAlt }}
                      >
                        {widgetMessages.map((wm) => (
                          <div
                            key={wm.id}
                            className={`text-xs leading-relaxed p-2.5 rounded-xl ${
                              wm.role === 'user'
                                ? 'ml-8 text-white font-semibold'
                                : 'mr-5 border font-medium'
                            }`}
                            style={
                              wm.role === 'user'
                                ? { backgroundColor: widgetConfig.accentColor }
                                : {
                                    backgroundColor: theme.surface,
                                    borderColor: theme.border,
                                    color: theme.ink,
                                  }
                            }
                          >
                            {wm.text}
                          </div>
                        ))}

                        {widgetTyping && (
                          <div
                            className="mr-16 text-[11px] font-bold px-3 py-2 rounded-xl border inline-block"
                            style={{
                              backgroundColor: theme.surface,
                              borderColor: theme.border,
                              color: theme.inkMuted,
                            }}
                          >
                            {widgetConfig.assistantName} is typing…
                          </div>
                        )}

                        {/* Starter Quick Question Chips */}
                        {widgetConfig.starterQuestions.length > 0 && (
                          <div className="pt-1 flex flex-wrap gap-1.5">
                            {widgetConfig.starterQuestions.map((sq, idx) => (
                              <button
                                key={`${sq}-${idx}`}
                                type="button"
                                onClick={() => handleSendWidgetMessage(sq)}
                                style={{
                                  backgroundColor: theme.surface,
                                  borderColor: theme.borderStrong,
                                  color: theme.ink,
                                }}
                                className="text-[11px] font-bold px-2.5 py-1 rounded-full border transition-all hover:opacity-85 active:scale-95 text-left cursor-pointer"
                              >
                                {sq}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Widget Input Form */}
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleSendWidgetMessage();
                        }}
                        className="p-2.5 border-t flex items-center gap-2"
                        style={{
                          backgroundColor: theme.surface,
                          borderColor: theme.border,
                        }}
                      >
                        <input
                          type="text"
                          value={widgetInput}
                          onChange={(e) => setWidgetInput(e.target.value)}
                          placeholder={`Ask ${widgetConfig.assistantName}...`}
                          className="flex-1 px-3 py-1.5 rounded-xl text-xs font-medium outline-none border"
                          style={{
                            backgroundColor: theme.surfaceAlt,
                            borderColor: theme.borderStrong,
                            color: theme.ink,
                          }}
                        />
                        <button
                          type="submit"
                          style={{ backgroundColor: widgetConfig.accentColor }}
                          className="p-2 rounded-xl text-white transition-transform active:scale-95 cursor-pointer"
                          aria-label="Send widget preview message"
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </form>
                    </div>
                  )}

                  {/* Floating Launcher Bubble */}
                  <button
                    type="button"
                    onClick={() => {
                      audioRef.current.playTick(1.2);
                      setWidgetOpen((v) => !v);
                    }}
                    style={{ backgroundColor: widgetConfig.accentColor }}
                    className="w-12 h-12 rounded-full shadow-xl flex items-center justify-center text-white transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                    aria-label="Toggle floating AI bubble"
                  >
                    {widgetOpen ? (
                      <X className="w-5 h-5" />
                    ) : (
                      <MessageSquare className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* ====================================================================
          3. "EXPORT WIDGET JSX" MODAL
         ==================================================================== */}
      {isExportModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs"
          onClick={() => setIsExportModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="modal-pop w-full max-w-2xl rounded-3xl p-6 sm:p-7 border shadow-2xl"
            style={{
              backgroundColor: theme.surface,
              borderColor: theme.borderStrong,
              color: theme.ink,
            }}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <PromptCraftLogo
                  primaryColor={theme.primary}
                  emeraldColor={theme.emerald}
                />
                <div>
                  <h2 className="text-lg sm:text-xl font-black tracking-tight">
                    Export Embeddable AI Widget JSX
                  </h2>
                  <p className="text-xs font-medium" style={{ color: theme.inkMuted }}>
                    Production React + Tailwind component pre-configured for{' '}
                    <span className="font-bold">{widgetConfig.assistantName}</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsExportModalOpen(false)}
                style={{
                  backgroundColor: theme.surfaceAlt,
                  borderColor: theme.border,
                }}
                className="p-2 rounded-xl border cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Active Configuration Summary Pills */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span
                className="text-[11px] font-bold px-2.5 py-1 rounded-full border"
                style={{
                  backgroundColor: theme.surfaceAlt,
                  borderColor: theme.border,
                }}
              >
                Assistant: {widgetConfig.assistantName}
              </span>
              <span
                className="text-[11px] font-bold px-2.5 py-1 rounded-full border inline-flex items-center gap-1.5"
                style={{
                  backgroundColor: theme.surfaceAlt,
                  borderColor: theme.border,
                }}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: widgetConfig.accentColor }}
                />
                Accent: {widgetConfig.accentColor}
              </span>
              <span
                className="text-[11px] font-bold px-2.5 py-1 rounded-full border"
                style={{
                  backgroundColor: theme.surfaceAlt,
                  borderColor: theme.border,
                }}
              >
                Position: {widgetConfig.position}
              </span>
            </div>

            {/* Code Preview Block */}
            <pre className="font-mono-code text-xs leading-relaxed p-4 rounded-2xl bg-slate-950 text-slate-100 border border-slate-800 overflow-x-auto max-h-80">
              <code>{generatedWidgetJsx}</code>
            </pre>

            {/* Copy JSX Code Button */}
            <button
              type="button"
              onClick={handleCopyExportJsx}
              style={{
                backgroundColor: copiedExportJsx ? theme.emerald : theme.primary,
                color: '#FFFFFF',
              }}
              className="mt-4 w-full py-3 px-5 rounded-2xl text-xs sm:text-sm font-black inline-flex items-center justify-center gap-2 shadow-sm transition-all active:scale-98 cursor-pointer"
            >
              {copiedExportJsx ? (
                <>
                  <Check className="w-4 h-4 stroke-[2.8]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy JSX Code</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}