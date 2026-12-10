import Button from '../ui/Button'

const nf = new Intl.NumberFormat('es-PE')

export default function PlanCard({ nombre, precio, usuarios, comprobantes, cta }) {
  return (
    <article className="flex flex-col gap-(--space-4) rounded-(--radius-lg) border border-(--color-border) bg-(--color-bg) p-(--space-5) shadow-(--shadow-md)">
      <h3 className="m-0 font-(family-name:--font-display) text-(length:--text-xl) font-normal">{nombre}</h3>
      <p className="m-0">
        <span className="font-(family-name:--font-display) text-(length:--text-3xl)">S/ {precio}</span>{' '}
        <span className="text-(--color-text-muted)">al mes</span>
      </p>
      <hr className="m-0 border-0 border-t border-(--color-border)" />
      <ul className="m-0 flex list-none flex-col gap-(--space-1) p-0 text-(--color-text-muted)">
        <li>{usuarios} {usuarios === 1 ? 'usuario' : 'usuarios'}</li>
        <li>{nf.format(comprobantes)} comprobantes al mes</li>
      </ul>
      <div className="mt-auto"><Button variant="primary" href={cta.href}>{cta.label}</Button></div>
    </article>
  )
}
