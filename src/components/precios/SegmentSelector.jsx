// Decisión principal de la página: tipo de negocio. Control segmentado grande.
export default function SegmentSelector({ pregunta, segmentos, activo, onChange }) {
  return (
    <div role="group" aria-labelledby="seg-pregunta" className="flex flex-col items-center gap-(--space-3)">
      <p id="seg-pregunta" className="m-0 font-(--weight-medium)">{pregunta}</p>
      <div className="yk-segment">
        {segmentos.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={s.id === activo}
            onClick={() => onChange(s.id)}
            className="yk-segment__opt"
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  )
}
