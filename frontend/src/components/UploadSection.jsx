import { useRef, useState } from 'react'
import { CloudUpload, Send, RotateCcw } from 'lucide-react'
import ResultCard from './ResultCard.jsx'

const API_URL = 'http://localhost:8000'

export default function UploadSection() {
  const inputRef = useRef(null)
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [dragOver, setDragOver] = useState(false)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const handleFile = (f) => {
    if (!f) return
    setFile(f)
    setPreview(URL.createObjectURL(f))
    setResult(null)
    setError(null)
  }

  const onDrop = (e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]) }
  const onDragOver = (e) => { e.preventDefault(); setDragOver(true) }
  const onDragLeave = () => setDragOver(false)
  const onChange = (e) => handleFile(e.target.files[0])

  const predict = async () => {
    if (!file) return
    setLoading(true); setError(null)
    try {
      const fd = new FormData()
      fd.append('file', file)
      const res = await fetch(`${API_URL}/predict`, { method: 'POST', body: fd })
      if (!res.ok) throw new Error(`Server error ${res.status}`)
      setResult(await res.json())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setFile(null); setPreview(null); setResult(null); setError(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <section className="section upload-section" id="detect">
      <div className="container">
        <h2>Detect Disease</h2>
        <p className="subtitle">Upload a potato leaf image to get started</p>

        {!preview && !result && (
          <div
            className={`upload-area${dragOver ? ' drag-over' : ''}`}
            onClick={() => inputRef.current?.click()}
            onDrop={onDrop} onDragOver={onDragOver} onDragLeave={onDragLeave}
          >
            <div className="upload-icon"><CloudUpload size={32} /></div>
            <h3>Drag & drop your image here</h3>
            <p>or click to browse · JPG, PNG</p>
            <input ref={inputRef} type="file" accept="image/*" onChange={onChange} />
          </div>
        )}

        {preview && !result && !loading && (
          <div className="preview-container">
            <div className="preview-image-wrap glass">
              <img src={preview} alt="Leaf preview" />
            </div>
            <p className="preview-name">{file?.name}</p>
            <div className="btn-row">
              <button className="btn-primary" onClick={predict}><Send size={16} /> Analyze Leaf</button>
              <button className="btn-secondary" onClick={reset}><RotateCcw size={16} /> Change Image</button>
            </div>
          </div>
        )}

        {loading && (
          <div className="loading-container">
            <div className="spinner" />
            <p>Analyzing your leaf image…</p>
          </div>
        )}

        {error && (
          <div className="preview-container">
            <p style={{ color: 'var(--danger)', marginBottom: 20 }}>⚠ {error}</p>
            <button className="btn-secondary" onClick={reset}><RotateCcw size={16} /> Try Again</button>
          </div>
        )}

        {result && <ResultCard result={result} preview={preview} onReset={reset} />}
      </div>
    </section>
  )
}
