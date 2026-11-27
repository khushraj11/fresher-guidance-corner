import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { CATEGORIES, getAllPublishedFAQs } from '../store'

export default function Home() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const allFaqs = getAllPublishedFAQs()
  const filtered = search.trim().length > 1
    ? allFaqs.filter(f =>
        f.title.toLowerCase().includes(search.toLowerCase()) ||
        (f.summary || '').toLowerCase().includes(search.toLowerCase())
      )
    : []

  return (
    <div className="app-shell">
      <TopBar />
      <main className="page">
        <h1 className="section-title" style={{marginBottom:'0.5rem'}}>How can we help?</h1>
        <p className="muted mb-2">Browse topics or search for guidance.</p>

        {/* Search */}
        <div className="search-bar" role="search">
          <span className="search-icon" aria-hidden="true">🔍</span>
          <input
            type="text"
            placeholder="Search FAQs…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            aria-label="Search frequently asked questions"
          />
          {search && (
            <button onClick={() => setSearch('')} style={{background:'none',border:'none',cursor:'pointer',color:'var(--text-muted)'}} aria-label="Clear search">✕</button>
          )}
        </div>

        {/* Search results */}
        {search.trim().length > 1 && (
          <section aria-label="Search results">
            {filtered.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🔎</div>
                <p>No FAQs found for "<strong>{search}</strong>".</p>
                <p className="muted mt-1">Try different words, or ask your question anonymously.</p>
                <button className="btn btn-primary btn-sm mt-2" onClick={() => navigate('/ask')}>
                  Ask anonymously
                </button>
              </div>
            ) : (
              <>
                <p className="muted mb-1">{filtered.length} result{filtered.length !== 1 ? 's' : ''} found</p>
                {filtered.map(faq => (
                  <FAQItem key={faq.id} faq={faq} onClick={() => navigate(`/faq/${faq.id}`)} />
                ))}
              </>
            )}
          </section>
        )}

        {/* Categories */}
        {!search.trim() && (
          <>
            <h2 className="section-title">Browse by topic</h2>
            <div className="category-grid" role="list">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  className="cat-card"
                  role="listitem"
                  onClick={() => navigate(`/category/${cat.id}`)}
                  aria-label={`Browse ${cat.label}`}
                >
                  <span className="cat-icon" aria-hidden="true">{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {/* CTA row */}
        <hr className="divider" />
        <div className="gap-sm" style={{justifyContent:'center'}}>
          <Link to="/map" className="btn btn-secondary btn-sm">🗺️ LPU Campus Map</Link>
          <Link to="/study" className="btn btn-secondary btn-sm">📚 Study Hub & PYQ Practice</Link>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/ask')}>
            ✏️ Ask anonymously
          </button>
          <Link to="/help" className="btn btn-secondary btn-sm">📞 Get more help</Link>
        </div>
      </main>
    </div>
  )
}

function FAQItem({ faq, onClick }) {
  return (
    <div className="faq-item mb-1" onClick={onClick} tabIndex={0} role="button"
      onKeyDown={e => e.key === 'Enter' && onClick()}
      aria-label={`View answer: ${faq.title}`}
    >
      <div>
        <div className="faq-item-title">{faq.title}</div>
        <div className="faq-item-summary">{faq.summary}</div>
      </div>
      <span className="badge badge-green" style={{flexShrink:0}}>Reviewed</span>
    </div>
  )
}
