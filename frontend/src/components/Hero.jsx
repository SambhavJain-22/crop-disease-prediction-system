import { ArrowDown } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <div className="hero-badge">
          <span className="dot" />
          AI-Powered Detection
        </div>
        <h1>
          Protect Your Potato Crops with{' '}
          <span className="gradient">Instant AI Analysis</span>
        </h1>
        <p>
          Upload a photo of your potato leaf and get an instant diagnosis.
          Detect Early Blight, Late Blight, or confirm a Healthy plant in seconds.
        </p>
        <a href="#detect" className="hero-cta">
          Start Detection <ArrowDown size={18} />
        </a>
      </div>
    </section>
  )
}
