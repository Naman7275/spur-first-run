import {
  BarChart3, Bot, ChevronsUpDown, CreditCard, FileText, HelpCircle, Home, Inbox,
  Megaphone, Menu, MessageSquareReply, Package, PanelLeft, Search, Settings, Sparkles,
  Tags, Users, Workflow, X,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'

export function SpurMark({ size = 20 }: { size?: number }) {
  // Simplified bag-with-smile mark in Spur's style (not the original asset)
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M8 8V6.5a4 4 0 0 1 8 0V8h2a1.6 1.6 0 0 1 1.57 1.92l-1.3 6.4A3.6 3.6 0 0 1 14.75 19.2H9l-2.6 2.1a.8.8 0 0 1-1.3-.62V9.6A1.6 1.6 0 0 1 6.7 8Z"
        stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M9.6 13.2c1.3 1.3 3.5 1.3 4.8 0" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  )
}

const NAV: (string | [string, typeof Home])[] = [
  ['Home', Home], ['Inbox', Inbox], ['Analytics', BarChart3],
  'Engage', ['Broadcasts', Megaphone], ['Message Templates', FileText],
  'Automate', ['AI Agents', Bot], ['Workflows', Workflow], ['Comment to DM', MessageSquareReply],
  'Audience', ['Contacts', Users], ['Segments & Tags', Tags], ['Orders', Package], ['Payments', CreditCard],
]

function Sidebar({ onClose }: { onClose?: () => void }) {
  return (
    <nav className="flex h-full w-[215px] flex-col px-2 pb-3" aria-label="Main">
      <div className="flex h-14 items-center gap-2 px-2">
        <span className="grid size-8 place-items-center rounded-[8px] bg-brand text-white"><SpurMark /></span>
        <span className="text-[19px] font-semibold tracking-[-0.01em]">Spur</span>
        {onClose && (
          <button onClick={onClose} className="ml-auto rounded-ctl p-1.5 hover:bg-black/5" aria-label="Close menu"><X size={18} /></button>
        )}
      </div>
      <div className="flex flex-col gap-0.5">
        {NAV.map((item) =>
          typeof item === 'string' ? (
            <div key={item} className="mt-3 flex h-7 items-center px-2 text-[11px] font-medium uppercase tracking-wide text-ink-3">{item}</div>
          ) : (
            <a key={item[0]} href="#/" aria-current={item[0] === 'Home' ? 'page' : undefined}
              className={`flex h-8 items-center gap-2.5 rounded-ctl px-2 text-sm ${item[0] === 'Home' ? 'bg-brand-soft font-semibold text-brand-nav' : 'hover:bg-black/[0.04]'}`}>
              {(() => { const I = item[1]; return <I size={17} strokeWidth={1.9} /> })()}
              {item[0]}
            </a>
          ),
        )}
      </div>
      <div className="mt-auto flex flex-col gap-0.5">
        <a href="#/" className="flex h-8 items-center gap-2.5 rounded-ctl px-2 text-sm hover:bg-black/[0.04]"><Settings size={17} strokeWidth={1.9} />Settings</a>
      </div>
    </nav>
  )
}

export function Shell({ banner, children }: { banner?: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex min-h-dvh">
      <aside className="sticky top-0 hidden h-dvh shrink-0 lg:block"><Sidebar /></aside>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 bg-canvas shadow-xl"><Sidebar onClose={() => setOpen(false)} /></div>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col bg-canvas lg:border-l lg:border-line">
        <header className="sticky top-0 z-30 flex h-12 items-center gap-2 bg-topbar px-3">
          <button className="rounded-ctl p-1.5 hover:bg-black/5 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={18} /></button>
          <button className="hidden rounded-ctl p-1.5 hover:bg-black/5 lg:block" aria-label="Collapse sidebar"><PanelLeft size={18} /></button>
          <div className="flex h-8 min-w-0 max-w-[260px] flex-1 items-center gap-2 rounded-[7px] border border-line bg-white px-2.5 text-sm text-ink-2">
            <Search size={15} className="shrink-0" /><span className="truncate">Search pages, actions and settings…</span>
            <kbd className="ml-auto hidden whitespace-nowrap rounded border border-line bg-canvas px-1 text-[11px] sm:inline">Ctrl K</kbd>
          </div>
          <div className="ml-auto flex items-center gap-1">
            <button className="rounded-ctl p-1.5 hover:bg-black/5" aria-label="Help"><HelpCircle size={18} /></button>
            <button className="hidden rounded-ctl p-1.5 hover:bg-black/5 sm:block" aria-label="Ask AI"><Sparkles size={18} /></button>
            <div className="ml-1 flex items-center gap-2 rounded-ctl px-1.5 py-1 hover:bg-black/5">
              <span className="grid size-7 place-items-center rounded-full bg-canvas text-xs font-medium ring-1 ring-line">N</span>
              <span className="hidden text-left leading-tight sm:block">
                <span className="block text-[13px] font-medium">Naman</span>
                <span className="block text-[11px] text-ink-2">Kaapi &amp; Co. · Trial</span>
              </span>
              <ChevronsUpDown size={14} className="hidden text-ink-2 sm:block" />
            </div>
          </div>
        </header>
        {banner}
        <main className="flex-1">{children}</main>
      </div>
    </div>
  )
}
