import { useEffect, useState } from 'react'
import Header from './components/layout/Header'
import Hero from './components/blocks/Hero'
import PreciosPage from './components/pages/PreciosPage'

// Enrutado mínimo por hash (sin librerías): #precios abre la página de Precios.
const esPrecios = () => window.location.hash === '#precios'

export default function App() {
  const [precios, setPrecios] = useState(esPrecios)
  useEffect(() => {
    const onHash = () => setPrecios(esPrecios())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return (
    <>
      <Header active={precios ? '#precios' : null} />
      <main>{precios ? <PreciosPage /> : <Hero />}</main>
    </>
  )
}
