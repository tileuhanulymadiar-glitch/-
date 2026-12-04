export default function ScenarioList({ scenarios }) {
  return (
    <section className="card">
      <h2>3. Три сценария защиты</h2>
      <ul>
        {scenarios.map((s) => (
          <li key={s.id}>
            <b>{s.title}</b> ({s.rule}): <b>{s.result}</b>
          </li>
        ))}
      </ul>
    </section>
  )
}
