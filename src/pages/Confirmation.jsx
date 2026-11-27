import { useLocation, useNavigate, Link } from 'react-router-dom'
import TopBar from '../components/TopBar'

export default function Confirmation() {
  const location = useLocation()
  const navigate = useNavigate()
  const refCode = location.state?.refCode || 'FGC-DEMO'

  return (
    <div className="app-shell">
      <TopBar showBack title="Question Submitted" />
      <main className="page" style={{textAlign:'center'}}>
        {/* Success illustration */}
        <div style={{
          background: 'var(--green-bg)', borderRadius: '50%',
          width: 80, height: 80, margin: '1.5rem auto 1rem',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem'
        }} role="img" aria-label="Success">
          ✅
        </div>

        <h1 style={{fontSize:'1.3rem', fontWeight:700, color:'var(--green)', marginBottom:'0.5rem'}}>
          Question submitted!
        </h1>
        <p className="muted" style={{maxWidth:360, margin:'0 auto 1.5rem'}}>
          Your question has been received. A reviewer will check it and add a verified answer before it's published.
        </p>

        {/* Reference code */}
        <div className="card" style={{maxWidth:320, margin:'0 auto 1.5rem'}}>
          <p className="muted" style={{fontSize:'0.82rem', marginBottom:'0.4rem'}}>Your demo reference code</p>
          <div style={{
            fontFamily:'monospace', fontSize:'1.5rem', fontWeight:700,
            color:'var(--navy)', letterSpacing:'0.08em'
          }} aria-label={`Reference code: ${refCode}`}>
            {refCode}
          </div>
          <p className="muted" style={{fontSize:'0.78rem', marginTop:'0.5rem'}}>
            (For this demo prototype, this code is not tracked externally.)
          </p>
        </div>

        {/* What happens next */}
        <div className="alert alert-info" style={{textAlign:'left', maxWidth:400, margin:'0 auto 1.5rem'}}>
          <strong>What happens next?</strong>
          <ul style={{marginTop:'0.5rem', paddingLeft:'1.2rem', display:'flex', flexDirection:'column', gap:'0.3rem'}}>
            <li>A reviewer reads your question.</li>
            <li>They write a source-backed answer (or reject if needed).</li>
            <li>Once approved, the answer appears in the relevant topic FAQ.</li>
            <li>No exact response time is guaranteed — this is a demo.</li>
          </ul>
        </div>

        <div style={{display:'flex', flexDirection:'column', gap:'0.75rem', maxWidth:300, margin:'0 auto'}}>
          <Link to="/home" className="btn btn-primary btn-full">📖 Browse existing FAQs</Link>
          <button className="btn btn-secondary btn-full" onClick={() => navigate('/ask')}>✏️ Ask another question</button>
        </div>
      </main>
    </div>
  )
}
