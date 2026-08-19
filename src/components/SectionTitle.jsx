import { FaCode } from 'react-icons/fa6'

function SectionTitle({ title, accent }) {
  return (
    <div className="section-header reveal">
      <span className="section-icon" aria-hidden="true">
        <FaCode />
      </span>
      <h2>
        {title} <span>{accent}</span>
      </h2>
      <div className="section-underline" aria-hidden="true" />
    </div>
  )
}

export default SectionTitle
