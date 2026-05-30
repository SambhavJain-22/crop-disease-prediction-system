import { useEffect, useState } from 'react'
import { ShieldCheck, AlertTriangle, AlertCircle, RotateCcw } from 'lucide-react'

const TIPS = {
  'Healthy': 'Your potato plant looks great! Keep up the good agricultural practices.',
  'Early Blight': 'Apply chlorothalonil or copper-based fungicide. Remove infected lower leaves and improve air circulation.',
  'Late Blight': 'Apply metalaxyl-based fungicide immediately. Remove and destroy infected plants to prevent spreading.',
}

const STATUS_ICON = {
  'Healthy': ShieldCheck,
  'Early Blight': AlertTriangle,
  'Late Blight': AlertCircle,
}

const classKey = (name) => name.toLowerCase().replace(' ', '-')

export default function ResultCard({ result, preview, onReset }) {
  const [barWidth, setBarWidth] = useState(0)
  const predicted = result.predicted_class
  const confidence = result.confidence
  const cls = classKey(predicted)
  const Icon = STATUS_ICON[predicted] || ShieldCheck

  useEffect(() => {
    const t = setTimeout(() => setBarWidth(Math.round(confidence * 100)), 100)
    return () => clearTimeout(t)
  }, [confidence])

  return (
    <div className="result-wrapper">
      <div className="result-card glass">
        <div className={`result-status-icon ${cls}`}><Icon size={36} /></div>
        <div className={`result-label ${cls}`}>Diagnosis</div>
        <div className="result-disease">{predicted}</div>

        <div className="confidence-section">
          <div className="confidence-header">
            <span>Confidence</span>
            <span>{barWidth}%</span>
          </div>
          <div className="confidence-bar-bg">
            <div className={`confidence-bar-fill ${cls}`} style={{ width: `${barWidth}%` }} />
          </div>
        </div>

        <div className="scores-grid">
          {result.class_scores && Object.entries(result.class_scores).map(([name, score]) => (
            <div className="score-item" key={name}>
              <div className="score-name">{name}</div>
              <div className="score-value" style={{ color: `var(--${classKey(name)})` }}>
                {(score * 100).toFixed(1)}%
              </div>
            </div>
          ))}
        </div>

        <div className="tip-box">
          <h4>💡 Recommendation</h4>
          <p>{TIPS[predicted] || 'No specific recommendation available.'}</p>
        </div>

        <button className="btn-primary" onClick={onReset} style={{ width: '100%', justifyContent: 'center' }}>
          <RotateCcw size={16} /> Analyze Another Leaf
        </button>
      </div>
    </div>
  )
}
