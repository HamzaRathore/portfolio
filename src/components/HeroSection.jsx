import { FaArrowDown, FaCode, FaFileArrowDown } from 'react-icons/fa6'

function HeroSection({ data }) {
  return (
    <header className="hero section-shell" id="home">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-content reveal" style={{ '--reveal-delay': '80ms' }}>
        <span className="hero-chip">{data.initials}</span>
        <h1>{data.name}</h1>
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
      </div>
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
