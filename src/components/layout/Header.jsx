import { header } from '../../content/inicio'

export default function Header({ active = null }) {
  return (
    <header className="header">
      <div className="header__inner">
        <a className="header__brand" href="#" aria-label="Bisnes, inicio">
          {header.brand}
        </a>
        <nav className="header__nav" aria-label="Principal">
          {header.links.map((l) => (
            <a key={l.href} href={l.href} aria-current={l.href === active ? 'page' : undefined} className="aria-[current=page]:text-(--color-blue)">
              {l.label}
            </a>
          ))}
        </nav>
        <a className="header__login" href={header.login.href}>
          {header.login.label}
        </a>
      </div>
    </header>
  )
}
