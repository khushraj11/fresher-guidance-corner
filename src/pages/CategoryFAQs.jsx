import { useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { CATEGORIES, getFAQsByCategory } from '../store'

export default function CategoryFAQs() {
  const { categoryId } = useParams()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const cat = CATEGORIES.find(c => c.id === categoryId)
  if (!cat) return <NotFound navigate={navigate} />

  const allFaqs = getFAQsByCategory(categoryId)
  const filtered = search.trim()
    ? allFaqs.filter(f => f.title.toLowerCase().includes(search.toLowerCase()))
    : allFaqs

  return (
    <div className="app-shell">
      <TopBar showBack title={`${cat.icon} ${cat.label}`} />
      <main className="page">
        <div className="demo-banner">⚠️ Sample demo content — not official LPU policy</div>

        <div className="search-bar" role="search">
          <span className="search-icon" aria-hidden="true">🔍</span>
          <input
            type="text"
            placeholder={`Search in ${cat.label}…`}
            value={search}
            onChange={e => setSearch(e.target.value)}
            aria-label={`Search within ${cat.label}`}
          />
          {search && <button onClick={() => setSearch('')} style={{background:'none',border:'none',cursor:'pointer',color:'var(--text-muted)'}} aria-label="Clear">✕</button>}
        </div>

        {/* Category filter pills */}
        <div className="gap-sm mb-2">
          {CATEGORIES.map(c => (
            <button
              key={c.id}
              className={`btn btn-sm ${c.id === categoryId ? 'btn-navy' : 'btn-secondary'}`}
              onClick={() => navigate(`/category/${c.id}`)}
              aria-pressed={c.id === categoryId}
            >
              {c.icon} {c.label.split(' ')[0]}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <p>{search ? `No FAQs match "${search}"` : `No FAQs in this category yet.`}</p>
            <p className="muted mt-1">Your question might be the first one here!</p>
            <button className="btn btn-primary btn-sm mt-2" onClick={() => navigate('/ask')}>
              Ask anonymously
            </button>
          </div>
        ) : (
          <section aria-label={`FAQs for ${cat.label}`}>
            <p className="muted mb-1">{filtered.length} question{filtered.length !== 1 ? 's' : ''}</p>
            {filtered.map(faq => (
              <div
                key={faq.id}
                className="faq-item mb-1"
                tabIndex={0} role="button"
                onClick={() => navigate(`/faq/${faq.id}`)}
                onKeyDown={e => e.key === 'Enter' && navigate(`/faq/${faq.id}`)}
                aria-label={`View FAQ: ${faq.title}`}
              >
                <div>
                  <div className="faq-item-title">{faq.title}</div>
                  <div className="faq-item-summary">{faq.summary}</div>
                </div>
                <span className="badge badge-green" style={{flexShrink:0}}>Reviewed</span>
              </div>
            ))}
          </section>
        )}

        <hr className="divider" />
        <div className="gap-sm" style={{justifyContent:'center'}}>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/ask')}>✏️ Ask anonymously</button>
          <Link to="/home" className="btn btn-secondary btn-sm">← All topics</Link>
        </div>
      </main>
    </div>
  )
}

function NotFound({ navigate }) {
  return (
    <div className="app-shell">
      <TopBar showBack title="Not found" />
      <main className="page">
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <p>Category not found.</p>
          <button className="btn btn-primary btn-sm mt-2" onClick={() => navigate('/home')}>Go to home</button>
        </div>
      </main>
    </div>
  )
}
