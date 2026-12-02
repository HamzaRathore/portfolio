import { useRef } from 'react'
import { FaBriefcase } from 'react-icons/fa6'
import SectionTitle from './SectionTitle'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function ExperienceSection({ experience }) {
  const timelineRef = useRef(null)
  const dotRef = useRef(null)
  const sectionRef = useRef(null)

  useGSAP(() => {
    if (!timelineRef.current || !dotRef.current) return;

    if (window.matchMedia('(max-width: 1100px)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(dotRef.current, { opacity: 1, '--dot-y': '0px' });
      return;
    }

    // Animate the scrolling dot along the timeline
    gsap.fromTo(dotRef.current, 
      { '--dot-y': '0px' },
      {
        '--dot-y': `${timelineRef.current.offsetHeight - 12}px`,
        ease: 'none',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 45%',
          end: 'bottom 45%',
          scrub: 0.5,
        }
      }
    );

    // Animate each experience card independently
    const cards = timelineRef.current.querySelectorAll('.timeline-card')
    cards.forEach((card, i) => {
      const isLeft = card.classList.contains('left')
      gsap.fromTo(
        card,
        { opacity: 0, x: isLeft ? -40 : 40, y: 20, filter: 'blur(6px)' },
        {
          opacity: 1,
          x: 0,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.9,
          ease: 'power3.out',
          delay: i * 0.15,
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })
  }, { scope: sectionRef });

  return (
    <section className="section-shell" id="experience" ref={sectionRef}>
      <SectionTitle title="Work" accent="Experience" />
      <div className="timeline" ref={timelineRef}>
        <span className="timeline-progress-dot" ref={dotRef} aria-hidden="true" />
        {experience.map((item, index) => (
          <article
            className={`timeline-card ${index % 2 === 0 ? 'left' : 'right'}`}
            key={`${item.company}-${item.period}`}
          >
            <div className="experience-card">
              <p className="period">{item.period}</p>
              <h3>{item.role}</h3>
              <h4>{item.company}</h4>
              <p>{item.summary}</p>
              <div className="tag-list">
                {item.tags.map((tag) => (
                  <span key={tag}>
                    <FaBriefcase />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ExperienceSection

