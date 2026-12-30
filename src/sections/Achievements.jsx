import { achievements } from '../content'

export default function Achievements() {
  return (
    <section className="achievements" id="achievements">
      <h2>Outside work</h2>
      <ul>
        {achievements.map(({ title, text, link, link2 }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
            {[link, link2].filter(Boolean).map((item) => (
              <a key={item.href} href={item.href} target="_blank" rel="noreferrer">{item.label}</a>
            ))}
          </li>
        ))}
      </ul>
    </section>
  )
}
