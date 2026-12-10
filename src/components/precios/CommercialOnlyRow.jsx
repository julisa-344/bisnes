import { useId } from 'react'

export default function CommercialOnlyRow({ datos, abierto, onToggle, precioDe }) {
  const id = useId()
  return (
    <div className="flex flex-col items-center gap-(--space-4)">
      <button
        type="button"
        aria-expanded={abierto}
        aria-controls={id}
        onClick={onToggle}
        className="min-h-(--target-min) cursor-pointer border-0 bg-transparent px-(--space-4) font-(--weight-medium) text-(--color-link) underline hover:text-(--color-blue-deep)"
      >
        {abierto ? datos.cerrar : datos.abrir}
      </button>
      <div id={id} hidden={!abierto} className="w-full">
        <p className="mb-(--space-3) mt-0 text-center text-(--color-text-muted)">{datos.aclaracion}</p>
        <ul className="m-0 grid list-none grid-cols-2 gap-(--space-3) p-0 min-[1000px]:grid-cols-4">
          {datos.precios.map((p) => (
            <li key={p} className="rounded-(--radius-md) bg-(--color-surface) p-(--space-4) text-center">
              <span className="font-(family-name:--font-display) text-(length:--text-xl)">S/ {precioDe(p)}</span>{' '}
              <span className="text-(--color-text-muted)">al mes</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
