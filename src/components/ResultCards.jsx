import { fmtBig, fmtTime } from '../calc.js'

export default function ResultCards({ alphabet, variants, speed }) {
  const items = [
    { title: 'Размер алфавита', value: alphabet },
    { title: 'Вариантов (алфавит ^ длина)', value: fmtBig(variants) },
    { title: 'Полный перебор', value: fmtTime(variants / speed) },
    { title: 'В среднем (половина)', value: fmtTime(variants / speed / 2) },
  ]
  return (
    <section className="card">
      <h2>2. Арифметика</h2>
      <div className="grid">
        {items.map((it) => (
          <div className="box" key={it.title}>
            <small>{it.title}</small>
            <span className="big">{it.value}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
