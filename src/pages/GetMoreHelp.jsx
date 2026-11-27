import { Link, useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'

const CONTACTS = [
  {
    id: 1,
    icon: '🏫',
    label: 'Academic Affairs Office',
    details: '[PLACEHOLDER – verify: building, floor, room number, office hours]',
    note: 'For timetable, attendance, and exam queries.',
  },
  {
    id: 2,
    icon: '💻',
    label: 'IT Helpdesk / UMS Support',
    details: '[PLACEHOLDER – verify: location, email, portal ticket URL]',
    note: 'For UMS login issues, portal problems, and tech support.',
  },
  {
    id: 3,
    icon: '🏠',
    label: 'Hostel Administration',
    details: '[PLACEHOLDER – verify: warden contact, hostel block location, office hours]',
    note: 'For hostel rules, room queries, and daily living issues.',
  },
  {
    id: 4,
    icon: '🎓',
    label: 'Student Services Desk',
    details: '[PLACEHOLDER – verify: location, contact number, working hours]',
    note: 'For general student welfare and escalation.',
  },
  {
    id: 5,
    icon: '🔒',
    label: 'Counselling / Sensitive Issues',
    details: '[PLACEHOLDER – verify: LPU counselling centre contact]',
    note: 'If you have a personal concern, please seek appropriate official support.',
  },
]

export default function GetMoreHelp() {
  const navigate = useNavigate()
  return (
    <div className="app-shell">
      <TopBar showBack title="Get More Help" />
      <main className="page">
        <div className="demo-banner">⚠️ All contact details below are placeholders — Team 08 must verify before sharing</div>

        <h1 className="section-title">Official support channels</h1>
        <p className="muted mb-2">
          Use these when the FAQ doesn't answer your question. All details marked [PLACEHOLDER] must be verified from official LPU sources before this prototype is used in a real setting.
        </p>

        {CONTACTS.map(c => (
          <div key={c.id} className="card mb-1">
            <div style={{display:'flex', gap:'0.75rem', alignItems:'flex-start'}}>
              <span style={{fontSize:'1.5rem'}} aria-hidden="true">{c.icon}</span>
              <div>
                <div style={{fontWeight:600, marginBottom:'0.2rem'}}>{c.label}</div>
                <div className="muted" style={{fontSize:'0.85rem', marginBottom:'0.3rem'}}>{c.details}</div>
                <div style={{fontSize:'0.82rem', color:'var(--text)'}}>{c.note}</div>
              </div>
            </div>
          </div>
        ))}

        <div className="alert alert-warning mt-2" role="note">
          ⚠️ Do not use these contact cards as real guidance until all placeholders have been replaced with verified, official details.
        </div>

        <hr className="divider" />
        <div className="gap-sm" style={{justifyContent:'center'}}>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/ask')}>✏️ Ask anonymously</button>
          <Link to="/home" className="btn btn-secondary btn-sm">← Home</Link>
        </div>
      </main>
    </div>
  )
}
