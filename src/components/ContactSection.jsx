import { useState } from 'react'
import { createPortal } from 'react-dom'
import emailjs from '@emailjs/browser'
import { FaEnvelope, FaGithub, FaGlobe, FaLinkedin, FaLocationDot, FaPhone } from 'react-icons/fa6'
import SectionTitle from './SectionTitle'

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const socialIconMap = {
  linkedin: FaLinkedin,
  github: FaGithub,
}

function ContactSection({ data }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [showSuccessDialog, setShowSuccessDialog] = useState(false)
  const [isSending, setIsSending] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSending(true)

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message
    }

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY)
      .then((response) => {
        console.log('Email sent successfully!', response.status, response.text)
        setShowSuccessDialog(true)
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setShowSuccessDialog(false), 3000)
      })
      .catch((error) => {
        console.error('EmailJS Error Status:', error?.status)
        console.error('EmailJS Error Text:', error?.text)
        console.error('Full error:', error)
        alert(`Failed: ${error?.text || error?.status || 'Check console for details'}`)
      })
      .finally(() => setIsSending(false))
  }
  return (
    <section className="section-shell" id="contact">
      <SectionTitle title="Get In" accent="Touch" />
      <p className="contact-subtext reveal">{data.subtext}</p>
      <div className="contact-grid">
        <article className="contact-info reveal">
          <a href={`mailto:${data.email}`}>
            <FaEnvelope />
            <span>{data.email}</span>
          </a>
          <a href={`tel:${data.phone.replace(/\s+/g, '')}`}>
            <FaPhone />
            <span>{data.phone}</span>
          </a>
          <div>
            <FaLocationDot />
            <span>{data.location}</span>
          </div>
          <div className="social-links">
            <span>Connect With Me</span>
            {(data.socialLinks ?? []).map((social) => {
              const Icon = socialIconMap[social.type] ?? FaGlobe
              return (
                <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                  <Icon />
                  {social.label}
                </a>
              )
            })}
          </div>
        </article>
        <form className="contact-form reveal" onSubmit={handleSubmit}>
          <input 
            type="text" 
            name="name"
            placeholder="Your Name" 
            value={formData.name}
            onChange={handleChange}
            required 
          />
          <input 
            type="email" 
            name="email"
            placeholder="Your Email" 
            value={formData.email}
            onChange={handleChange}
            required 
          />
          <textarea 
            rows="5" 
            name="message"
            placeholder="Your Message" 
            value={formData.message}
            onChange={handleChange}
            required 
          />
          <button type="submit" disabled={isSending}>
            {isSending ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
      <footer>
        <span>© 2026 Hamza Rathore. All rights reserved.</span>
        <span>{data.footer}</span>
      </footer>
      {showSuccessDialog && createPortal(
        <div className="success-toast" role="status" aria-live="polite">
          Message Sent Successfully! Thank you for reaching out.
        </div>,
        document.body
      )}
    </section>
  )
}

export default ContactSection
