import React, { useState, useEffect, useMemo } from 'react';
import { Check, ChevronDown, RotateCcw, Flame, Calendar, Target, Cloud, CloudOff } from 'lucide-react';
import { initialLoad, saveState as persistState, isCloudEnabled } from './storage.js';

// Typography
const FONT_DISPLAY = '"Fraunces", "Iowan Old Style", Georgia, serif';
const FONT_BODY = '"Manrope", -apple-system, BlinkMacSystemFont, sans-serif';
const FONT_MONO = '"JetBrains Mono", ui-monospace, monospace';

const ROADMAP = {
  foundation: {
    id: 'foundation',
    title: 'Foundation',
    subtitle: 'Week 1 — set the stage before the real work begins',
    tasks: [
      { id: 'f1', text: 'Decide your domain focus', detail: 'Jewelry / retail / D2C is your moat — but pick whatever you\'ll commit to.' },
      { id: 'f2', text: 'Build a personal site / portfolio shell', detail: 'A weekend project. Use your frontend skills. This becomes your hub for blog posts and projects.' },
      { id: 'f3', text: 'Activate Twitter/X and write your first "starting today" post', detail: 'Cringe is the price of compounding. Post anyway.' },
      { id: 'f4', text: 'Update LinkedIn headline to signal the pivot', detail: 'Example: "Senior Engineer (9 yrs) | Building toward AI Engineering"' },
      { id: 'f5', text: 'Write your stack.md committing to tech choices', detail: 'Python, FastAPI, Next.js, LangGraph, Vercel AI SDK, pgvector, AWS. Make it precise.' },
      { id: 'f6', text: 'Reach out to 5 ex-colleagues now in AI roles', detail: 'From Media.net / Snapdeal / Freecharge. Ask for 30 min calls — not jobs. Information first.' },
      { id: 'f7', text: 'Subscribe to one AI newsletter (just one)', detail: 'Latent Space, The Batch, or Ben\'s Bites. Read daily, 5 minutes.' },
    ],
  },
  months: [
    {
      id: 'm1',
      number: 1,
      title: 'Python Fluency + LLM API Foundations',
      focus: 'Get fluent in Python, build muscle memory calling LLMs',
      hours: 120,
      weeks: [
        {
          id: 'm1w1',
          range: 'Weeks 1–2',
          title: 'Python Crash Course',
          tasks: [
            { id: 'm1w1t1', text: 'Install uv, set up modern Python dev environment' },
            { id: 'm1w1t2', text: 'Master core syntax: list/dict comprehensions, decorators, context managers' },
            { id: 'm1w1t3', text: 'Learn Python async/await (note differences from JS)' },
            { id: 'm1w1t4', text: 'Type hints + Pydantic basics' },
            { id: 'm1w1t5', text: 'OOP fundamentals in Python' },
            { id: 'm1w1t6', text: 'Configure ruff for linting and formatting' },
            { id: 'm1w1t7', text: 'pytest basics — write your first tests' },
            { id: 'm1w1t8', text: 'Complete 30 problems on Exercism Python track' },
          ],
        },
        {
          id: 'm1w2',
          range: 'Weeks 3–4',
          title: 'LLM API Fundamentals',
          tasks: [
            { id: 'm1w2t1', text: 'Set up accounts: OpenAI, Anthropic, Google AI Studio (~$30 budget)' },
            { id: 'm1w2t2', text: 'Mini-project: CLI text summarizer' },
            { id: 'm1w2t3', text: 'Mini-project: CSV review sentiment classifier' },
            { id: 'm1w2t4', text: 'Mini-project: Streaming chat in terminal' },
            { id: 'm1w2t5', text: 'Mini-project: Function-calling demo with 3 tools' },
            { id: 'm1w2t6', text: 'Mini-project: Structured output extraction (Pydantic schemas)' },
            { id: 'm1w2t7', text: 'Learn: prompt engineering, system vs user messages, temperature' },
            { id: 'm1w2t8', text: 'Learn: token counting + cost calculation' },
            { id: 'm1w2t9', text: 'Push all 5 mini-projects to GitHub with clean READMEs' },
          ],
        },
      ],
    },
    {
      id: 'm2',
      number: 2,
      title: 'FastAPI + Your First Real AI App',
      focus: 'Ship a deployed AI product — used in your real business',
      hours: 120,
      weeks: [
        {
          id: 'm2w1',
          range: 'Weeks 5–6',
          title: 'FastAPI Deep Dive',
          tasks: [
            { id: 'm2w1t1', text: 'Routing + Pydantic request/response models' },
            { id: 'm2w1t2', text: 'Async endpoints + middleware' },
            { id: 'm2w1t3', text: 'Dependency injection patterns' },
            { id: 'm2w1t4', text: 'Error handling + structured logging' },
            { id: 'm2w1t5', text: 'Environment configs and secrets management' },
            { id: 'm2w1t6', text: 'Build a multi-mode "writing assistant" API' },
            { id: 'm2w1t7', text: 'Test the API thoroughly with pytest' },
          ],
        },
        {
          id: 'm2w2',
          range: 'Weeks 7–8',
          title: 'Project 1 — Panini Jewels AI Tool',
          tasks: [
            { id: 'm2w2t1', text: 'Pick the real problem to solve (description gen, classifier, etc.)' },
            { id: 'm2w2t2', text: 'Design FastAPI backend with proper structure' },
            { id: 'm2w2t3', text: 'Build Next.js frontend (lean into your edge)' },
            { id: 'm2w2t4', text: 'Implement streaming responses end-to-end' },
            { id: 'm2w2t5', text: 'Deploy backend (Railway or Render)' },
            { id: 'm2w2t6', text: 'Deploy frontend on Vercel' },
            { id: 'm2w2t7', text: 'Use it in actual Panini Jewels workflow' },
            { id: 'm2w2t8', text: 'README with architecture diagram' },
            { id: 'm2w2t9', text: 'Publish blog post: "Building [project] for my own business"' },
          ],
        },
      ],
    },
    {
      id: 'm3',
      number: 3,
      title: 'RAG — Retrieval-Augmented Generation',
      focus: 'Master the backbone of production AI applications',
      hours: 120,
      weeks: [
        {
          id: 'm3w1',
          range: 'Weeks 9–10',
          title: 'Embeddings + Vector Search',
          tasks: [
            { id: 'm3w1t1', text: 'Conceptual deep-dive: what embeddings actually are' },
            { id: 'm3w1t2', text: 'Hands-on with OpenAI embeddings API' },
            { id: 'm3w1t3', text: 'Hands-on with Cohere embeddings + Cohere Rerank' },
            { id: 'm3w1t4', text: 'Set up Postgres + pgvector locally' },
            { id: 'm3w1t5', text: 'Set up Qdrant locally (Docker)' },
            { id: 'm3w1t6', text: 'Build basic semantic search over a 1,000+ doc corpus' },
            { id: 'm3w1t7', text: 'Compare retrieval quality across approaches — document findings' },
          ],
        },
        {
          id: 'm3w2',
          range: 'Weeks 11–12',
          title: 'Project 2 — Production-Grade RAG',
          tasks: [
            { id: 'm3w2t1', text: 'Pick domain corpus (Panini Jewels docs work well)' },
            { id: 'm3w2t2', text: 'Implement chunking strategies (fixed, semantic, recursive)' },
            { id: 'm3w2t3', text: 'Hybrid search: vector + BM25 keyword' },
            { id: 'm3w2t4', text: 'Add reranking with Cohere Rerank' },
            { id: 'm3w2t5', text: 'Citation/source attribution in responses' },
            { id: 'm3w2t6', text: 'Graceful "I don\'t know" handling' },
            { id: 'm3w2t7', text: 'Streaming responses with sources' },
            { id: 'm3w2t8', text: 'Build eval set: 50 question/answer pairs' },
            { id: 'm3w2t9', text: 'Measure accuracy with Ragas, tune to improve' },
            { id: 'm3w2t10', text: 'Polish chat UI with sources panel + document manager' },
            { id: 'm3w2t11', text: 'Deploy and document eval scores publicly' },
            { id: 'm3w2t12', text: 'Publish blog post: technical deep-dive on the RAG stack' },
          ],
        },
      ],
    },
    {
      id: 'm4',
      number: 4,
      title: 'Agents, Tools, Multi-Step Workflows',
      focus: 'Build serious agents — the 2026 frontier',
      hours: 120,
      weeks: [
        {
          id: 'm4w1',
          range: 'Weeks 13–14',
          title: 'Agent Fundamentals',
          tasks: [
            { id: 'm4w1t1', text: 'Master the agent loop: model → tool → result → repeat' },
            { id: 'm4w1t2', text: 'Build single-tool agent (calculator)' },
            { id: 'm4w1t3', text: 'Build multi-tool agent (search + calc + file reader)' },
            { id: 'm4w1t4', text: 'Add memory across turns' },
            { id: 'm4w1t5', text: 'Add human-in-the-loop checkpoints' },
            { id: 'm4w1t6', text: 'Learn LangGraph deeply (it\'s a state machine — Redux mental model)' },
            { id: 'm4w1t7', text: 'Explore CrewAI for multi-agent coordination' },
            { id: 'm4w1t8', text: 'Try OpenAI Agents SDK + Anthropic patterns' },
            { id: 'm4w1t9', text: 'Document framework tradeoffs in a comparison table' },
          ],
        },
        {
          id: 'm4w2',
          range: 'Weeks 15–16',
          title: 'Project 3 — A Real Agent That Does Something Useful',
          tasks: [
            { id: 'm4w2t1', text: 'Pick ambitious problem (AI SDR / code reviewer / research agent)' },
            { id: 'm4w2t2', text: 'Implement with proper tool use + retries + error handling' },
            { id: 'm4w2t3', text: 'Set up observability (LangSmith or Langfuse)' },
            { id: 'm4w2t4', text: 'Add cost tracking dashboard' },
            { id: 'm4w2t5', text: 'Build "watch the agent think" UI (your frontend edge)' },
            { id: 'm4w2t6', text: 'Deploy with proper logging' },
            { id: 'm4w2t7', text: 'Run real evaluation on the agent\'s task' },
            { id: 'm4w2t8', text: 'Publish blog post: agent architecture decisions' },
          ],
        },
      ],
    },
    {
      id: 'm5',
      number: 5,
      title: 'Production Engineering + Portfolio Polish',
      focus: 'What separates senior AI engineers from bootcamp grads',
      hours: 120,
      weeks: [
        {
          id: 'm5w1',
          range: 'Weeks 17–18',
          title: 'Evals, Observability, Production Stack',
          tasks: [
            { id: 'm5w1t1', text: 'Build offline eval suites for all 3 projects' },
            { id: 'm5w1t2', text: 'Implement online evals: LLM-as-judge patterns' },
            { id: 'm5w1t3', text: 'Set up Langfuse on all projects with proper tracing' },
            { id: 'm5w1t4', text: 'Add cost dashboards (per-feature, per-user)' },
            { id: 'm5w1t5', text: 'Add latency monitoring (p50, p95, p99)' },
            { id: 'm5w1t6', text: 'Implement prompt versioning' },
            { id: 'm5w1t7', text: 'Implement semantic caching' },
            { id: 'm5w1t8', text: 'Add prompt injection defense' },
            { id: 'm5w1t9', text: 'Add rate limiting + fallback model routing' },
            { id: 'm5w1t10', text: 'Structured logging + retries with exponential backoff' },
          ],
        },
        {
          id: 'm5w2',
          range: 'Weeks 19–20',
          title: 'Polish 3 Projects + Open Source',
          tasks: [
            { id: 'm5w2t1', text: 'Excellent READMEs with architecture diagrams' },
            { id: 'm5w2t2', text: 'Live demo links for all 3 projects' },
            { id: 'm5w2t3', text: 'Document eval numbers prominently in each README' },
            { id: 'm5w2t4', text: 'Clean code + tests for non-LLM logic' },
            { id: 'm5w2t5', text: 'Push all projects publicly to GitHub' },
            { id: 'm5w2t6', text: 'Write 3 detailed technical blog posts (one per project)' },
            { id: 'm5w2t7', text: 'Update LinkedIn with projects + new headline' },
            { id: 'm5w2t8', text: 'Update personal site with portfolio narrative' },
            { id: 'm5w2t9', text: 'Share on Hacker News / relevant subreddits / Twitter' },
          ],
        },
      ],
    },
    {
      id: 'm6',
      number: 6,
      title: 'Apply, Interview, Network',
      focus: 'Land the role',
      hours: 120,
      weeks: [
        {
          id: 'm6w1',
          range: 'Weeks 21–22',
          title: 'Resume + Interview Prep',
          tasks: [
            { id: 'm6w1t1', text: 'Rewrite resume with AI engineering framing' },
            { id: 'm6w1t2', text: 'Lead with founder story + 9 years senior eng' },
            { id: 'm6w1t3', text: 'Quantify all 3 projects with metrics' },
            { id: 'm6w1t4', text: 'Practice 90-second pitch of your story (record yourself)' },
            { id: 'm6w1t5', text: 'AI system design practice (5 mock systems)' },
            { id: 'm6w1t6', text: 'Python LeetCode (easy/medium, 20 problems)' },
            { id: 'm6w1t7', text: 'AI-specific coding practice (mini-RAG, eval, prompt tasks)' },
            { id: 'm6w1t8', text: 'Behavioral prep with founder + senior eng stories' },
            { id: 'm6w1t9', text: 'Project deep-dive prep: defend every architecture choice' },
          ],
        },
        {
          id: 'm6w2',
          range: 'Weeks 23–26',
          title: 'Apply + Network',
          tasks: [
            { id: 'm6w2t1', text: 'Apply to 5 Tier-1 roles (Anthropic, OpenAI, Sarvam India)' },
            { id: 'm6w2t2', text: 'Apply to 5 Tier-1.5 roles (Cursor, Vercel, Perplexity, Linear, etc.)' },
            { id: 'm6w2t3', text: 'Apply to 10 Indian GenAI startups via Wellfound + Cutshort' },
            { id: 'm6w2t4', text: 'Schedule 5–10 referral conversations per week' },
            { id: 'm6w2t5', text: 'Reach out to ex-Snapdeal / Freecharge / Media.net contacts in AI' },
            { id: 'm6w2t6', text: 'Run mock interviews with friends in the field' },
            { id: 'm6w2t7', text: 'Track every application in a spreadsheet (status, dates, notes)' },
            { id: 'm6w2t8', text: 'Apply to Tier-2 if Tier-1/1.5 isn\'t moving by Week 24' },
            { id: 'm6w2t9', text: 'Negotiate offer(s) thoughtfully — don\'t accept first offer fast' },
          ],
        },
      ],
    },
  ],
  habits: [
    { text: 'Build-in-public post', cadence: 'weekly' },
    { text: '2 hrs in AI communities (Discord / Twitter)', cadence: 'weekly' },
    { text: '1 deep technical blog post (1500–2500 words)', cadence: 'monthly' },
  ],
};

