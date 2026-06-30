import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/Agence'
import Planning from './pages/Planning'
import Projects from './pages/Projects'
import Stairs from './components/common/Stairs'
import Navbar from './components/navigation/Navbar'
import Fullscreennav from './components/navigation/Fullscreennav'

const App = () => {
  const location = useLocation()
  const [displayLocation, setDisplayLocation] = useState(location)
  const [isTransitioning, setIsTransitioning] = useState(true)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (location.pathname !== displayLocation.pathname) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsTransitioning(true)
    }
  }, [location, displayLocation])

  return (
    <div className='min-h-screen w-full'>
      {isTransitioning && (
        <Stairs
          locationKey={location.pathname}
          onCover={() => setDisplayLocation(location)}
          onComplete={() => setIsTransitioning(false)}
        />
      )}

      <Navbar onMenuClick={() => setIsMenuOpen(true)}/>
      <Fullscreennav isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)}/>

      <Routes location={displayLocation}>
        <Route path='/' element={<Home/>} />
        <Route path='/agence' element={<Agence/>} />
        <Route path='/planning' element={<Planning/>} />
        <Route path='/projects' element={<Projects/>} />
      </Routes>
    </div>
  )
}

export default App
