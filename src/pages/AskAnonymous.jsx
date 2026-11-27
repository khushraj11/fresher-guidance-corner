import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { CATEGORIES, submitQuestion } from '../store'

const MIN_QUESTION_LEN = 10

export default function AskAnonymous() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ categoryId: '', questionText: '', context: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  function validate() {
    const e = {}
    if (!form.categoryId) e.categoryId = 'Please choose a category.'
    if (form.questionText.trim().length < MIN_QUESTION_LEN)
      e.questionText = `Question must be at least ${MIN_QUESTION_LEN} characters.`
    return e
  }

  function handleChange(field, value) {
    setForm(f => ({ ...f, [field]: value }))
    setErrors(e => ({ ...e, [field]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const v = validate()
    if (Object.keys(v).length) { setErrors(v); return }
    setLoading(true)
    // Simulate a brief async delay for realism
    await new Promise(r => setTimeout(r, 600))
    const q = submitQuestion({
      categoryId: form.categoryId,
      questionText: form.questionText.trim(),
      context: form.context.trim(),
    })
    setLoading(false)
    navigate('/confirmation', { state: { refCode: q.refCode } })
  }

  return (
    <div className="app-shell">
      <TopBar showBack title="Ask a Question" />
      <main className="page">
        <div className="demo-banner">⚠️ Demo prototype — do not enter real personal information</div>

        <div className="alert alert-info mb-2" role="note">
          🔒 <strong>Anonymous submission.</strong> You do not need to enter your name, student ID, phone, or email. Please do not include personal or sensitive details in your question.
        </div>

        <form onSubmit={handleSubmit} noValidate aria-label="Anonymous question form">
          {/* Category */}
          <div className="form-group">
            <label htmlFor="category">
              Category <span className="req" aria-hidden="true">*</span>
            </label>
            <select
              id="category"
              value={form.categoryId}
              onChange={e => handleChange('categoryId', e.target.value)}
              aria-required="true"
              aria-describedby={errors.categoryId ? 'cat-error' : undefined}
              aria-invalid={!!errors.categoryId}
            >
              <option value="">— Select a topic —</option>
              {CATEGORIES.map(c => (
                <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
              ))}
            </select>
            {errors.categoryId && <span id="cat-error" className="field-error" role="alert">{errors.categoryId}</span>}
          </div>

          {/* Question */}
          <div className="form-group">
            <label htmlFor="question">
              Your question <span className="req" aria-hidden="true">*</span>
            </label>
            <textarea
              id="question"
              rows={5}
              placeholder="Type your question here… (minimum 10 characters)"
              value={form.questionText}
              onChange={e => handleChange('questionText', e.target.value)}
              maxLength={1000}
              aria-required="true"
              aria-describedby="q-hint q-count"
              aria-invalid={!!errors.questionText}
            />
            <span id="q-hint" className="field-hint">
              Please do not include personal or sensitive details in your question.
            </span>
            <span id="q-count" className="field-hint" aria-live="polite">
              {form.questionText.length} / 1000
            </span>
            {errors.questionText && <span className="field-error" role="alert">{errors.questionText}</span>}
          </div>

          {/* Optional context */}
          <div className="form-group">
            <label htmlFor="context">
              Optional context <span className="muted" style={{fontWeight:400}}>(non-identifying only)</span>
            </label>
            <textarea
              id="context"
              rows={2}
              placeholder="e.g. 'First year student, unsure which block to visit'"
              value={form.context}
              onChange={e => handleChange('context', e.target.value)}
              maxLength={300}
              aria-describedby="ctx-hint"
            />
            <span id="ctx-hint" className="field-hint">
              Add helpful context — but do NOT include your name, roll number, room number, or other identifying details.
            </span>
          </div>

          {/* Privacy note */}
          <div className="alert alert-warning mb-2" role="note">
            🔐 <strong>Privacy note:</strong> This is a prototype. While the form does not ask for identifying details, the demo platform may retain technical logs. Do not enter sensitive personal information.
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? '⏳ Submitting…' : '📤 Submit Question'}
          </button>
        </form>
      </main>
    </div>
  )
}
