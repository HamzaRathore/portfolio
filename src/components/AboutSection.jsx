import { FaBullseye, FaGraduationCap, FaLanguage, FaUserCheck } from 'react-icons/fa6'
import SectionTitle from './SectionTitle'

const detailIcons = {
  Mission: FaBullseye,
  Approach: FaUserCheck,
  Strengths: FaUserCheck,
  Education: FaGraduationCap,
  Languages: FaLanguage,
}

function AboutSection({ data }) {
  return (
    <section className="section-shell" id="about">
      <SectionTitle title="About" accent="Me" />
      <div className="about-grid">
        <article className="about-copy reveal" style={{ '--reveal-delay': '60ms' }}>
          <p>{data.description}</p>
          {data.details.map((detail, index) => {
            const Icon = detailIcons[detail.label] ?? FaUserCheck
            return (
              <div
                className="about-point reveal"
                key={detail.label}
                style={{ '--reveal-delay': `${140 + index * 90}ms` }}
              >
                <span>
                  <Icon />
                </span>
                <div>
                  <h3>{detail.label}</h3>
                  <p>{detail.text}</p>
                </div>
              </div>
            )
          })}
        </article>
        <div className="stats-grid">
          {data.stats.map((stat, index) => (
            <article
              className="stat-card reveal"
              key={stat.label}
              style={{ '--reveal-delay': `${180 + index * 80}ms` }}
            >
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutSection
