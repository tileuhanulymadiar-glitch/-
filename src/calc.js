export const CHARSETS = [
  { id: 'lower', label: 'a–z', size: 26 },
  { id: 'upper', label: 'A–Z', size: 26 },
  { id: 'digits', label: '0–9', size: 10 },
  { id: 'symbols', label: 'символы !@#…', size: 33 },
]

export const SPEEDS = [
  { value: 100, label: '100 попыток/с (онлайн)' },
  { value: 1e6, label: '1 млн/с (обычный ПК)' },
  { value: 1e10, label: '10 млрд/с (мощная видеокарта)' },
  { value: 1e12, label: '1 трлн/с (кластер)' },
]

export function alphabetSize(selected) {
  return CHARSETS.filter((c) => selected.includes(c.id)).reduce((s, c) => s + c.size, 0)
}

// Проверка ввода: возвращает объект с текстами ошибок
export function validate(lengthText, selected) {
  const errors = {}
  if (lengthText.trim() === '') errors.length = 'Введите длину пароля'
  else if (!/^\d+$/.test(lengthText.trim())) errors.length = 'Нужно целое число'
  else {
    const n = Number(lengthText)
    if (n < 1 || n > 64) errors.length = 'Длина должна быть от 1 до 64'
  }
  if (selected.length === 0) errors.charset = 'Выберите хотя бы один набор символов'
  return errors
}

export function fmtBig(x) {
  if (x < 1e6) return Math.round(x).toLocaleString('ru-RU')
  return x.toExponential(2).replace('e+', '·10^').replace('.', ',')
}

export function fmtTime(s) {
  if (!isFinite(s)) return 'бесконечно долго'
  if (s < 0.001) return 'меньше миллисекунды'
  if (s < 1) return (s * 1000).toFixed(1) + ' мс'
  if (s < 60) return s.toFixed(1) + ' сек'
  let v = s / 60
  if (v < 60) return v.toFixed(1) + ' мин'
  v /= 60
  if (v < 24) return v.toFixed(1) + ' ч'
  v /= 24
  if (v < 365.25) return v.toFixed(1) + ' дн'
  v /= 365.25
  if (v < 1e6) return Math.round(v).toLocaleString('ru-RU') + ' лет'
  if (v < 1e9) return (v / 1e6).toFixed(1) + ' млн лет'
  return '≈ 10^' + Math.floor(Math.log10(v)) + ' лет'
}

// Одна попытка атакующего в симуляции (только текст, без сети)
export const GUESSES = ['123456','password','qwerty','111111','admin','letmein','dragon','monkey','abc123','welcome','football','iloveyou']
export const MAX_ATTEMPTS = GUESSES.length

export function buildEvent(scenario, n) {
  const g = GUESSES[n - 1]
  const time = `[00:${String(n).padStart(2, '0')}]`
  if (scenario === 'none')
    return { n, kind: 'no', text: `${time} #${n} «${g}» — неверный пароль (атака идёт без помех)` }
  if (scenario === 'rate') {
    if ((n - 1) % 6 < 3) return { n, kind: 'no', text: `${time} #${n} «${g}» — неверный пароль` }
    return { n, kind: 'w', text: `${time} #${n} «${g}» — отказ 429: слишком часто, подождите` }
  }
  if (n <= 5) return { n, kind: 'no', text: `${time} #${n} «${g}» — неверный пароль (${n} из 5)` }
  if (n === 6) return { n, kind: 'w', locked: true, text: `${time} #${n} — БЛОКИРОВКА аккаунта после 5 неверных попыток` }
  return { n, kind: 'w', text: `${time} #${n} — отказ: аккаунт заблокирован` }
}
