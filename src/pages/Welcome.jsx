import { Link, useNavigate } from 'react-router-dom'
import { CATEGORIES } from '../store'

export default function Welcome() {
  const navigate = useNavigate()
  return (
    <div className="app-shell">
      <header className="topbar" role="banner">
        <span className="topbar-logo">🎓 <span>Fresher</span> Guidance Corner</span>
        <span className="topbar-spacer" />
        <Link to="/reviewer" className="topbar-reviewer-link">🔧 Reviewer</Link>
      </header>

      <main className="page">
        {/* Hero */}
        <section className="hero" aria-label="Welcome banner">
          <h1>Find guidance.<br /><span>Ask comfortably.</span></h1>
          <p>Topic-wise guidance for LPU freshers. Get answers checked before they're shared.</p>
          <div className="hero-anon-note" role="note">
            🔒 Questions can be submitted without your name
          </div>
          <div className="hero-actions">
            <button className="btn btn-primary btn-full" onClick={() => navigate('/home')}>
              📖 Explore Guidance
            </button>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <button className="btn btn-secondary" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.25)', fontSize: '0.88rem' }} onClick={() => navigate('/map')}>
                🗺️ Campus Map
              </button>
              <button className="btn btn-secondary" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.25)', fontSize: '0.88rem' }} onClick={() => navigate('/study')}>
                📚 Study & PYQs
              </button>
            </div>
            <button className="btn btn-secondary btn-full" style={{background:'rgba(255,255,255,0.12)', color:'white', border:'1px solid rgba(255,255,255,0.2)'}} onClick={() => navigate('/ask')}>
              ✏️ Ask a Question Anonymously
            </button>
          </div>
        </section>

        {/* Demo notice */}
        <div className="demo-banner" role="note">
          ⚠️ <strong>Demo prototype</strong> — Sample content only. No real LPU data or policies are stored here.
        </div>

        {/* Quick categories */}
        <h2 className="section-title">Browse by topic</h2>
        <div className="category-grid">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              className="cat-card"
              onClick={() => navigate(`/category/${cat.id}`)}
              aria-label={`Browse ${cat.label}`}
            >
              <span className="cat-icon" aria-hidden="true">{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Help link */}
        <div className="mt-3" style={{textAlign:'center'}}>
          <Link to="/help" className="btn btn-secondary btn-sm">
            📞 Get more help
          </Link>
        </div>
      </main>
    </div>
  )
}
