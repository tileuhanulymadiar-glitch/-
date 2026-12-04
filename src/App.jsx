import { useState } from 'react'
import ParamsForm from './components/ParamsForm.jsx'
import ResultCards from './components/ResultCards.jsx'
import ScenarioList from './components/ScenarioList.jsx'
import IncidentLog from './components/IncidentLog.jsx'
import HonestTable from './components/HonestTable.jsx'
import { alphabetSize, validate, fmtTime } from './calc.js'

export default function App() {
  const [lengthText, setLengthText] = useState('8')
  const [selected, setSelected] = useState(['lower', 'upper', 'digits'])
  const [speed, setSpeed] = useState(1e10)

  const errors = validate(lengthText, selected)
  const valid = Object.keys(errors).length === 0

  const toggle = (id) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  let scenarios = []
  let alphabet = 0
  let variants = 0
  if (valid) {
    alphabet = alphabetSize(selected)
    variants = Math.pow(alphabet, Number(lengthText))
    const p = Math.min(1, 5 / variants)
    scenarios = [
      { id: 'none', title: 'Без защиты', rule: 'попытки идут на полной скорости', result: fmtTime(variants / speed) },
      { id: 'rate', title: 'С ограничением частоты', rule: 'не более 3 попыток за 10 секунд', result: fmtTime(variants / 0.3) },
      { id: 'lock', title: 'Блокировка после 5 попыток', rule: 'потом аккаунт заблокирован', result: `практически невозможно, шанс угадать за 5 попыток ≈ ${p.toExponential(1).replace('.', ',')}` },
    ]
  }

  return (
    <main>
      <h1>Симулятор перебора пароля и защиты от него</h1>
      <p className="muted">Показывает, сколько времени займёт подбор пароля и как оно меняется от защиты на стороне сервера. Сервера нет: всё считается в браузере.</p>

      <ParamsForm
        lengthText={lengthText} onLength={setLengthText}
        selected={selected} onToggle={toggle}
        speed={speed} onSpeed={setSpeed}
        errors={errors}
      />

      {valid ? (
        <>
          <ResultCards alphabet={alphabet} variants={variants} speed={speed} />
          <ScenarioList scenarios={scenarios} />
        </>
      ) : (
        <p className="card err">Исправьте параметры выше, чтобы увидеть расчёт.</p>
      )}

      <IncidentLog />
      <HonestTable speed={speed} />
    </main>
  )
}
