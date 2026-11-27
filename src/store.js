// ============================================================
//  store.js  –  simple in-memory demo data store
//  Uses localStorage so state survives page refresh.
// ============================================================

export const CATEGORIES = [
  { id: 'academics',   label: 'Academics & Attendance', icon: '📚' },
  { id: 'navigation',  label: 'Campus Navigation',       icon: '🗺️' },
  { id: 'hostel',      label: 'Hostel & Daily Living',   icon: '🏠' },
  { id: 'services',    label: 'University Services',     icon: '🏫' },
  { id: 'general',     label: 'General Questions',       icon: '❓' },
]

const SEED_FAQS = [
  {
    id: 'faq-1',
    categoryId: 'academics',
    title: 'Where can I check the official attendance rules?',
    summary: 'Information about where to find attendance policies.',
    answer: '[DEMO CONTENT – verify before use] Please refer to the official university portal or contact the Academic Affairs office for the latest attendance rules. This answer has been reviewed for demo purposes only.',
    sourceNote: 'Academic Affairs Office (placeholder – verify contact details)',
    status: 'published',
    reviewedDate: '2026-11-20',
  },
  {
    id: 'faq-2',
    categoryId: 'academics',
    title: 'Where can I find my timetable or course information?',
    summary: 'Guidance on locating your class schedule.',
    answer: '[DEMO CONTENT – verify before use] Your timetable is typically available on the student portal (UMS). Log in with your student credentials and look for the timetable section. For issues accessing the portal, contact the IT helpdesk (placeholder).',
    sourceNote: 'UMS Student Portal – contact IT helpdesk for access issues (placeholder)',
    status: 'published',
    reviewedDate: '2026-11-20',
  },
  {
    id: 'faq-3',
    categoryId: 'navigation',
    title: 'How can I identify the correct academic block or classroom?',
    summary: 'Tips on finding your way around campus.',
    answer: '[DEMO CONTENT – verify before use] Campus maps are usually available at the main gate and on notice boards. Each block is numbered/lettered. Ask at the reception or security desk for assistance. A digital map may be available on the university website (placeholder).',
    sourceNote: 'Campus Administration / Security Desk (placeholder)',
    status: 'published',
    reviewedDate: '2026-11-21',
  },
  {
    id: 'faq-4',
    categoryId: 'hostel',
    title: 'Where can I find the current hostel rules?',
    summary: 'Official source for hostel regulations.',
    answer: '[DEMO CONTENT – verify before use] Hostel rules are provided by the Hostel Administration Office at the time of admission. For the latest rules, contact the Hostel Warden or the Student Affairs Office (placeholder).',
    sourceNote: 'Hostel Administration Office (placeholder – verify details)',
    status: 'published',
    reviewedDate: '2026-11-21',
  },
  {
    id: 'faq-5',
    categoryId: 'services',
    title: 'Where should I ask about a university portal issue?',
    summary: 'Who to contact for UMS/portal problems.',
    answer: '[DEMO CONTENT – verify before use] For portal or UMS issues, visit or contact the IT Helpdesk located in [Block / Floor – placeholder]. You can also raise a support ticket via the university portal if the ticket system is accessible.',
    sourceNote: 'IT Helpdesk – location is a placeholder, verify before sharing',
    status: 'published',
    reviewedDate: '2026-11-22',
  },
  {
    id: 'faq-6',
    categoryId: 'general',
    title: 'Who can I contact if my question is not listed?',
    summary: "Escalation options when you can't find an answer.",
    answer: '[DEMO CONTENT – verify before use] If your question is not listed, you can submit it anonymously using the Ask a Question feature on this app. Alternatively, visit the Student Services Desk or the nearest administrative office (placeholder).',
    sourceNote: 'Student Services Desk (placeholder – verify location and hours)',
    status: 'published',
    reviewedDate: '2026-11-22',
  },
]

const STORAGE_KEY_FAQS = 'fgc_faqs'
const STORAGE_KEY_QUESTIONS = 'fgc_questions'

function loadFAQs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_FAQS)
    return raw ? JSON.parse(raw) : [...SEED_FAQS]
  } catch { return [...SEED_FAQS] }
}

function saveFAQs(faqs) {
  localStorage.setItem(STORAGE_KEY_FAQS, JSON.stringify(faqs))
}

function loadQuestions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_QUESTIONS)
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

function saveQuestions(qs) {
  localStorage.setItem(STORAGE_KEY_QUESTIONS, JSON.stringify(qs))
}

function genRefCode() {
  return 'FGC-' + Math.random().toString(36).slice(2, 7).toUpperCase()
}

// ---- Public API ----

export function getAllPublishedFAQs() {
  return loadFAQs().filter(f => f.status === 'published')
}

export function getFAQsByCategory(categoryId) {
  return loadFAQs().filter(f => f.status === 'published' && f.categoryId === categoryId)
}

export function getFAQById(id) {
  return loadFAQs().find(f => f.id === id) || null
}

export function submitQuestion({ categoryId, questionText, context }) {
  const qs = loadQuestions()
  const newQ = {
    id: 'q-' + Date.now(),
    categoryId,
    questionText,
    context: context || '',
    status: 'pending',   // pending | published | rejected
    answer: '',
    sourceNote: '',
    refCode: genRefCode(),
    submittedAt: new Date().toISOString(),
    reviewedAt: null,
  }
  qs.push(newQ)
  saveQuestions(qs)
  return newQ
}

export function getAllPendingQuestions() {
  return loadQuestions().filter(q => q.status === 'pending')
}

export function getAllQuestions() {
  return loadQuestions()
}

export function getQuestionById(id) {
  return loadQuestions().find(q => q.id === id) || null
}

export function approveQuestion(id, { answer, sourceNote }) {
  const qs = loadQuestions()
  const q = qs.find(q => q.id === id)
  if (!q) return null
  q.status = 'published'
  q.answer = answer
  q.sourceNote = sourceNote
  q.reviewedAt = new Date().toISOString()
  saveQuestions(qs)

  // Also add to public FAQs
  const faqs = loadFAQs()
  const faq = {
    id: 'faq-' + id,
    categoryId: q.categoryId,
    title: q.questionText,
    summary: q.questionText.slice(0, 80),
    answer,
    sourceNote,
    status: 'published',
    reviewedDate: new Date().toISOString().slice(0, 10),
  }
  faqs.push(faq)
  saveFAQs(faqs)
  return q
}

export function rejectQuestion(id) {
  const qs = loadQuestions()
  const q = qs.find(q => q.id === id)
  if (!q) return null
  q.status = 'rejected'
  q.reviewedAt = new Date().toISOString()
  saveQuestions(qs)
  return q
}

export function resetDemoData() {
  localStorage.removeItem(STORAGE_KEY_FAQS)
  localStorage.removeItem(STORAGE_KEY_QUESTIONS)
}
