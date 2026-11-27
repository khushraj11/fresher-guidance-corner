import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllQuestions, getQuestionById, approveQuestion, rejectQuestion, CATEGORIES, resetDemoData } from '../store'

export default function Reviewer() {
  const navigate = useNavigate()
  const [questions, setQuestions] = useState([])
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('pending')
  const [resetConfirm, setResetConfirm] = useState(false)

  function reload() {
    setQuestions(getAllQuestions())
  }

  useEffect(() => { reload() }, [])

  const filtered = questions.filter(q => filter === 'all' ? true : q.status === filter)

  function openQuestion(id) {
    setSelected(getQuestionById(id))
  }

  function handleApprove(id, answer, sourceNote) {
    approveQuestion(id, { answer, sourceNote })
    reload()
    setSelected(null)
  }

  function handleReject(id) {
    rejectQuestion(id)
    reload()
    setSelected(null)
  }

  function handleReset() {
    resetDemoData()
    reload()
    setSelected(null)
    setResetConfirm(false)
  }

  return (
    <div style={{minHeight:'100dvh', display:'flex', flexDirection:'column', background:'#f1f5f9'}}>
      {/* Reviewer header */}
      <header style={{
        background:'#1a2744', color:'white', padding:'0.9rem 1rem',
        display:'flex', alignItems:'center', gap:'0.75rem',
        position:'sticky', top:0, zIndex:50, boxShadow:'var(--shadow-md)'
      }}>
        <span style={{fontWeight:700, fontSize:'1.05rem'}}>🔧 Demo Reviewer Area</span>
        <span style={{flex:1}} />
        <button className="btn btn-secondary btn-sm" onClick={() => navigate('/')} style={{color:'white', background:'rgba(255,255,255,0.1)', border:'1px solid rgba(255,255,255,0.2)'}}>
          ← Student view
        </button>
      </header>

      {/* Admin notice */}
      <div style={{background:'#fef9c3', borderBottom:'1px solid #fcd34d', padding:'0.5rem 1rem', fontSize:'0.82rem', color:'#78350f', display:'flex', gap:'0.5rem'}}>
        ⚠️ <strong>Demo-only reviewer area.</strong> This is NOT a secure production admin console. Real deployment requires proper authentication, access controls, and moderation policies.
      </div>

      <div style={{flex:1, display:'flex', flexDirection:'column', maxWidth:900, margin:'0 auto', width:'100%', padding:'1rem'}}>
        {/* Stats row */}
        <div style={{display:'flex', gap:'0.75rem', marginBottom:'1rem', flexWrap:'wrap'}}>
          {[
            { label: 'Pending', status:'pending', color:'var(--yellow)', bg:'var(--yellow-bg)' },
            { label: 'Published', status:'published', color:'var(--green)', bg:'var(--green-bg)' },
            { label: 'Rejected', status:'rejected', color:'var(--red)', bg:'var(--red-bg)' },
          ].map(s => {
            const count = questions.filter(q => q.status === s.status).length
            return (
              <button
                key={s.status}
                onClick={() => { setFilter(s.status); setSelected(null) }}
                style={{
                  background: filter === s.status ? s.bg : 'white',
                  border: `2px solid ${filter === s.status ? s.color : 'var(--border)'}`,
                  borderRadius:10, padding:'0.5rem 1rem', cursor:'pointer',
                  fontFamily:'inherit', display:'flex', flexDirection:'column', alignItems:'center'
                }}
              >
                <span style={{fontSize:'1.4rem', fontWeight:700, color: s.color}}>{count}</span>
                <span style={{fontSize:'0.8rem', color:'var(--text-muted)'}}>{s.label}</span>
              </button>
            )
          })}
          <button
            onClick={() => { setFilter('all'); setSelected(null) }}
            style={{
              background: filter === 'all' ? 'var(--surface2)' : 'white',
              border: `2px solid ${filter === 'all' ? 'var(--navy)' : 'var(--border)'}`,
              borderRadius:10, padding:'0.5rem 1rem', cursor:'pointer', fontFamily:'inherit',
              display:'flex', flexDirection:'column', alignItems:'center'
            }}
          >
            <span style={{fontSize:'1.4rem', fontWeight:700, color:'var(--navy)'}}>{questions.length}</span>
            <span style={{fontSize:'0.8rem', color:'var(--text-muted)'}}>All</span>
          </button>

          {/* Reset button */}
          <div style={{marginLeft:'auto'}}>
            {!resetConfirm ? (
              <button className="btn btn-danger btn-sm" onClick={() => setResetConfirm(true)}>
                🗑 Reset Demo Data
              </button>
            ) : (
              <div style={{display:'flex', gap:'0.4rem', alignItems:'center'}}>
                <span style={{fontSize:'0.82rem', color:'var(--red)'}}>Sure?</span>
                <button className="btn btn-danger btn-sm" onClick={handleReset}>Yes, reset</button>
                <button className="btn btn-secondary btn-sm" onClick={() => setResetConfirm(false)}>Cancel</button>
              </div>
            )}
          </div>
        </div>

        <div style={{display:'flex', gap:'1rem', flex:1, minHeight:0, flexWrap:'wrap'}}>
          {/* Question list */}
          <div style={{flex:'0 0 320px', display:'flex', flexDirection:'column', gap:'0.5rem', minWidth:0}}>
            <h2 style={{fontSize:'0.9rem', fontWeight:600, color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:'0.05em'}}>
              Questions ({filtered.length})
            </h2>
            {filtered.length === 0 && (
              <div className="empty-state">
                <div className="empty-icon">📭</div>
                <p>No {filter} questions.</p>
                {filter === 'pending' && <p className="muted mt-1">Students haven't submitted any questions yet.</p>}
              </div>
            )}
            {filtered.map(q => (
              <ReviewQRow
                key={q.id}
                question={q}
                isSelected={selected?.id === q.id}
                onClick={() => openQuestion(q.id)}
              />
            ))}
          </div>

          {/* Detail panel */}
          <div style={{flex:1, minWidth:0}}>
            {!selected ? (
              <div className="empty-state" style={{paddingTop:'4rem'}}>
                <div className="empty-icon">👆</div>
                <p>Select a question to review it.</p>
              </div>
            ) : (
              <ReviewDetail
                question={selected}
                onApprove={handleApprove}
                onReject={handleReject}
                onClose={() => setSelected(null)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function ReviewQRow({ question, isSelected, onClick }) {
  const cat = CATEGORIES.find(c => c.id === question.categoryId)
  const statusColors = {
    pending: { bg:'var(--yellow-bg)', color:'var(--yellow)', label:'Pending' },
    published: { bg:'var(--green-bg)', color:'var(--green)', label:'Published' },
    rejected: { bg:'var(--red-bg)', color:'var(--red)', label:'Rejected' },
  }
  const s = statusColors[question.status] || statusColors.pending
  return (
    <div
      onClick={onClick}
      tabIndex={0}
      role="button"
      onKeyDown={e => e.key === 'Enter' && onClick()}
      style={{
        background: isSelected ? '#eff6ff' : 'white',
        border: `1.5px solid ${isSelected ? '#3b82f6' : 'var(--border)'}`,
        borderRadius:10, padding:'0.75rem', cursor:'pointer',
      }}
    >
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:'0.5rem'}}>
        <span style={{fontSize:'0.8rem', color:'var(--text-muted)'}}>{cat?.icon} {cat?.label}</span>
        <span className="badge" style={{background:s.bg, color:s.color, flexShrink:0}}>{s.label}</span>
      </div>
      <div style={{fontWeight:500, fontSize:'0.9rem', marginTop:'0.3rem', lineHeight:1.4}}>
        {question.questionText.slice(0, 90)}{question.questionText.length > 90 ? '…' : ''}
      </div>
      <div style={{fontSize:'0.75rem', color:'var(--text-muted)', marginTop:'0.3rem'}}>
        {new Date(question.submittedAt).toLocaleString()}
      </div>
    </div>
  )
}

function ReviewDetail({ question, onApprove, onReject, onClose }) {
  const cat = CATEGORIES.find(c => c.id === question.categoryId)
  const [answer, setAnswer] = useState(question.answer || '')
  const [sourceNote, setSourceNote] = useState(question.sourceNote || '')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const isReadOnly = question.status !== 'pending'

  async function handleApprove() {
    const e = {}
    if (answer.trim().length < 10) e.answer = 'Please write an answer (at least 10 characters).'
    if (!sourceNote.trim()) e.sourceNote = 'Please add a source or reference note.'
    if (Object.keys(e).length) { setErrors(e); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 400))
    onApprove(question.id, answer.trim(), sourceNote.trim())
  }

  async function handleReject() {
    if (!window.confirm('Reject this question? It will not be published.')) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 300))
    onReject(question.id)
  }

  return (
    <div className="card">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1rem'}}>
        <h2 style={{fontSize:'1rem', fontWeight:700, color:'var(--navy)'}}>Review Question</h2>
        <button className="btn btn-secondary btn-sm" onClick={onClose}>✕ Close</button>
      </div>

      {/* Question meta */}
      <div style={{background:'var(--surface2)', borderRadius:8, padding:'0.75rem', marginBottom:'1rem'}}>
        <div style={{display:'flex', gap:'0.5rem', marginBottom:'0.5rem', flexWrap:'wrap'}}>
          <span className="badge badge-blue">{cat?.icon} {cat?.label}</span>
          {question.status === 'pending' && <span className="badge badge-yellow">⏳ Pending review</span>}
          {question.status === 'published' && <span className="badge badge-green">✓ Published</span>}
          {question.status === 'rejected' && <span className="badge badge-red">✗ Rejected</span>}
        </div>
        <p style={{fontWeight:500, lineHeight:1.5}}>{question.questionText}</p>
        {question.context && (
          <p style={{color:'var(--text-muted)', fontSize:'0.85rem', marginTop:'0.4rem'}}>
            <strong>Context:</strong> {question.context}
          </p>
        )}
        <p style={{color:'var(--text-muted)', fontSize:'0.75rem', marginTop:'0.4rem'}}>
          Submitted: {new Date(question.submittedAt).toLocaleString()} | Ref: {question.refCode}
        </p>
      </div>

      {isReadOnly ? (
        // Read-only view for already processed questions
        <div>
          {question.answer && (
            <>
              <div className="form-group">
                <label>Published answer</label>
                <div style={{background:'var(--surface2)', borderRadius:8, padding:'0.75rem', fontSize:'0.9rem', lineHeight:1.6}}>
                  {question.answer}
                </div>
              </div>
              <div className="form-group">
                <label>Source note</label>
                <div style={{background:'var(--surface2)', borderRadius:8, padding:'0.75rem', fontSize:'0.9rem'}}>
                  {question.sourceNote}
                </div>
              </div>
            </>
          )}
          <div className="alert alert-info">
            This question has been {question.status}. No further action needed.
          </div>
        </div>
      ) : (
        // Editable review form
        <>
          <div className="form-group">
            <label htmlFor="rev-answer">
              Answer <span className="req" aria-hidden="true">*</span>
            </label>
            <textarea
              id="rev-answer"
              rows={6}
              placeholder="Write a source-backed answer. Use [DEMO CONTENT] label and direct to official sources."
              value={answer}
              onChange={e => { setAnswer(e.target.value); setErrors(r => ({...r, answer:undefined})) }}
              aria-invalid={!!errors.answer}
              disabled={loading}
            />
            {errors.answer && <span className="field-error" role="alert">{errors.answer}</span>}
            <span className="field-hint">Label demo content clearly. Direct students to verify from official sources.</span>
          </div>

          <div className="form-group">
            <label htmlFor="rev-source">
              Source / Reference note <span className="req" aria-hidden="true">*</span>
            </label>
            <input
              id="rev-source"
              type="text"
              placeholder="e.g. Academic Affairs Office (verify details before publishing)"
              value={sourceNote}
              onChange={e => { setSourceNote(e.target.value); setErrors(r => ({...r, sourceNote:undefined})) }}
              aria-invalid={!!errors.sourceNote}
              disabled={loading}
            />
            {errors.sourceNote && <span className="field-error" role="alert">{errors.sourceNote}</span>}
          </div>

          <div className="alert alert-warning mb-2">
            ✅ An answer and source note are required before you can publish. Only approved answers appear in student FAQs.
          </div>

          <div style={{display:'flex', gap:'0.75rem', flexWrap:'wrap'}}>
            <button className="btn btn-primary" onClick={handleApprove} disabled={loading}>
              {loading ? '⏳' : '✅'} Approve & Publish
            </button>
            <button className="btn btn-danger" onClick={handleReject} disabled={loading}>
              {loading ? '⏳' : '✗'} Reject
            </button>
          </div>
        </>
      )}
    </div>
  )
}
