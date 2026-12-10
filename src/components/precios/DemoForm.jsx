import { useRef, useState } from 'react'
import { enviarSolicitudDemo } from '../../services/demo'

const CORREO_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function DemoForm({ segmento, textos }) {
  const [estado, setEstado] = useState('inicial') // inicial | error | enviando | enviado
  const correoRef = useRef(null)
  const negocioRef = useRef(null)

  async function onSubmit(e) {
    e.preventDefault()
    const correo = correoRef.current.value.trim()
    if (!CORREO_VALIDO.test(correo)) {
      setEstado('error')
      correoRef.current.focus()
      return
    }
    setEstado('enviando')
    await enviarSolicitudDemo({ segmento, negocio: negocioRef.current.value.trim(), correo })
    setEstado('enviado')
  }

  if (estado === 'enviado') return <p role="status" className="m-0 font-(--weight-medium)">{textos.gracias}</p>

  const campo = 'min-h-(--target-min) rounded-(--radius-md) border border-(--color-border) bg-(--color-bg) px-(--space-4) font-[inherit] text-(--color-text)'
  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-(--space-4)">
      <h3 className="m-0 font-(family-name:--font-display) text-(length:--text-xl) font-normal">{textos.titulo}</h3>
      <label className="flex flex-col gap-(--space-1)">
        {textos.campos.negocio}
        <input ref={negocioRef} name="negocio" type="text" autoComplete="organization" className={campo} />
      </label>
      <label className="flex flex-col gap-(--space-1)">
        {textos.campos.correo}
        <input
          ref={correoRef}
          name="correo"
          type="email"
          autoComplete="email"
          aria-invalid={estado === 'error'}
          aria-describedby={estado === 'error' ? 'demo-error' : undefined}
          className={campo}
        />
      </label>
      {estado === 'error' && (
        <p id="demo-error" role="alert" className="m-0 text-(--color-danger)">{textos.errorCorreo}</p>
      )}
      <button type="submit" disabled={estado === 'enviando'} className="btn btn--primary cursor-pointer border-0 self-start">
        {textos.enviar}
      </button>
    </form>
  )
}
