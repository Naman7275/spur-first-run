import { ArrowRight, Check, ChevronDown, Clock, MessageCircle, RotateCcw, Smartphone, Undo2 } from 'lucide-react'
import { useState } from 'react'

export type Path = 'coexist' | 'coexist-move' | 'migrate' | 'fresh'

type Answer = 'phone' | 'tool' | 'none' | 'business' | 'regular'

const RESULTS: Record<Path, {
  title: string
  spurName: string
  what: string
  chats: string
  prep?: string
  need: string[]
}> = {
  coexist: {
    title: 'Keep your number and the app',
    spurName: 'Keep using the WhatsApp Business app on this number',
    what: 'Your team keeps replying from the phone. Spur and your AI agent work on the same number alongside it.',
    chats: 'Your chats stay on the phone. New chats also show up in Spur.',
    need: ['The phone with this number, to scan a code', 'Full access to your Meta business portfolio'],
  },
  'coexist-move': {
    title: 'Keep your number, switch to the Business app first',
    spurName: 'Keep using the WhatsApp Business app on this number',
    what: 'Spur can only connect to the WhatsApp Business app, not regular WhatsApp. Moving is free and your chats come along.',
    chats: 'Your chats move into the Business app with you, then new chats also show up in Spur.',
    prep: 'First: install WhatsApp Business on that phone and sign in with the same number.',
    need: ['The phone with this number, to scan a code', 'Full access to your Meta business portfolio'],
  },
  migrate: {
    title: 'Move your number from your current tool',
    spurName: 'With another API provider',
    what: 'Your number is already on the WhatsApp API through another tool. It moves to Spur and keeps its name and approved templates.',
    chats: 'Old chats stay in your current tool. New chats arrive in Spur.',
    prep: 'First: turn off two-step verification for this number in your current tool.',
    need: ['Access to your current tool’s settings', 'Full access to your Meta business portfolio'],
  },
  fresh: {
    title: 'Start with a new number',
    spurName: 'A fresh number',
    what: 'A new SIM or virtual number that has never been on WhatsApp. The cleanest start.',
    chats: 'Nothing to move. You start with an empty inbox.',
    need: ['A number that can get an SMS or call for the code', 'Full access to your Meta business portfolio'],
  },
}

function Option({ label, hint, onClick, icon }: { label: string; hint?: string; onClick: () => void; icon?: React.ReactNode }) {
  return (
    <button onClick={onClick}
      className="group flex w-full items-center gap-3 rounded-[8px] border border-line bg-white px-3.5 py-3 text-left transition hover:border-brand hover:bg-brand-tint">
      {icon && <span className="grid size-8 shrink-0 place-items-center rounded-full bg-canvas text-ink-2 group-hover:text-brand">{icon}</span>}
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium">{label}</span>
        {hint && <span className="mt-0.5 block text-[13px] text-ink-2">{hint}</span>}
      </span>
      <ArrowRight size={16} className="shrink-0 text-ink-3 group-hover:text-brand" />
    </button>
  )
}

function AppIcon({ business }: { business?: boolean }) {
  return (
    <span className="relative grid size-6 place-items-center rounded-full bg-wa text-white">
      <MessageCircle size={14} strokeWidth={2.4} />
      {business && <span className="absolute -right-1 -bottom-1 grid size-3.5 place-items-center rounded-full bg-white text-[9px] font-bold text-wa ring-1 ring-wa">B</span>}
    </span>
  )
}

