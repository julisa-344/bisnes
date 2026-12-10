export default function Button({ variant = 'primary', href = '#', children }) {
  return (
    <a className={`btn btn--${variant}`} href={href}>
      {children}
    </a>
  )
}
