import DemoForm from './DemoForm'

export default function VerticalPanel({ segmento, contenido }) {
  return (
    <div className="grid gap-(--space-5) min-[1000px]:grid-cols-2">
      <article className="flex flex-col gap-(--space-4) rounded-(--radius-lg) border border-(--color-border) bg-(--color-bg) p-(--space-5) shadow-(--shadow-md)">
        <h2 className="m-0 font-(family-name:--font-display) text-(length:--text-2xl) font-normal">{contenido.titulo}</h2>
        <p className="m-0 text-(--color-text-muted)">{contenido.frase}</p>
        <ul className="m-0 flex list-disc flex-col gap-(--space-2) pl-(--space-5)">
          {contenido.viñetas.map((v) => <li key={v}>{v}</li>)}
        </ul>
        <p className="m-0 mt-auto font-(--weight-medium)">{contenido.aviso}</p>
      </article>
      <div className="rounded-(--radius-lg) bg-(--color-surface) p-(--space-5)">
        <DemoForm segmento={segmento} textos={contenido} />
      </div>
    </div>
  )
}
