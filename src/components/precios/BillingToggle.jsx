// Ajuste secundario: interruptor discreto junto a los planes, no un segundo grupo de botones.
export default function BillingToggle({ frecuencias, anual, onChange }) {
  return (
    <div className="yk-billing">
      <span className={anual ? 'yk-billing__lbl' : 'yk-billing__lbl is-on'}>{frecuencias.mensual}</span>
      <button
        type="button"
        role="switch"
        aria-checked={anual}
        aria-label="Pagar al año"
        onClick={() => onChange(!anual)}
        className="yk-billing__switch"
      />
      <span className={anual ? 'yk-billing__lbl is-on' : 'yk-billing__lbl'}>
        Anual <span className="yk-billing__badge">−10 %</span>
      </span>
    </div>
  )
}
