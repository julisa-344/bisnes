import { useState } from 'react'
import { pagina, segmentos, frecuencias, comercio, verticales } from '../../content/precios'
import SegmentSelector from '../precios/SegmentSelector'
import BillingToggle from '../precios/BillingToggle'
import PlanCard from '../precios/PlanCard'
import CommercialOnlyRow from '../precios/CommercialOnlyRow'
import VerticalPanel from '../precios/VerticalPanel'

export default function PreciosPage() {
  const [segmento, setSegmento] = useState('comercio')
  const [anual, setAnual] = useState(false)
  const [comercialAbierto, setComercialAbierto] = useState(false)

  const precioDe = (mensual) => (anual ? Math.round(mensual * (1 - frecuencias.descuentoAnual)) : mensual)

  return (
    <section className="hero">
      <div className="hero__copy">
        <h1 className="hero__title">{pagina.titulo}</h1>
        <p className="hero__support">{pagina.subtitulo}</p>
        <SegmentSelector pregunta={pagina.pregunta} segmentos={segmentos} activo={segmento} onChange={setSegmento} />
      </div>

      <div className="mx-auto mt-(--space-7) max-w-(--container) pb-(--section-y)">
        {segmento === 'comercio' ? (
          <div className="flex flex-col items-center gap-(--space-5)">
            <p className="m-0 text-center font-(--weight-medium)">{comercio.linea}</p>
            <BillingToggle frecuencias={frecuencias} anual={anual} onChange={setAnual} />
            <div className="grid w-full grid-cols-1 gap-(--space-4) min-[560px]:grid-cols-2 min-[1000px]:grid-cols-4">
              {comercio.planes.map((p) => (
                <PlanCard key={p.id} {...p} precio={precioDe(p.precio)} cta={comercio.cta} />
              ))}
            </div>
            <CommercialOnlyRow
              datos={comercio.soloComercial}
              abierto={comercialAbierto}
              onToggle={() => setComercialAbierto((v) => !v)}
              precioDe={precioDe}
            />
            <div className="text-center text-(--color-text-muted)">
              {comercio.notas.map((n) => <p key={n} className="m-0">{n}</p>)}
            </div>
          </div>
        ) : (
          // key: al cambiar de segmento el formulario de demo se reinicia
          <VerticalPanel key={segmento} segmento={segmento} contenido={verticales[segmento]} />
        )}
      </div>
    </section>
  )
}
