import { useState, useEffect } from 'react'
import { Shield } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <div className="container">
        <div className="navbar-brand">
          <Shield size={26} />
          <span>PotatoGuard</span>
        </div>
        <ul className="navbar-links">
          <li><a href="#how-it-works">How It Works</a></li>
          <li><a href="#detect">Detect</a></li>
        </ul>
      </div>
    </nav>
  )
}
