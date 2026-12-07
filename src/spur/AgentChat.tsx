import { ArrowLeft, CheckCheck, SendHorizontal, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { SpurMark } from './Shell'

type Msg = { from: 'me' | 'agent'; text: string; time: string }

// Scripted for the concept. In Spur these come from the agent trained on the brand's site.
const SCRIPT: Record<string, string> = {
  'Which roast for a French press?':
    'For a French press, try our Monsoon Malabar medium-dark, coarse grind. It’s smooth and chocolatey with low acidity. Want me to add a 250 g bag to your cart?',
  'Where is my order?':
    'Happy to check! Share your order number (it starts with #KC) and I’ll pull up the tracking link.',
  'Do you offer cash on delivery?':
    'Yes, cash on delivery is available on orders up to ₹3,000 across India. Prepaid orders ship a day faster.',
}
const CHIPS = Object.keys(SCRIPT)
const FALLBACK =
  'In the real product your agent answers this from the 20 pages it read on kaapiandco.com. This concept only has a few scripted replies. Try one of the suggestions.'

const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

export function AgentChat({ onClose }: { onClose: () => void }) {
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: 'agent', text: 'Hi! I’m the Kaapi & Co. assistant ☕ Ask me about coffee, orders or delivery.', time: now() },
  ])
  const [typing, setTyping] = useState(false)
  const [draft, setDraft] = useState('')
  const end = useRef<HTMLDivElement>(null)

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [msgs, typing])
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])

  const ask = (text: string) => {
    if (!text.trim() || typing) return
    setMsgs((m) => [...m, { from: 'me', text, time: now() }])
    setDraft('')
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMsgs((m) => [...m, { from: 'agent', text: SCRIPT[text] ?? FALLBACK, time: now() }])
    }, 1100)
  }

  const asked = new Set(msgs.filter((m) => m.from === 'me').map((m) => m.text))

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal aria-label="Test your agent">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="rise relative flex h-full w-full max-w-[420px] flex-col bg-white shadow-2xl">
        <div className="flex items-start gap-3 border-b border-line px-4 py-3">
          <div className="min-w-0 flex-1">
            <h3 className="text-[15px] font-semibold">Test your agent</h3>
            <p className="text-[13px] text-ink-2">This is how it looks to a customer on WhatsApp. Nothing is sent to anyone.</p>
          </div>
          <button onClick={onClose} className="rounded-ctl p-1.5 hover:bg-black/5" aria-label="Close"><X size={18} /></button>
        </div>

        {/* WhatsApp-style phone */}
        <div className="flex min-h-0 flex-1 flex-col bg-wa-bg">
          <div className="flex items-center gap-2.5 bg-wa-head px-3 py-2.5 text-white">
            <ArrowLeft size={18} />
            <span className="grid size-8 place-items-center rounded-full bg-white text-brand"><SpurMark size={18} /></span>
            <div className="leading-tight">
              <div className="text-sm font-medium">Kaapi &amp; Co.</div>
              <div className="text-[11px] opacity-80">{typing ? 'typing…' : 'Business account'}</div>
            </div>
          </div>

          <div className="min-h-0 flex-1 space-y-1.5 overflow-y-auto px-3 py-3">
            {msgs.map((m, i) => (
              <div key={i} className={`rise flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[82%] rounded-[8px] px-2.5 pt-1.5 pb-1 text-[14px] leading-snug shadow-[0_1px_0.5px_rgb(0_0_0/0.13)] ${m.from === 'me' ? 'rounded-tr-none bg-wa-out' : 'rounded-tl-none bg-white'}`}>
                  {m.text}
                  <span className="float-right mt-1.5 ml-2 inline-flex items-center gap-0.5 text-[10px] text-black/45">
                    {m.time}{m.from === 'me' && <CheckCheck size={13} className="text-sky-500" />}
                  </span>
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex"><div className="flex gap-1 rounded-[8px] rounded-tl-none bg-white px-3 py-2.5">
                {[0, 1, 2].map((d) => <span key={d} className="typing-dot size-1.5 rounded-full bg-black/50" style={{ animationDelay: `${d * 0.15}s` }} />)}
              </div></div>
            )}
            <div ref={end} />
          </div>

          <div className="flex flex-wrap gap-1.5 px-3 pb-2">
            {CHIPS.filter((c) => !asked.has(c)).map((c) => (
              <button key={c} onClick={() => ask(c)} className="rounded-full bg-white px-3 py-1.5 text-[13px] text-wa-head shadow-sm hover:bg-wa-out">{c}</button>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); ask(draft) }} className="flex items-center gap-2 px-2 pb-2">
            <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ask anything a customer would…"
              className="h-10 min-w-0 flex-1 rounded-full bg-white px-4 text-sm outline-none placeholder:text-black/40" />
            <button className="grid size-10 place-items-center rounded-full bg-wa text-white disabled:opacity-60" disabled={!draft.trim() || typing} aria-label="Send">
              <SendHorizontal size={17} />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
