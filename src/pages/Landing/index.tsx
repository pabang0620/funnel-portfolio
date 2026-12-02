import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import './landing-theme.css'
import './list-view.css'
import HyperspaceBackground from './components/HyperspaceBackground'
import PlanetScene from './components/PlanetScene'
import ListView from './components/ListView'

const VIEW_PARAM = 'view'
const VIEW_3D = '3d'

export default function Landing() {
  const [searchParams, setSearchParams] = useSearchParams()
  const is3d = searchParams.get(VIEW_PARAM) === VIEW_3D

  useEffect(() => {
    if (!is3d) return
    document.body.classList.add('landing-body')
    return () => {
      document.body.classList.remove('landing-body')
    }
  }, [is3d])

  if (!is3d) {
    return <ListView onOpen3d={() => setSearchParams({ [VIEW_PARAM]: VIEW_3D })} />
  }

  return (
    <div className="landing-hyperspace">
      <HyperspaceBackground />
      <main>
        <PlanetScene />
      </main>
      <button type="button" className="landing-back-btn" onClick={() => setSearchParams({})}>
        Back to list
      </button>
    </div>
  )
}
