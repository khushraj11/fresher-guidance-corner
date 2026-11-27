import { Link, useNavigate } from 'react-router-dom'

export default function TopBar({ title, showBack = false }) {
  const navigate = useNavigate()
  return (
    <header className="topbar" role="banner">
      {showBack && (
        <button className="topbar-back" onClick={() => navigate(-1)} aria-label="Go back">
          ← Back
        </button>
      )}
      <span className="topbar-logo" aria-label="Fresher Guidance Corner">
        {!showBack && <>🎓 <span>Fresher</span> Guidance Corner</>}
        {showBack && <span style={{color:'white', fontWeight:600, fontSize:'1rem'}}>{title}</span>}
      </span>
      <span className="topbar-spacer" />
      <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
        <Link to="/map" className="topbar-reviewer-link" style={{ color: '#5eead4', borderColor: '#0d9488' }} aria-label="Campus Map">
          🗺️ Map
        </Link>
        <Link to="/study" className="topbar-reviewer-link" style={{ color: '#fed7aa', borderColor: '#ea580c' }} aria-label="Study & PYQs">
          📚 Study Hub
        </Link>
        <Link to="/reviewer" className="topbar-reviewer-link" aria-label="Open demo reviewer area">
          🔧 Reviewer
        </Link>
      </div>
    </header>
  )
}
