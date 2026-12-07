import { ArrowRight, ExternalLink } from 'lucide-react'
import type { ReactNode } from 'react'

const REPO = 'https://github.com/Naman7275/spur-first-run'

function Shot({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure>
      <img src={src} alt={alt} loading="lazy" className="w-full rounded-card bg-white ring-1 ring-line" />
      {caption && <figcaption className="mt-2 text-[13px] text-ink-2">{caption}</figcaption>}
    </figure>
  )
}

function Section({ id, eyebrow, title, children }: { id?: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="border-t border-line py-12">
      <div className="text-xs font-medium uppercase tracking-wide text-brand">{eyebrow}</div>
      <h2 className="mt-1.5 text-[22px] font-semibold tracking-[-0.01em]">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  )
}

const PROBLEMS: [string, string][] = [
  ['Two messages that contradict each other',
    'The top strip says “Your trial hasn’t started. Connect a channel to start it”. Right below, a red card says “Spur is in view-only mode… Choose a plan”. A brand that was promised “14 days, no card” is asked to pay before the trial has even begun.'],
  ['Red means “something broke”',
    'The first thing a new brand sees in colour is an error. Nothing is broken. They just haven’t connected yet.'],
  ['Five ways to say the same thing',
    'The strip, the blue card, the Channels list and the empty Inbox all say “connect a channel”, with different buttons. None of them says which one to press first.'],
  ['A wall of zeros',
    '“0 conversations”, “0 waiting · everyone answered”, “You’re all caught up”, “Everything else is running”. These are good messages for a running store, but on day one they read as “nothing works”.'],
  ['The hardest question hides behind “Connect”',
    '“Where is your WhatsApp number today?” asks a new brand to choose between “a fresh number”, “another API provider” and “keep using the WhatsApp Business app”. The tips that actually decide it sit under the cards. Pick wrong and you risk your existing chats, so people stall here.'],
]

const CHANGES: [string, string, string][] = [
  ['One honest trial strip', 'Red view-only card + blue trial strip',
    '“Free trial, not started yet. Your 14 days start when WhatsApp is connected, so setup time doesn’t count. No card needed.” Plans are a quiet link, not an error. The promise the brand signed up for is the first thing they read.'],
  ['One checklist, one next step', 'Five scattered connect buttons',
    '“Go live in 3 steps”: the agent (already done, so the brand starts with a win), Connect WhatsApp, then send yourself a test message. Only the current step is expanded and has a primary button.'],
  ['Two plain questions instead of three jargon cards', '“Where is your WhatsApp number today?”',
    '“How do you reply to customers on WhatsApp today?” and, if it’s a phone, “Which app is on that phone?” (with a tip: a small “B” on the icon means Business). The answer gives you one way to connect, plus what happens to your chats and what to keep handy. All three options are still one click away under “Compare”.'],
  ['Test the agent where customers will see it', 'Agent preview only during onboarding',
    '“Test it like a customer” opens the agent inside a WhatsApp-style chat. Seeing your own brand answer on WhatsApp is the moment that makes connecting feel worth it.'],
  ['Show what turns on, not zeros', '0s, “all caught up”, “everything is running”',
    'Inbox, cart recovery and broadcasts each say what they’ll do, tagged “Turns on after you connect”. Once connected, the same cards flip to “On”.'],
]

