import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './sections/Footer'
import { scrollToHash, scrollToTop, useSmoothScroll, useHashScroll } from './lib/smooth'
import { useReveals } from './lib/reveal'

// Al cambiar de ruta: si trae hash, va al ancla; si no, arranca arriba.
// En la primera carga no hace nada: de eso se ocupa useHashScroll.
function RouteScroll() {
  const { pathname, hash, key } = useLocation()
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (hash && scrollToHash(hash)) return
        scrollToTop()
      })
    })
  }, [pathname, hash, key])

  return null
}

export default function App() {
  useSmoothScroll()
  useHashScroll()
  useReveals()
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:bg-surface-raised focus:px-4 focus:py-3 focus:label">
        Saltar al contenido
      </a>
      <RouteScroll />
      <Nav />
      <main id="contenido">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