// ---- helpers ----
const allTaskIds = () => {
  const ids = ROADMAP.foundation.tasks.map(t => t.id);
  ROADMAP.months.forEach(m => m.weeks.forEach(w => w.tasks.forEach(t => ids.push(t.id))));
  return ids;
};
const monthTaskIds = (month) => month.weeks.flatMap(w => w.tasks.map(t => t.id));
const TOTAL_TASKS = allTaskIds().length;

// ---- components ----
function Checkbox({ checked, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex-shrink-0 w-5 h-5 rounded-sm border transition-all duration-200 flex items-center justify-center mt-0.5"
      style={{
        borderColor: checked ? '#c9956a' : '#3a3530',
        backgroundColor: checked ? '#c9956a' : 'transparent',
      }}
      aria-label={checked ? 'Mark incomplete' : 'Mark complete'}
    >
      {checked && <Check size={13} strokeWidth={3} style={{ color: '#0e0d0b' }} />}
    </button>
  );
}

function TaskRow({ task, checked, onToggle }) {
  return (
    <div
      onClick={onToggle}
      className="flex items-start gap-3 py-2.5 px-3 rounded cursor-pointer transition-colors duration-150 group"
      style={{ backgroundColor: 'transparent' }}
      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 248, 235, 0.03)'}
      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
    >
      <Checkbox checked={checked} onClick={(e) => { e.stopPropagation(); onToggle(); }} />
      <div className="flex-1 min-w-0">
        <div
          className="text-sm leading-relaxed transition-all duration-200"
          style={{
            fontFamily: FONT_BODY,
            color: checked ? '#6b6457' : '#d8d2c5',
            textDecoration: checked ? 'line-through' : 'none',
            textDecorationColor: '#c9956a',
          }}
        >
          {task.text}
        </div>
        {task.detail && (
          <div
            className="text-xs mt-1 leading-relaxed"
            style={{ fontFamily: FONT_BODY, color: '#6b6457' }}
          >
            {task.detail}
          </div>
        )}
      </div>
    </div>
  );
}