export function DesignPage() {
  return (
    <div className="min-h-dvh bg-canvas">
      <header className="sticky top-0 z-30 border-b border-line bg-topbar/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1000px] items-center gap-3 px-4 py-2.5 sm:px-6">
          <a href="#/" className="text-sm font-semibold">Spur · first-run Home</a>
          <span className="hidden rounded-full bg-white px-2 py-0.5 text-[11px] text-ink-2 ring-1 ring-line sm:inline">Concept by Naman Raj · not affiliated with Spur</span>
          <a href="#/" className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-ctl bg-brand px-3 text-[13px] font-medium text-white hover:bg-brand-hover">
            Try the build <ArrowRight size={14} />
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-[1000px] px-4 sm:px-6">
        <div className="py-12">
          <h1 className="max-w-[720px] text-[32px] leading-tight font-semibold tracking-[-0.02em] sm:text-[40px]">
            A new brand’s first minutes in Spur should end on WhatsApp, not on “Choose a plan”.
          </h1>
          <p className="mt-4 max-w-[640px] text-[17px] text-ink-2">
            I signed up as a new D2C brand, skipped the channel step the way many people will, and landed on Home.
            This is a redesign of that first-run Home, the state before any channel is connected, and of the WhatsApp number question that stops people from connecting.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-[13px]">
            {['Before: 11 screens from a fresh trial, 7 Dec 2026', 'After: working React build in Spur’s look', 'Scope: first-run Home + connect WhatsApp'].map((t) => (
              <span key={t} className="rounded-full bg-white px-3 py-1 ring-1 ring-line">{t}</span>
            ))}
          </div>
        </div>

        <Section eyebrow="Before" title="What a new brand sees after “Skip for now”">
          <div className="grid gap-5 md:grid-cols-2">
            <Shot src="before/10-home-first-run.jpg" alt="Spur Home before: trial strip, red view-only card, blue connect card" caption="Home, top: “trial hasn’t started” next to “view-only mode, choose a plan”." />
            <Shot src="before/11-home-lower.jpg" alt="Spur Home before: zero states" caption="Home, lower: zeros, “You’re all caught up”, three more Connect links." />
            <Shot src="before/07-where-is-your-number.jpg" alt="Spur's where is your WhatsApp number today screen" caption="The question behind “Connect WhatsApp”: three technical options, with the tips that decide it under the cards." />
            <Shot src="before/06-pick-channel-bottom.jpg" alt="Channel step bottom with Connect WhatsApp and Skip" caption="“Your 14-day trial starts when you connect”, so many brands skip and explore first." />
          </div>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {PROBLEMS.map(([t, b], i) => (
              <li key={t} className="card p-4">
                <div className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink text-xs font-semibold text-white">{i + 1}</span>
                  <div><h3 className="text-[15px] font-semibold">{t}</h3><p className="mt-1 text-sm text-ink-2">{b}</p></div>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section eyebrow="The bet" title="If Home only does one thing on day one, it should get WhatsApp connected">
          <p className="max-w-[680px] text-[15px] text-ink-2">
            Nothing in Spur works until a channel is connected, and the trial clock only starts then. So the first-run Home shouldn’t look like a dashboard.
            It should be a short, honest path: you’ve got an agent, connect the number, see it answer. Everything else waits.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
            {['Lands on Home', 'Sees “trial not started, no card”', '2 plain questions', 'One recommended way + what happens to chats', 'Meta window (unchanged)', 'Test message on own phone', 'Live, trial day 1'].map((s, i, a) => (
              <span key={s} className="flex items-center gap-2">
                <span className={`rounded-full px-3 py-1.5 ${i === 2 || i === 3 ? 'bg-brand text-white' : 'bg-white ring-1 ring-line'}`}>{s}</span>
                {i < a.length - 1 && <ArrowRight size={14} className="text-ink-3" />}
              </span>
            ))}
          </div>
        </Section>

        <Section eyebrow="After" title="What changed and why">
          <div className="grid gap-5 md:grid-cols-2">
            <Shot src="after/01-home.png" alt="Redesigned Home with trial strip and 3-step checklist" caption="Home: one trial message, one checklist, one primary action." />
            <Shot src="after/02-guide-result.png" alt="Number guide result card" caption="Two questions in, the brand gets one way to connect, in plain words." />
            <Shot src="after/03-agent-chat.png" alt="Test your agent in a WhatsApp-style chat" caption="Test the agent the way a customer will see it." />
            <Shot src="after/04-live.png" alt="Home after connecting" caption="After connecting: trial day 1 of 14, cards flip to On." />
          </div>
          <div className="mt-8 grid gap-3">
            {CHANGES.map(([t, before, why], i) => (
              <div key={t} className="card grid gap-2 p-4 md:grid-cols-[220px_1fr] md:gap-6">
                <div>
                  <div className="text-xs font-medium text-ink-2">Change {i + 1}</div>
                  <h3 className="text-[15px] font-semibold">{t}</h3>
                  <div className="mt-1 text-[12px] text-ink-2 line-through decoration-ink-3">{before}</div>
                </div>
                <p className="text-sm text-ink-2">{why}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="Deliberately not changed (yet)" title="The left nav stays exactly as it is">
          <p className="max-w-[680px] text-[15px] text-ink-2">
            Thirteen nav items is a lot for someone with nothing connected, and hiding them on day one is tempting. I didn’t, for three reasons:
            agencies and returning users rely on it, the nav is how people learn what Spur can do, and it’s the kind of change I’d only make with data,
            like which nav items new workspaces click in their first week. The Meta “4 quick checks” screen also stays. It’s already good; this redesign only gets more people to it.
          </p>
        </Section>

        <Section eyebrow="How I’d know it worked" title="What I’d measure">
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              ['% of new workspaces with a channel connected in 24 h', 'The main number. Day-one connection is what starts the trial and every feature.'],
              ['Drop-off on the number question', 'Old 3-card screen vs. the 2 questions. Also, which answers people pick.'],
              ['Time from sign-up to first agent reply on WhatsApp', 'The real “aha”, not the first page view.'],
              ['Support chats and calls about “which number”', 'Should fall if the questions do their job.'],
            ].map(([t, b]) => (
              <li key={t} className="card p-4"><h3 className="text-sm font-semibold">{t}</h3><p className="mt-1 text-[13px] text-ink-2">{b}</p></li>
            ))}
          </ul>
        </Section>

        <footer className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line py-8 text-[13px] text-ink-2">
          <span>Naman Raj · namanraj.in</span>
          <a href={REPO} className="inline-flex items-center gap-1 font-medium text-brand hover:underline">Code on GitHub <ExternalLink size={12} /></a>
          <span>Brand, numbers and agent replies in the build are sample data. The Meta connection is simulated.</span>
        </footer>
      </main>
    </div>
  )
}
