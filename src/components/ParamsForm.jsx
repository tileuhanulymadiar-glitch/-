import { CHARSETS, SPEEDS } from '../calc.js'

// Контролируемая форма: всё состояние хранится в App и приходит через props
export default function ParamsForm({ lengthText, onLength, selected, onToggle, speed, onSpeed, errors }) {
  return (
    <section className="card">
      <h2>1. Параметры</h2>
      <label htmlFor="len">Длина пароля (1–64)</label>
      <input
        id="len"
        type="text"
        inputMode="numeric"
        value={lengthText}
        onChange={(e) => onLength(e.target.value)}
        aria-invalid={Boolean(errors.length)}
      />
      {errors.length && <p className="err">{errors.length}</p>}

      <label>Набор символов</label>
      <div className="row">
        {CHARSETS.map((c) => (
          <label key={c.id} className="check">
            <input type="checkbox" checked={selected.includes(c.id)} onChange={() => onToggle(c.id)} />
            {c.label} ({c.size})
          </label>
        ))}
      </div>
      {errors.charset && <p className="err">{errors.charset}</p>}

      <label htmlFor="spd">Скорость перебора</label>
      <select id="spd" value={speed} onChange={(e) => onSpeed(Number(e.target.value))}>
        {SPEEDS.map((s) => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </select>
    </section>
  )
}
