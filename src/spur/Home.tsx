import {
  ArrowRight, Bot, Check, Gift, Inbox, Loader2, Megaphone, MessageCircle,
  RotateCcw, ShoppingCart, Sparkles,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { AgentChat } from './AgentChat'
import { NumberGuide, type Path } from './NumberGuide'
import { Shell } from './Shell'

type Stage = 'setup' | 'connecting' | 'live' | 'tested'

function TrialStrip({ stage }: { stage: Stage }) {
  const started = stage === 'live' || stage === 'tested'
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-brand-ring/60 bg-brand-tint px-5 py-2.5 text-[13px]">
      <Gift size={15} className="text-brand" />
      {started ? (
        <span><b className="font-semibold">Free trial: day 1 of 14.</b> Everything is on. No card needed until you pick a plan.</span>
      ) : (
        <span><b className="font-semibold">Free trial, not started yet.</b> Your 14 days start when WhatsApp is connected, so setup time doesn’t count. No card needed.</span>
      )}
      <a href="#/" className="ml-auto font-medium text-brand hover:underline">See plans</a>
    </div>
  )
}

function Step({ n, state, title, meta, children }: {
  n: number; state: 'done' | 'active' | 'todo'; title: string; meta?: ReactNode; children?: ReactNode
}) {
  return (
    <li className="relative flex gap-3.5 px-5 py-4 [&:not(:last-child)]:border-b [&:not(:last-child)]:border-line">
      <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-xs font-semibold ${
        state === 'done' ? 'bg-ok text-white' : state === 'active' ? 'bg-brand text-white' : 'bg-canvas text-ink-2 ring-1 ring-line'}`}>
        {state === 'done' ? <Check size={14} strokeWidth={3} /> : n}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <h3 className={`text-[15px] font-semibold ${state === 'todo' ? 'text-ink-2' : ''}`}>{title}</h3>
          {meta && <span className="text-[13px] text-ink-2">{meta}</span>}
        </div>
        {children}
      </div>
    </li>
  )
}

function Unlock({ icon, title, body, live }: { icon: ReactNode; title: string; body: string; live: boolean }) {
  return (
    <div className="card p-4">
      <div className="flex items-center gap-2">
        <span className={`grid size-8 place-items-center rounded-[8px] ${live ? 'bg-ok-soft text-ok' : 'bg-canvas text-ink-2'}`}>{icon}</span>
        <h4 className="text-sm font-semibold">{title}</h4>
      </div>
      <p className="mt-2 text-[13px] text-ink-2">{body}</p>
      <span className={`mt-3 inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium ${live ? 'bg-ok-soft text-ok' : 'bg-canvas text-ink-2 ring-1 ring-line'}`}>
        {live ? 'On' : 'Turns on after you connect'}
      </span>
    </div>
  )
}

export function Home() {
  const [stage, setStage] = useState<Stage>('setup')
  const [path, setPath] = useState<Path | null>(null)
  const [chat, setChat] = useState(false)

  const connect = (p: Path) => {
    setPath(p)
    setStage('connecting')
    setTimeout(() => setStage('live'), 1800)
  }
  const live = stage === 'live' || stage === 'tested'
  const done = 1 + (live ? 1 : 0) + (stage === 'tested' ? 1 : 0)

  return (
    <Shell banner={<TrialStrip stage={stage} />}>
      <div className="mx-auto max-w-[760px] px-4 py-7 sm:px-6">
        <h1 className="text-2xl font-semibold tracking-[-0.01em]">
          {stage === 'tested' ? 'You’re live on WhatsApp 🎉' : 'Good afternoon, Naman'}
        </h1>
        <p className="mt-1 text-sm text-ink-2">
          {stage === 'tested'
            ? 'Your agent is answering Kaapi & Co. customers. New chats will show up in your Inbox.'
            : live
              ? 'One last check: message your number and watch your agent reply.'
              : 'Kaapi & Co. is two steps away from answering customers on WhatsApp.'}
        </p>

        {/* One checklist, one next action */}
        <section className="card mt-6 overflow-hidden" aria-labelledby="golive">
          <div className="flex items-center gap-3 px-5 pt-4 pb-3">
            <h2 id="golive" className="text-sm font-semibold">Go live in 3 steps</h2>
            <span className="text-[13px] text-ink-2">{done} of 3 done</span>
            <div className="ml-auto h-1.5 w-24 overflow-hidden rounded-full bg-canvas ring-1 ring-line sm:w-40">
              <div className="h-full rounded-full bg-ok transition-[width] duration-500" style={{ width: `${(done / 3) * 100}%` }} />
            </div>
          </div>
          <ol className="border-t border-line">
            <Step n={1} state="done" title="Your AI agent is ready" meta="Learned from 20 pages on kaapiandco.com">
              <button onClick={() => setChat(true)} className="mt-2 inline-flex items-center gap-1.5 rounded-ctl px-2 py-1 -ml-2 text-sm font-medium text-brand hover:bg-brand-tint">
                <Bot size={15} /> Test it like a customer <ArrowRight size={14} />
              </button>
            </Step>

            <Step n={2} state={live ? 'done' : 'active'} title="Connect WhatsApp"
              meta={live ? `Connected · +91 98xxx xxx21${path === 'coexist' || path === 'coexist-move' ? ' · app + Spur' : ''}` : 'Starts your 14-day trial'}>
              {stage === 'setup' && (
                <>
                  <p className="mt-1 text-sm text-ink-2">Two quick questions and we’ll tell you the right way to connect your number.</p>
                  <NumberGuide onStart={connect} />
                </>
              )}
              {stage === 'connecting' && (
                <div className="rise mt-3 flex items-center gap-2.5 rounded-[8px] bg-canvas px-3.5 py-3 text-sm ring-1 ring-line">
                  <Loader2 size={16} className="animate-spin text-brand" /> Finishing up in Meta’s window…
                  <span className="ml-auto text-[12px] text-ink-2">Concept: simulated</span>
                </div>
              )}
            </Step>

            <Step n={3} state={stage === 'tested' ? 'done' : live ? 'active' : 'todo'} title="Send yourself a test message"
              meta={stage === 'tested' ? 'Your agent replied' : live ? 'Takes 30 seconds' : undefined}>
              {stage === 'live' && (
                <div className="rise mt-2 flex flex-wrap items-center gap-3">
                  <p className="text-sm text-ink-2">Message your business number from your own phone and watch the agent answer.</p>
                  <a href={`https://wa.me/?text=${encodeURIComponent('Hi! Which roast is best for a French press?')}`}
                    onClick={(e) => { e.preventDefault(); setStage('tested') }}
                    className="inline-flex h-9 items-center gap-1.5 rounded-ctl bg-wa px-3.5 text-sm font-medium text-white hover:brightness-95">
                    <MessageCircle size={15} /> Open WhatsApp
                  </a>
                </div>
              )}
            </Step>
          </ol>
        </section>

        {/* What turns on — instead of a wall of zeros */}
        <section className="mt-8" aria-labelledby="unlocks">
          <h2 id="unlocks" className="text-sm font-semibold">{live ? 'Running now' : 'What turns on when you connect'}</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <Unlock live={live} icon={<Inbox size={16} />} title="Inbox"
              body="Every WhatsApp chat lands here. Your agent answers first and hands over to you when it’s unsure." />
            <Unlock live={live} icon={<ShoppingCart size={16} />} title="Cart recovery"
              body="A friendly WhatsApp nudge to shoppers who leave items in their cart." />
            <Unlock live={live} icon={<Megaphone size={16} />} title="Broadcasts"
              body="Send offers and launches to customers who opted in. ₹100 of free message credit is waiting." />
          </div>
        </section>

        <section className="mt-8 flex flex-wrap items-center gap-3 rounded-card border border-dashed border-line px-4 py-3 text-[13px] text-ink-2">
          <Sparkles size={15} className="text-brand" />
          Stuck? Book a call and we’ll connect it with you.
          <a href="#/" className="font-medium text-brand hover:underline">Book a call</a>
          <span className="hidden sm:inline">·</span>
          <a href="#/" className="font-medium text-brand hover:underline">Read the setup guide</a>
        </section>

        {stage !== 'setup' && (
          <button onClick={() => { setStage('setup'); setPath(null) }}
            className="mt-6 inline-flex items-center gap-1.5 text-[13px] text-ink-2 hover:text-ink">
            <RotateCcw size={13} /> Reset the demo
          </button>
        )}
      </div>

      {chat && <AgentChat onClose={() => setChat(false)} />}
    </Shell>
  )
}
