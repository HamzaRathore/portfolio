import { useEffect, useState, useRef } from 'react'
import './App.css'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import ExperienceSection from './components/ExperienceSection'
import HeroSection from './components/HeroSection'
import ProjectsSection from './components/ProjectsSection'
import SkillsSection from './components/SkillsSection'
import {
  aboutData,
  contactData,
  experienceData,
  heroData,
  projectsData,
  skillsData,
} from './data/portfolioData'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP);

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const mainRef = useRef(null)
  const lenisRef = useRef(null)

  // Initialize Lenis for smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.1,
      lerp: 0.1,
    })

    lenisRef.current = lenis

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // Sync ScrollTrigger with Lenis
    lenis.on('scroll', ScrollTrigger.update)
    
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    return () => {
      lenis.destroy()
      gsap.ticker.remove(raf)
    }
  }, [])

  // Reveal content as it enters the viewport.
  useGSAP(() => {
    // Global Reveal Animation System
    const reveals = gsap.utils.toArray('.reveal');

    if (window.matchMedia('(max-width: 1100px)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(reveals, { opacity: 1, visibility: 'visible', x: 0, y: 0, scale: 1, filter: 'none' });
      return;
    }

    reveals.forEach((el) => {
      gsap.to(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none reverse',
        },
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        filter: 'blur(0px)',
        duration: 1.2,
        ease: 'power3.out',
        delay: parseFloat(el.style.getPropertyValue('--reveal-delay')) / 1000 || 0,
      });
    });

  }, { scope: mainRef });

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) {
        setIsMenuOpen(false)
      }
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleMenuToggle = () => {
    setIsMenuOpen((prev) => !prev)
  }

  const handleNavLinkClick = (e, id) => {
    e.preventDefault()
    setIsMenuOpen(false)
    if (lenisRef.current) {
      lenisRef.current.scrollTo(`#${id}`, { offset: -20 })
    }
  }

  return (
    <div className="portfolio-root" ref={mainRef}>
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-shape shape-one" aria-hidden="true" />
      <div className="bg-shape shape-two" aria-hidden="true" />
      <div className="bg-noise" aria-hidden="true" />

      <nav className="top-nav">
        <a href="#home" className="brand" onClick={(e) => handleNavLinkClick(e, 'home')}>
          MH.
        </a>
        <button
          className={`nav-toggle ${isMenuOpen ? 'is-open' : ''}`}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={isMenuOpen}
          onClick={handleMenuToggle}
        >
          <span />
          <span />
          <span />
        </button>
        <div className={`nav-links ${isMenuOpen ? 'is-open' : ''}`}>
          <a href="#home" onClick={(e) => handleNavLinkClick(e, 'home')}>
            Home
          </a>
          <a href="#about" onClick={(e) => handleNavLinkClick(e, 'about')}>
            About
          </a>
          <a href="#skills" onClick={(e) => handleNavLinkClick(e, 'skills')}>
            Skills
          </a>
          <a href="#experience" onClick={(e) => handleNavLinkClick(e, 'experience')}>
            Experience
          </a>
          <a href="#projects" onClick={(e) => handleNavLinkClick(e, 'projects')}>
            Projects
          </a>
          <a href="#contact" onClick={(e) => handleNavLinkClick(e, 'contact')}>
            Contact
          </a>
        </div>
      </nav>

      <HeroSection data={heroData} location={contactData.location} />
      <AboutSection data={aboutData} />
      <SkillsSection skills={skillsData} />
      <ExperienceSection experience={experienceData} />
      <ProjectsSection projects={projectsData} />
      <ContactSection data={contactData} />
    </div>
  )
}

export default App
