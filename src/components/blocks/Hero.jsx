import { hero } from '../../content/inicio'
import Button from '../ui/Button'

export default function Hero() {
  const { title, support, paths, chips, shotPlaceholder } = hero
  return (
    <section className="hero">
      <div className="hero__copy">
        <h1 className="hero__title">{title}</h1>
        <p className="hero__support">{support}</p>
        <div className="hero__paths">
          {paths.map((p) => (
            <div className="hero__path" key={p.kind}>
              <Button variant={p.kind === 'trial' ? 'primary' : 'secondary'} href={p.href}>
                {p.label}
              </Button>
              <span className="hero__note">{p.note}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero__stage">
        <ul className="hero__chips" aria-label="Módulos de Bisnes">
          {chips.map((c, i) => (
            <li key={c} className={`chip chip--${i + 1}`}>
              {c}
            </li>
          ))}
        </ul>
        <div className="shot" role="img" aria-label={shotPlaceholder}>
          <div className="shot__bar" aria-hidden="true">
            <i /><i /><i />
          </div>
          <p className="shot__label">{shotPlaceholder}</p>
        </div>
      </div>
    </section>
  )
}
