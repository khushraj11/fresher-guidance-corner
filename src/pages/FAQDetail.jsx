import { useParams, useNavigate, Link } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { getFAQById, CATEGORIES } from '../store'

export default function FAQDetail() {
  const { faqId } = useParams()
  const navigate = useNavigate()
  const faq = getFAQById(faqId)

  if (!faq || faq.status !== 'published') {
    return (
      <div className="app-shell">
        <TopBar showBack title="FAQ not found" />
        <main className="page">
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <p>This FAQ is not available.</p>
            <button className="btn btn-primary btn-sm mt-2" onClick={() => navigate('/home')}>Back to home</button>
          </div>
        </main>
      </div>
    )
  }

  const cat = CATEGORIES.find(c => c.id === faq.categoryId)

  return (
    <div className="app-shell">
      <TopBar showBack title="FAQ Answer" />
      <main className="page">
        <div className="demo-banner">⚠️ Demo content — labels marked [DEMO CONTENT] are not verified LPU policy</div>

        {/* Category breadcrumb */}
        <div className="gap-sm mb-2" style={{alignItems:'center'}}>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/category/${faq.categoryId}`)}>
            {cat?.icon} {cat?.label}
          </button>
          <span className="badge badge-green">✓ Reviewed for demo</span>
        </div>

        {/* Question */}
        <div className="card mb-2">
          <h1 style={{fontSize:'1.1rem', fontWeight:700, color:'var(--navy)', lineHeight:1.4}}>
            {faq.title}
          </h1>
        </div>

        {/* Answer */}
        <div className="card mb-2">
          <h2 style={{fontSize:'0.85rem', fontWeight:600, color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:'0.05em', marginBottom:'0.75rem'}}>
            Answer
          </h2>
          <p style={{lineHeight:1.7, whiteSpace:'pre-wrap'}}>{faq.answer}</p>
        </div>

        {/* Meta */}
        <div className="card" style={{background:'var(--surface2)'}}>
          <div style={{display:'flex', flexDirection:'column', gap:'0.5rem', fontSize:'0.85rem'}}>
            <div>
              <strong>Source / Reference:</strong><br />
              <span className="muted">{faq.sourceNote}</span>
            </div>
            {faq.reviewedDate && (
              <div>
                <strong>Demo review date:</strong>{' '}
                <span className="muted">{faq.reviewedDate}</span>
              </div>
            )}
          </div>
        </div>

        <div className="alert alert-warning mt-2" role="note">
          ⚠️ All content in this prototype is sample/demo material. Office names, contacts, links and policies are placeholders. Team 08 must verify all details from official LPU sources before sharing with students.
        </div>

        <hr className="divider" />
        <div className="gap-sm" style={{justifyContent:'center'}}>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/ask')}>✏️ Ask a different question</button>
          <Link to="/home" className="btn btn-secondary btn-sm">← Home</Link>
        </div>
      </main>
    </div>
  )
}
