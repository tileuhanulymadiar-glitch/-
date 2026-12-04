import { useEffect, useState } from 'react'
import { buildEvent, MAX_ATTEMPTS } from '../calc.js'

// Журнал инцидентов: попытки, отказы, момент блокировки
export default function IncidentLog() {
  const [scenario, setScenario] = useState('lock')
  const [events, setEvents] = useState([])
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    if (events.length >= MAX_ATTEMPTS) {
      setRunning(false)
      return
    }
    const t = setTimeout(() => {
      setEvents((prev) => [...prev, buildEvent(scenario, prev.length + 1)])
    }, 450)
    return () => clearTimeout(t)
  }, [running, events, scenario])

  const start = () => {
    setEvents([])
    setRunning(true)
  }
  const lockEvent = events.find((e) => e.locked)

  return (
    <section className="card">
      <h2>4. Журнал инцидентов</h2>
      <div className="row">
        <select value={scenario} onChange={(e) => setScenario(e.target.value)} disabled={running}>
          <option value="none">Без защиты</option>
          <option value="rate">С ограничением частоты</option>
          <option value="lock">Блокировка после 5 попыток</option>
        </select>
        <button onClick={start} disabled={running}>Запустить симуляцию</button>
      </div>
      <div className="stats">
        <span>Попыток: {events.length}</span>
        <span>Отказов: {events.length}</span>
        <span>Блокировка: {lockEvent ? `на попытке №${lockEvent.n}` : 'нет'}</span>
      </div>
      <div className="log">
        {events.length === 0 && <p className="muted">Нажмите «Запустить симуляцию». Это только текст в браузере, без запросов к формам входа.</p>}
        {events.map((e) => (
          <div key={e.n} className={e.kind}>{e.text}</div>
        ))}
      </div>
    </section>
  )
}
