import { FaArrowDown, FaCode, FaFileArrowDown } from 'react-icons/fa6'
import portrait from '../assets/hamza-portrait.png'
import HeroConstellation from './HeroConstellation'

function HeroSection({ data, location }) {
  const [firstName, ...lastName] = data.name.split(' ')
  return (
    <header className="hero section-shell" id="home">
      <div className="hero-ambient" aria-hidden="true">
        <span className="ambient-particle ambient-particle-one" />
        <span className="ambient-particle ambient-particle-two" />
        <span className="ambient-particle ambient-particle-three" />
      </div>
      <HeroConstellation />
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-content reveal" style={{ '--reveal-delay': '80ms' }}>
        <p className="hero-kicker"><span className="availability-dot" /> {data.title.toUpperCase()} · {location.toUpperCase()}</p>
        <h1><span className="hero-first-name">{firstName}</span><span className="hero-last-name">{lastName.join(' ')}<span className="hero-period">.</span></span></h1>
        <h2>{data.title}</h2>
        <p>{data.description}</p>
        <div className="hero-actions">
          <a href="#contact" className="btn-primary">
            <FaCode />
            {data.primaryAction}
          </a>
          <a
            href={data.secondaryActionLink}
            className="btn-secondary"
            target="_blank"
            rel="noreferrer"
          >
            <FaFileArrowDown />
            {data.secondaryAction}
          </a>
        </div>
        <div className="hero-meta" aria-label="Professional highlights">
          <div><strong>2<span>+</span></strong><span>years building<br />for the web</span></div>
          <div><strong>07<span>+</span></strong><span>major projects<br />and products</span></div>
          <div className="hero-location"><span>BASED IN</span><strong>{location}</strong></div>
        </div>
      </div>
      <aside className="hero-art reveal" style={{ '--reveal-delay': '220ms' }} aria-label="Developer profile">
        <div className="hero-art-orbit hero-art-orbit-one" aria-hidden="true" />
        <div className="hero-art-orbit hero-art-orbit-two" aria-hidden="true" />
        <img className="hero-portrait" src={portrait} alt={`${data.name}, ${data.title}`} fetchPriority="high" />
        <div className="hero-art-caption"><span>FULL STACK</span><span>ENGINEER</span></div>
        <span className="hero-art-index">01 / 06</span>
      </aside>
      <a
        href="#about"
        className="scroll-indicator reveal"
        style={{ '--reveal-delay': '260ms' }}
        aria-label="Scroll to about section"
      >
        <FaArrowDown />
      </a>
    </header>
  )
}

export default HeroSection
