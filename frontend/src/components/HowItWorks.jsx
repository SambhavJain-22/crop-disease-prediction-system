import { Upload, Cpu, ClipboardCheck } from 'lucide-react'

const steps = [
  { icon: Upload, num: 'Step 01', title: 'Upload Image', desc: 'Take a photo or upload an image of your potato leaf.' },
  { icon: Cpu, num: 'Step 02', title: 'AI Analyzes', desc: 'Our deep learning model processes the leaf image in seconds.' },
  { icon: ClipboardCheck, num: 'Step 03', title: 'Get Results', desc: 'Receive a diagnosis with confidence score and care tips.' },
]

export default function HowItWorks() {
  return (
    <section className="section how-it-works" id="how-it-works">
      <div className="container">
        <h2>How It Works</h2>
        <p className="subtitle">Three simple steps to diagnose your crop</p>
        <div className="steps-grid">
          {steps.map((s) => (
            <div key={s.num} className="step-card glass">
              <div className="step-icon"><s.icon size={28} /></div>
              <div className="step-number">{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
