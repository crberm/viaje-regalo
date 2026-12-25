import { useCallback, useEffect, useRef, useState } from 'react'
import { AdventureSection } from './components/AdventureSection'
import { ActivitiesSection } from './components/ActivitiesSection'
import { ClueScreen } from './components/ClueScreen'
import { CountdownSection } from './components/CountdownSection'
import { FinalSection } from './components/FinalSection'
import { FoodSection } from './components/FoodSection'
import { GiftScreen } from './components/GiftScreen'
import { MapSection } from './components/MapSection'
import { RefugeSection } from './components/RefugeSection'
import { RevealSection } from './components/RevealSection'
import { SiteNav } from './components/SiteNav'
import { Divider } from './components/Doodles'
import { clearAll, load, save } from './lib/storage'
import { PlacesProvider } from './state/PlacesContext'

type Phase = 'gift' | 'clues' | 'story'

function initialPhase(): Phase {
  if (new URLSearchParams(window.location.search).has('reset')) {
    clearAll()
    window.history.replaceState(null, '', window.location.pathname)
    return 'gift'
  }
  const p = load<Phase>('fase', 'gift')
  return p === 'clues' || p === 'story' ? p : 'gift'
}

export default function App() {
  const [phase, setPhase] = useState<Phase>(initialPhase)
  const [leaving, setLeaving] = useState(false)
  const [curtain, setCurtain] = useState(false)
  const [fresh, setFresh] = useState(false)
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach(window.clearTimeout), [])
  useEffect(() => save('fase', phase), [phase])

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }

  const goTo = useCallback((next: Phase) => {
    setLeaving(true)
    later(() => {
      window.scrollTo(0, 0)
      setPhase(next)
      setLeaving(false)
    }, 650)
  }, [])

  const reveal = useCallback(() => {
    setCurtain(true)
    later(() => {
      window.scrollTo(0, 0)
      setFresh(true)
      setPhase('story')
    }, 900)
    later(() => setCurtain(false), 3000)
  }, [])

  const restart = () => {
    window.scrollTo(0, 0)
    setFresh(false)
    setPhase('gift')
  }

  return (
    <PlacesProvider>
      <div className={`stage ${leaving ? 'is-leaving' : ''}`}>
        {phase === 'gift' && <GiftScreen onOpened={() => goTo('clues')} />}
        {phase === 'clues' && <ClueScreen onNext={reveal} />}
        {phase === 'story' && (
          <>
            <SiteNav />
            <main>
              <RevealSection fresh={fresh} />
              <AdventureSection />
              <Divider className="div-pad" />
              <RefugeSection />
              <MapSection />
              <ActivitiesSection />
              <FoodSection />
              <CountdownSection />
              <FinalSection onRestart={restart} />
            </main>
          </>
        )}
      </div>

      {curtain && (
        <div className="curtain" aria-hidden="true">
          <svg viewBox="0 0 200 120" className="curtain-draw">
            <path d="M10 100 60 36l24 34 20-26 86 56" pathLength={1} />
            <circle cx="150" cy="30" r="11" pathLength={1} />
          </svg>
          <p className="hand big">Asturias</p>
        </div>
      )}
    </PlacesProvider>
  )
}