export function NumberGuide({ onStart }: { onStart: (p: Path) => void }) {
  const [answers, setAnswers] = useState<Answer[]>([])
  const [compare, setCompare] = useState(false)

  const last = answers[answers.length - 1]
  const path: Path | null =
    last === 'tool' ? 'migrate'
      : last === 'none' ? 'fresh'
        : last === 'business' ? 'coexist'
          : last === 'regular' ? 'coexist-move'
            : null

  const push = (a: Answer) => setAnswers((s) => [...s, a])
  const back = () => setAnswers((s) => s.slice(0, -1))

  return (
    <div className="mt-4">
      <div className="mb-3 flex items-center gap-2 text-xs text-ink-2">
        <span className="hidden font-medium text-ink sm:inline">Which number will customers message?</span>
        <span className="whitespace-nowrap"><span className="hidden sm:inline">· </span>{path ? 'Answered' : `Question ${answers.length + 1}`}</span>
        {answers.length > 0 && (
          <button onClick={back} className="ml-auto inline-flex items-center gap-1 rounded-ctl px-1.5 py-0.5 font-medium text-brand hover:bg-brand-tint">
            <Undo2 size={13} /> Back
          </button>
        )}
      </div>

      {answers.length === 0 && (
        <div key="q1" className="rise">
          <p className="mb-2.5 text-[15px] font-medium">How do you reply to customers on WhatsApp today?</p>
          <div className="grid gap-2">
            <Option icon={<Smartphone size={16} />} label="From the WhatsApp app on a phone" hint="Someone on the team answers chats on their phone" onClick={() => push('phone')} />
            <Option icon={<RotateCcw size={16} />} label="Through another tool" hint="Like Wati, Interakt, AiSensy or Twilio" onClick={() => push('tool')} />
            <Option icon={<span className="text-sm font-semibold">+</span>} label="We don’t, we’ll use a new number" hint="A new SIM or virtual number" onClick={() => push('none')} />
          </div>
        </div>
      )}

      {answers.length === 1 && answers[0] === 'phone' && (
        <div key="q2" className="rise">
          <p className="mb-1 text-[15px] font-medium">Which app is on that phone?</p>
          <p className="mb-2.5 text-[13px] text-ink-2">Check the icon on the home screen. A small “B” means WhatsApp Business.</p>
          <div className="grid gap-2 sm:grid-cols-2">
            <Option icon={<AppIcon business />} label="WhatsApp Business" onClick={() => push('business')} />
            <Option icon={<AppIcon />} label="Regular WhatsApp" onClick={() => push('regular')} />
          </div>
        </div>
      )}

      {path && <Result key={path} path={path} onStart={() => onStart(path)} />}

      <button onClick={() => setCompare((c) => !c)}
        className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-ink-2 hover:text-ink">
        <ChevronDown size={14} className={`transition ${compare ? 'rotate-180' : ''}`} /> {compare ? 'Hide' : 'Compare'} all three ways to connect
      </button>
      {compare && <Compare current={path} onPick={(p) => setAnswers(p === 'migrate' ? ['tool'] : p === 'fresh' ? ['none'] : ['phone', 'business'])} />}
    </div>
  )
}

function Result({ path, onStart }: { path: Path; onStart: () => void }) {
  const r = RESULTS[path]
  return (
    <div className="rise rounded-[8px] bg-brand-tint p-4 ring-1 ring-brand-ring">
      <div className="text-[11px] font-medium uppercase tracking-wide text-brand">Your way to connect</div>
      <h4 className="mt-1 text-[17px] font-semibold">{r.title}</h4>
      <p className="mt-1 text-sm text-ink-2">{r.what}</p>

      <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
        <div className="rounded-[7px] bg-white p-3 ring-1 ring-line">
          <dt className="text-xs font-medium text-ink-2">Your existing chats</dt>
          <dd className="mt-0.5">{r.chats}</dd>
        </div>
        <div className="rounded-[7px] bg-white p-3 ring-1 ring-line">
          <dt className="text-xs font-medium text-ink-2">Keep handy</dt>
          <dd className="mt-0.5">
            <ul className="space-y-0.5">
              {r.need.map((n) => <li key={n} className="flex gap-1.5"><Check size={14} className="mt-[3px] shrink-0 text-ok" />{n}</li>)}
            </ul>
          </dd>
        </div>
      </dl>

      {r.prep && (
        <p className="mt-3 rounded-[7px] bg-warn-soft px-3 py-2 text-[13px] text-warn ring-1 ring-warn/20">{r.prep}</p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button onClick={onStart} className="inline-flex h-9 items-center gap-1.5 rounded-ctl bg-brand px-3.5 text-sm font-medium text-white hover:bg-brand-hover">
          {r.prep ? 'I’ve done that, connect' : 'Connect WhatsApp'} <ArrowRight size={15} />
        </button>
        <span className="inline-flex items-center gap-1 text-[13px] text-ink-2"><Clock size={13} /> About 5 minutes in Meta’s window</span>
      </div>
    </div>
  )
}

function Compare({ current, onPick }: { current: Path | null; onPick: (p: Path) => void }) {
  const rows: [Path, string, string][] = [
    ['coexist', 'Your team already replies from the WhatsApp Business app', 'Stays on the phone'],
    ['migrate', 'You’re on the WhatsApp API through another tool', 'Stay in the old tool'],
    ['fresh', 'You want a new, dedicated number', 'Nothing to move'],
  ]
  return (
    <div className="rise mt-2 overflow-hidden rounded-[8px] ring-1 ring-line">
      {rows.map(([p, when, chats]) => {
        const on = current === p || (p === 'coexist' && current === 'coexist-move')
        return (
          <button key={p} onClick={() => onPick(p)}
            className={`grid w-full gap-1 border-b border-line px-3.5 py-2.5 text-left text-sm last:border-0 sm:grid-cols-[1.1fr_1.4fr_0.9fr] sm:gap-3 ${on ? 'bg-brand-tint' : 'bg-white hover:bg-canvas'}`}>
            <span className="font-medium">{RESULTS[p].title}</span>
            <span className="text-ink-2">{when}</span>
            <span className="text-ink-2">Chats: {chats.toLowerCase()}</span>
          </button>
        )
      })}
    </div>
  )
}
