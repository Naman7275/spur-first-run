import { useEffect, useState } from 'react'
import { DesignPage } from './design/DesignPage'
import { Home } from './spur/Home'

function useHash() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const on = () => { setHash(location.hash); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash
}

export default function App() {
  const hash = useHash()
  if (hash.startsWith('#/design')) return <DesignPage />
  return (
    <>
      <Home />
      <a href="#/design"
        className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-2 text-[13px] font-medium text-white shadow-lg hover:bg-black">
        <span className="sm:hidden">Design rationale →</span>
        <span className="hidden sm:inline">Concept by Naman · see the design rationale →</span>
      </a>
    </>
  )
}
