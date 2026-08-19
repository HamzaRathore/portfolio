import { FaCode } from 'react-icons/fa6'
import SectionTitle from './SectionTitle'
import SkillsConstellation from './SkillsConstellation'

function SkillsSection({ skills }) {
  return (
    <section className="section-shell" id="skills">
      <SectionTitle title="Technical" accent="Skills" />
      <SkillsConstellation skills={skills} />
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <article
            className="skill-card reveal"
            key={skill.category}
            style={{ '--reveal-delay': `${90 + index * 70}ms` }}
          >
            <header>
              <FaCode />
              <h3>{skill.category}</h3>
            </header>
            <ul>
              {skill.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default SkillsSection