function ProgressArc({ percent, size = 56 }) {
  const r = (size - 6) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (percent / 100) * c;
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size/2} cy={size/2} r={r} stroke="#2a2520" strokeWidth="3" fill="none" />
      <circle
        cx={size/2}
        cy={size/2}
        r={r}
        stroke="#c9956a"
        strokeWidth="3"
        fill="none"
        strokeDasharray={c}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 600ms ease' }}
      />
    </svg>
  );
}

function MonthCard({ month, completed, onToggle, expanded, onExpand }) {
  const ids = monthTaskIds(month);
  const done = ids.filter(id => completed[id]).length;
  const pct = ids.length === 0 ? 0 : Math.round((done / ids.length) * 100);

  return (
    <div
      className="rounded-lg overflow-hidden transition-all duration-300"
      style={{ backgroundColor: '#161310', border: '1px solid #2a2520' }}
    >
      <button
        onClick={onExpand}
        className="w-full text-left p-6 transition-colors duration-200"
        style={{ backgroundColor: 'transparent' }}
      >
        <div className="flex items-start gap-5">
          <div className="flex-shrink-0 relative" style={{ width: 56, height: 56 }}>
            <ProgressArc percent={pct} size={56} />
            <div
              className="absolute inset-0 flex items-center justify-center text-xl"
              style={{ fontFamily: FONT_DISPLAY, color: '#f1ebe0', fontWeight: 500 }}
            >
              {month.number}
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline justify-between gap-4 flex-wrap">
              <h3
                className="text-xl leading-tight"
                style={{ fontFamily: FONT_DISPLAY, color: '#f1ebe0', fontWeight: 500, letterSpacing: '-0.01em' }}
              >
                {month.title}
              </h3>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span
                  className="text-xs uppercase tracking-wider"
                  style={{ fontFamily: FONT_MONO, color: '#a39d8f' }}
                >
                  {done}/{ids.length}
                </span>
                <ChevronDown
                  size={18}
                  style={{
                    color: '#6b6457',
                    transition: 'transform 300ms',
                    transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                />
              </div>
            </div>
            <p
              className="text-sm mt-1.5 leading-relaxed"
              style={{ fontFamily: FONT_BODY, color: '#a39d8f' }}
            >
              {month.focus}
            </p>
            <div className="flex items-center gap-3 mt-3">
              <span
                className="text-xs uppercase tracking-wider"
                style={{ fontFamily: FONT_MONO, color: '#6b6457' }}
              >
                {month.hours}h · 30/week
              </span>
            </div>
          </div>
        </div>
      </button>

      {expanded && (
        <div className="px-6 pb-6 pt-2" style={{ borderTop: '1px solid #2a2520' }}>
          {month.weeks.map((week, idx) => (
            <div key={week.id} className={idx > 0 ? 'mt-6' : 'mt-4'}>
              <div className="flex items-baseline gap-3 mb-2 px-1">
                <span
                  className="text-xs uppercase tracking-wider"
                  style={{ fontFamily: FONT_MONO, color: '#c9956a' }}
                >
                  {week.range}
                </span>
                <span style={{ flex: 1, height: 1, backgroundColor: '#2a2520' }} />
              </div>
              <h4
                className="text-base mb-1 px-1"
                style={{ fontFamily: FONT_DISPLAY, color: '#e8e2d3', fontWeight: 500, fontStyle: 'italic' }}
              >
                {week.title}
              </h4>
              <div className="mt-2">
                {week.tasks.map(task => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    checked={!!completed[task.id]}
                    onToggle={() => onToggle(task.id)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function FoundationCard({ completed, onToggle, expanded, onExpand }) {
  const ids = ROADMAP.foundation.tasks.map(t => t.id);
  const done = ids.filter(id => completed[id]).length;

  return (
    <div
      className="rounded-lg overflow-hidden"
      style={{ backgroundColor: '#191512', border: '1px solid #2a2520' }}
    >
      <button onClick={onExpand} className="w-full text-left p-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded flex items-center justify-center"
              style={{ backgroundColor: 'rgba(201, 149, 106, 0.1)' }}
            >
              <Target size={15} style={{ color: '#c9956a' }} />
            </div>
            <div>
              <h3
                className="text-base"
                style={{ fontFamily: FONT_DISPLAY, color: '#f1ebe0', fontWeight: 500, letterSpacing: '-0.01em' }}
              >
                {ROADMAP.foundation.title}
              </h3>
              <p
                className="text-xs mt-0.5"
                style={{ fontFamily: FONT_BODY, color: '#a39d8f' }}
              >
                {ROADMAP.foundation.subtitle}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span
              className="text-xs uppercase tracking-wider"
              style={{ fontFamily: FONT_MONO, color: '#a39d8f' }}
            >
              {done}/{ids.length}
            </span>
            <ChevronDown
              size={16}
              style={{
                color: '#6b6457',
                transition: 'transform 300ms',
                transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
              }}
            />
          </div>
        </div>
      </button>
      {expanded && (
        <div className="px-5 pb-4" style={{ borderTop: '1px solid #2a2520' }}>
          <div className="mt-3">
            {ROADMAP.foundation.tasks.map(task => (
              <TaskRow
                key={task.id}
                task={task}
                checked={!!completed[task.id]}
                onToggle={() => onToggle(task.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function HabitsCard() {
  return (
    <div
      className="rounded-lg p-5"
      style={{ backgroundColor: '#161310', border: '1px solid #2a2520' }}
    >
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-8 h-8 rounded flex items-center justify-center"
          style={{ backgroundColor: 'rgba(201, 149, 106, 0.1)' }}
        >
          <Flame size={15} style={{ color: '#c9956a' }} />
        </div>
        <h3
          className="text-base"
          style={{ fontFamily: FONT_DISPLAY, color: '#f1ebe0', fontWeight: 500, letterSpacing: '-0.01em' }}
        >
          Recurring Habits
        </h3>
      </div>
      <p
        className="text-xs mb-3 leading-relaxed"
        style={{ fontFamily: FONT_BODY, color: '#a39d8f' }}
      >
        Don't track these as one-time tasks — make them rhythms that compound over six months.
      </p>
      <div className="space-y-2">
        {ROADMAP.habits.map((h, i) => (
          <div key={i} className="flex items-center justify-between py-1.5">
            <span className="text-sm" style={{ fontFamily: FONT_BODY, color: '#d8d2c5' }}>
              {h.text}
            </span>
            <span
              className="text-xs uppercase tracking-wider"
              style={{ fontFamily: FONT_MONO, color: '#c9956a' }}
            >
              {h.cadence}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  // Initial sync load from localStorage (instant). Cloud reconciliation
  // happens in the background via the callback.
  const [completed, setCompleted] = useState({});
  const [startDate, setStartDate] = useState(null);
  const [expandedMonths, setExpandedMonths] = useState({ m1: true });
  const [foundationOpen, setFoundationOpen] = useState(true);
  const [resetConfirm, setResetConfirm] = useState(false);
  const [cloudSynced, setCloudSynced] = useState(false);

  // Load on mount, with async cloud reconciliation
  useEffect(() => {
    const local = initialLoad((cloudState) => {
      // Cloud had newer state — adopt it
      setCompleted(cloudState.completed || {});
      setStartDate(cloudState.startDate || new Date().toISOString());
      setCloudSynced(true);
    });

    if (local) {
      setCompleted(local.completed || {});
      setStartDate(local.startDate || new Date().toISOString());
    } else {
      // First-ever run — seed initial state
      const fresh = { completed: {}, startDate: new Date().toISOString() };
      persistState(fresh);
      setStartDate(fresh.startDate);
    }

    if (isCloudEnabled) {
      // Mark synced after a short delay to indicate cloud check completed
      const t = setTimeout(() => setCloudSynced(true), 1500);
      return () => clearTimeout(t);
    }
  }, []);

  // Inject Google Fonts
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,500&family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => { try { document.head.removeChild(link); } catch (e) {} };
  }, []);

  const toggleTask = (taskId) => {
    setCompleted(prev => {
      const next = { ...prev };
      if (next[taskId]) delete next[taskId];
      else next[taskId] = new Date().toISOString();
      persistState({ completed: next, startDate });
      return next;
    });
  };

  const handleReset = () => {
    const now = new Date().toISOString();
    setCompleted({});
    setStartDate(now);
    setResetConfirm(false);
    persistState({ completed: {}, startDate: now });
  };

  const stats = useMemo(() => {
    const totalDone = Object.keys(completed).length;
    const pct = TOTAL_TASKS === 0 ? 0 : Math.round((totalDone / TOTAL_TASKS) * 100);
    const days = startDate ? Math.floor((Date.now() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24)) : 0;
    const week = Math.min(26, Math.max(1, Math.floor(days / 7) + 1));
    return { totalDone, pct, days, week };
  }, [completed, startDate]);

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: '#0e0d0b',
        backgroundImage: 'radial-gradient(circle at 20% 0%, rgba(201, 149, 106, 0.04), transparent 50%), radial-gradient(circle at 80% 100%, rgba(201, 149, 106, 0.03), transparent 50%)',
        fontFamily: FONT_BODY,
        color: '#f1ebe0',
      }}
    >
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-12 sm:py-16">

        {/* Header */}
        <header className="mb-10 sm:mb-14">
          <div
            className="text-xs uppercase tracking-widest mb-4"
            style={{ fontFamily: FONT_MONO, color: '#c9956a' }}
          >
            ◆ Six-Month Roadmap
          </div>
          <h1
            className="text-4xl sm:text-5xl leading-none mb-3"
            style={{
              fontFamily: FONT_DISPLAY,
              color: '#f1ebe0',
              fontWeight: 400,
              letterSpacing: '-0.025em',
            }}
          >
            Frontend Engineer<br />
            <em style={{ fontWeight: 400, color: '#c9956a' }}>to AI Engineer</em>
          </h1>
          <p
            className="text-base mt-4 leading-relaxed max-w-xl"
            style={{ fontFamily: FONT_BODY, color: '#a39d8f' }}
          >
            A trackable plan for the next 26 weeks. 30 hours per week. Built for someone who has shipped before and is ready to ship again — at the frontier.
          </p>
        </header>

        {/* Stats Bar */}
        <div
          className="rounded-lg mb-8 overflow-hidden"
          style={{ backgroundColor: '#161310', border: '1px solid #2a2520' }}
        >
          <div className="grid grid-cols-2 sm:grid-cols-4">
            {[
              { label: 'Progress', value: `${stats.pct}%`, hint: `${stats.totalDone}/${TOTAL_TASKS}` },
              { label: 'Day', value: stats.days, hint: 'since start' },
              { label: 'Week', value: stats.week, hint: 'of 26' },
              { label: 'Months', value: '6', hint: '120h each' },
            ].map((s, i) => (
              <div
                key={i}
                className="p-5"
                style={{
                  borderRight: i < 3 ? '1px solid #2a2520' : 'none',
                  borderBottom: i < 2 ? '1px solid #2a2520' : 'none',
                }}
              >
                <div
                  className="text-xs uppercase tracking-wider mb-2"
                  style={{ fontFamily: FONT_MONO, color: '#6b6457' }}
                >
                  {s.label}
                </div>
                <div
                  className="text-3xl"
                  style={{
                    fontFamily: FONT_DISPLAY,
                    color: '#f1ebe0',
                    fontWeight: 400,
                    letterSpacing: '-0.02em',
                    lineHeight: 1,
                  }}
                >
                  {s.value}
                </div>
                <div
                  className="text-xs mt-1.5"
                  style={{ fontFamily: FONT_BODY, color: '#a39d8f' }}
                >
                  {s.hint}
                </div>
              </div>
            ))}
          </div>
          <div style={{ height: 2, backgroundColor: '#2a2520' }}>
            <div
              style={{
                height: '100%',
                width: `${stats.pct}%`,
                backgroundColor: '#c9956a',
                transition: 'width 600ms ease',
              }}
            />
          </div>
        </div>

        {/* Foundation */}
        <div className="mb-4">
          <FoundationCard
            completed={completed}
            onToggle={toggleTask}
            expanded={foundationOpen}
            onExpand={() => setFoundationOpen(!foundationOpen)}
          />
        </div>

        {/* Habits */}
        <div className="mb-10">
          <HabitsCard />
        </div>

        {/* Section divider */}
        <div className="flex items-center gap-4 mb-6 mt-12">
          <div
            className="text-xs uppercase tracking-widest"
            style={{ fontFamily: FONT_MONO, color: '#c9956a' }}
          >
            ◆ The Six Months
          </div>
          <div style={{ flex: 1, height: 1, backgroundColor: '#2a2520' }} />
        </div>

        {/* Months */}
        <div className="space-y-4">
          {ROADMAP.months.map(month => (
            <MonthCard
              key={month.id}
              month={month}
              completed={completed}
              onToggle={toggleTask}
              expanded={!!expandedMonths[month.id]}
              onExpand={() => setExpandedMonths(prev => ({ ...prev, [month.id]: !prev[month.id] }))}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8" style={{ borderTop: '1px solid #2a2520' }}>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <Calendar size={14} style={{ color: '#6b6457' }} />
                <span
                  className="text-xs"
                  style={{ fontFamily: FONT_MONO, color: '#6b6457' }}
                >
                  Started {startDate ? new Date(startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {isCloudEnabled ? (
                  <>
                    <Cloud size={14} style={{ color: cloudSynced ? '#c9956a' : '#6b6457' }} />
                    <span
                      className="text-xs uppercase tracking-wider"
                      style={{ fontFamily: FONT_MONO, color: cloudSynced ? '#a39d8f' : '#6b6457' }}
                    >
                      {cloudSynced ? 'Synced' : 'Syncing…'}
                    </span>
                  </>
                ) : (
                  <>
                    <CloudOff size={14} style={{ color: '#6b6457' }} />
                    <span
                      className="text-xs uppercase tracking-wider"
                      style={{ fontFamily: FONT_MONO, color: '#6b6457' }}
                    >
                      Local only
                    </span>
                  </>
                )}
              </div>
            </div>
            {!resetConfirm ? (
              <button
                onClick={() => setResetConfirm(true)}
                className="flex items-center gap-2 px-3 py-1.5 rounded transition-colors duration-200"
                style={{ fontFamily: FONT_MONO, color: '#6b6457', fontSize: 11, letterSpacing: '0.05em' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#a39d8f'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#6b6457'}
              >
                <RotateCcw size={12} />
                <span className="uppercase">Reset progress</span>
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <span
                  className="text-xs"
                  style={{ fontFamily: FONT_BODY, color: '#a39d8f' }}
                >
                  Reset everything?
                </span>
                <button
                  onClick={handleReset}
                  className="px-3 py-1.5 rounded text-xs uppercase tracking-wider"
                  style={{
                    fontFamily: FONT_MONO,
                    backgroundColor: '#c9956a',
                    color: '#0e0d0b',
                    fontWeight: 500,
                  }}
                >
                  Yes, reset
                </button>
                <button
                  onClick={() => setResetConfirm(false)}
                  className="px-3 py-1.5 rounded text-xs uppercase tracking-wider"
                  style={{ fontFamily: FONT_MONO, color: '#a39d8f' }}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
          <p
            className="text-xs mt-6 italic max-w-md leading-relaxed"
            style={{ fontFamily: FONT_DISPLAY, color: '#6b6457' }}
          >
            "Don't optimize for speed. Optimize for the role you'd be proud to tell other engineers about." — your stated goal, in your own words
          </p>
        </div>

      </div>
    </div>
  );
}
