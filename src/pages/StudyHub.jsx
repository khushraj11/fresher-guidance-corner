import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'

// Comprehensive Study Materials & PYQs for First Year Freshers
const COURSES = [
  { id: 'cse101', name: 'CSE101: Computer Programming in C/C++', school: 'School of Computer Science' },
  { id: 'int108', name: 'INT108: Python Programming Fundamentals', school: 'School of Computer Science' },
  { id: 'mth165', name: 'MTH165: Mathematics for Engineers - I (Calculus & Matrices)', school: 'School of Basic Sciences' },
  { id: 'phy110', name: 'PHY110: Engineering Physics & Mechanics', school: 'School of Basic Sciences' },
  { id: 'mec107', name: 'MEC107: Engineering Graphics & CAD Essentials', school: 'School of Mechanical Engineering' },
  { id: 'int335', name: 'INT335: Design Thinking & Campus Innovation', school: 'School of Computer Science' },
]

const SAMPLE_PYQS = [
  {
    id: 'pyq-1',
    courseId: 'cse101',
    exam: 'End-Term Examination (Dec 2023)',
    term: 'Term End',
    year: '2023',
    downloadUrl: '#',
    topics: ['Pointers & Dynamic Memory', 'Structures & Unions', 'File Handling in C', 'Recursion'],
    importantQuestions: [
      'Differentiate between call by value and call by reference with suitable memory trace diagram.',
      'Write a C program to reverse a linked list using iterative and recursive approach.',
      'Explain storage classes in C: auto, static, extern, and register with scope and lifetime.'
    ]
  },
  {
    id: 'pyq-2',
    courseId: 'cse101',
    exam: 'Mid-Term Examination (Oct 2023)',
    term: 'Mid-Term (CA/MTE)',
    year: '2023',
    downloadUrl: '#',
    topics: ['Loops and Flow Control', '1D/2D Arrays', 'Functions and Prototypes'],
    importantQuestions: [
      'Write an efficient C algorithm to search an element in a sorted 2D matrix.',
      'Explain nested loop performance and convert a while loop to do-while.'
    ]
  },
  {
    id: 'pyq-3',
    courseId: 'int108',
    exam: 'End-Term Examination (May 2024)',
    term: 'Term End',
    year: '2024',
    downloadUrl: '#',
    topics: ['Lists, Tuples & Dictionaries', 'OOP in Python', 'Exception Handling', 'Regex'],
    importantQuestions: [
      'Compare list comprehension with map() and filter() in terms of memory and performance.',
      'Demonstrate polymorphism and method overriding with a practical Shape class hierarchy.'
    ]
  },
  {
    id: 'pyq-4',
    courseId: 'mth165',
    exam: 'End-Term Examination (Dec 2023)',
    term: 'Term End',
    year: '2023',
    downloadUrl: '#',
    topics: ['Eigenvalues & Eigenvectors', 'Cayley-Hamilton Theorem', 'Taylor & Maclaurin Series', 'Partial Derivatives'],
    importantQuestions: [
      'Find the characteristic equation and verify Cayley-Hamilton theorem for matrix A=[[1,2],[3,4]].',
      'Test convergence of alternating series using Leibniz theorem with error bound.'
    ]
  },
  {
    id: 'pyq-5',
    courseId: 'phy110',
    exam: 'End-Term Examination (Dec 2023)',
    term: 'Term End',
    year: '2023',
    downloadUrl: '#',
    topics: ['Wave Optics & Interference', 'Laser and Fibre Optics', 'Quantum Mechanics Intro'],
    importantQuestions: [
      'Derive the expression for fringe width in Youngs Double Slit experiment.',
      'Explain spontaneous and stimulated emission and construction of He-Ne Laser.'
    ]
  },
  {
    id: 'pyq-6',
    courseId: 'int335',
    exam: 'CP1 to CP5 Continuous Evaluation Guide',
    term: 'Design Thinking Project',
    year: '2024',
    downloadUrl: '#',
    topics: ['Empathy Mapping', 'Problem Definition', 'Ideation & Prototyping', 'Testing Matrix'],
    importantQuestions: [
      'Define the 5 stages of Stanford Design Thinking Framework with LPU campus examples.',
      'Explain the difference between CP5 rough functional prototype and CP6 neutral user testing plan.'
    ]
  }
]

// Interactive Practice Quiz Questions for Self-Assessment
const PRACTICE_QUIZ = [
  {
    id: 'q1',
    courseId: 'cse101',
    question: 'In C, what is the return type of the malloc() function before casting?',
    options: ['int*', 'char*', 'void*', 'double*'],
    correct: 2,
    explanation: 'malloc() allocates raw unformatted memory and returns a generic pointer of type void*.'
  },
  {
    id: 'q2',
    courseId: 'cse101',
    question: 'Which operator is used to access members of a structure using a pointer in C?',
    options: ['. (dot)', '-> (arrow)', '* (asterisk)', '& (ampersand)'],
    correct: 1,
    explanation: 'The arrow operator (->) dereferences the pointer and accesses the structure member.'
  },
  {
    id: 'q3',
    courseId: 'int108',
    question: 'Which of the following data structures in Python is immutable?',
    options: ['List', 'Dictionary', 'Set', 'Tuple'],
    correct: 3,
    explanation: 'Tuples cannot be modified after creation; their elements and lengths are fixed.'
  },
  {
    id: 'q4',
    courseId: 'mth165',
    question: 'If λ is an eigenvalue of an invertible matrix A, what is the eigenvalue of A⁻¹?',
    options: ['λ', '-λ', '1/λ', 'λ²'],
    correct: 2,
    explanation: 'For any non-zero eigenvalue λ of an invertible matrix A, the eigenvalue of A⁻¹ is 1/λ.'
  },
  {
    id: 'q5',
    courseId: 'int335',
    question: 'What is the primary rule of conducting a neutral user test in Design Thinking (CP5/CP6)?',
    options: [
      'Convince the user that your solution is the best one.',
      'Test the prototype, not the user; observe without coaching or defending.',
      'Tell the user step-by-step what buttons to click.',
      'Collect real student names, registration numbers, and phone numbers.'
    ],
    correct: 1,
    explanation: 'A neutral test requires observing unbiased student behavior without guiding or coaching them.'
  }
]

export default function StudyHub() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('pyqs') // 'pyqs', 'practice', 'syllabus', 'tips'
  const [selectedCourse, setSelectedCourse] = useState('cse101')
  
  // Practice Quiz State
  const [quizAnswers, setQuizAnswers] = useState({})
  const [showQuizResults, setShowQuizResults] = useState(false)

  const activeCourseObj = COURSES.find(c => c.id === selectedCourse) || COURSES[0]
  const coursePYQs = SAMPLE_PYQS.filter(p => p.courseId === selectedCourse)
  const courseQuizzes = PRACTICE_QUIZ.filter(q => selectedCourse === 'all' || q.courseId === selectedCourse)

  const handleOptionSelect = (qId, optionIdx) => {
    if (showQuizResults) return
    setQuizAnswers(prev => ({ ...prev, [qId]: optionIdx }))
  }

  const calculateScore = () => {
    let score = 0
    courseQuizzes.forEach(q => {
      if (quizAnswers[q.id] === q.correct) score++
    })
    return score
  }

  return (
    <div className="app-shell">
      <TopBar showBack title="LPU Fresher Study Hub & PYQs" />
      <main className="page page-wide">
        {/* Banner */}
        <div className="card mb-2" style={{ background: 'linear-gradient(135deg, #1e3a5f 0%, #0d9488 100%)', color: 'white', border: 'none' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', marginBottom: '0.4rem' }}>
                First 15 Days & Exam Prep
              </span>
              <h1 style={{ fontSize: '1.35rem', fontWeight: 700, margin: '0.2rem 0' }}>
                📚 Fresher Academic & Study Hub
              </h1>
              <p style={{ margin: 0, color: '#e0f2fe', fontSize: '0.88rem' }}>
                Previous Year Question papers (PYQs), interactive practice quizzes, syllabus checkpoints & study tips.
              </p>
            </div>
            <Link to="/map" className="btn btn-secondary btn-sm" style={{ background: 'white', color: 'var(--navy)' }}>
              🗺️ Find Central Library on Map
            </Link>
          </div>
        </div>

        {/* Tab Selector */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', borderBottom: '2px solid var(--border)', paddingBottom: '0.5rem', overflowX: 'auto' }}>
          {[
            { id: 'pyqs', label: '📑 Previous Year Papers (PYQs)', icon: '📑' },
            { id: 'practice', label: '🎯 Self-Practice Quiz', icon: '🎯' },
            { id: 'syllabus', label: '📋 First Year Subjects & Syllabus', icon: '📋' },
            { id: 'tips', label: '💡 Exam & 75% Attendance Tips', icon: '💡' }
          ].map(tab => (
            <button
              key={tab.id}
              className={`btn btn-sm ${activeTab === tab.id ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab(tab.id)}
              style={{ whiteSpace: 'nowrap', borderRadius: '20px' }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Course Filter Dropdown */}
        <div className="card mb-2" style={{ padding: '0.75rem 1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <label htmlFor="course-select" style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--navy)' }}>
              Select Course / Subject:
            </label>
            <select
              id="course-select"
              value={selectedCourse}
              onChange={e => {
                setSelectedCourse(e.target.value)
                setShowQuizResults(false)
                setQuizAnswers({})
              }}
              style={{ maxWidth: '420px', flex: '1 1 280px', margin: 0 }}
            >
              {COURSES.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <span className="badge badge-grey">{activeCourseObj.school}</span>
          </div>
        </div>

        {/* ================= TAB 1: PYQs ================= */}
        {activeTab === 'pyqs' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--navy)', margin: 0 }}>
                PYQ Papers for {activeCourseObj.name}
              </h2>
              <span className="badge badge-blue">Verified LPU Format</span>
            </div>

            {coursePYQs.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📂</div>
                <p>PYQs for this subject are being compiled from previous terms.</p>
                <button className="btn btn-primary btn-sm mt-1" onClick={() => navigate('/ask')}>
                  Request this PYQ anonymously
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {coursePYQs.map(pyq => (
                  <div key={pyq.id} className="card" style={{ borderLeft: '4px solid var(--teal)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <div>
                        <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--navy)', margin: '0 0 0.25rem' }}>
                          📄 {pyq.exam}
                        </h3>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.2rem' }}>
                          <span className="badge badge-grey">{pyq.term}</span>
                          <span className="badge badge-blue">Session {pyq.year}</span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => alert(`[DEMO NOTICE] Downloading specimen copy for ${pyq.exam}. For official copies, consult Central Library or UMS e-Resources.`)}
                        >
                          ⬇️ Download Paper PDF
                        </button>
                      </div>
                    </div>

                    {/* Topics covered */}
                    <div style={{ marginTop: '0.75rem', background: 'var(--surface2)', padding: '0.5rem 0.75rem', borderRadius: '6px' }}>
                      <strong style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Key High-Yield Topics:</strong>
                      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.3rem' }}>
                        {pyq.topics.map(t => (
                          <span key={t} className="badge badge-green" style={{ fontSize: '0.75rem' }}>
                            ✓ {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Most Repeated Questions */}
                    <div style={{ marginTop: '0.75rem' }}>
                      <strong style={{ fontSize: '0.82rem', color: 'var(--navy)' }}>🔥 Most Frequent Questions in this Paper:</strong>
                      <ul style={{ margin: '0.4rem 0 0', paddingLeft: '1.2rem', fontSize: '0.85rem', color: 'var(--text)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                        {pyq.importantQuestions.map((iq, idx) => (
                          <li key={idx}>{iq}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 2: SELF-PRACTICE QUIZ ================= */}
        {activeTab === 'practice' && (
          <div>
            <div className="card mb-2" style={{ background: '#ecfdf5', border: '1px solid #a7f3d0' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#065f46', margin: '0 0 0.25rem' }}>
                🎯 Interactive Knowledge Practice Test
              </h2>
              <p style={{ margin: 0, fontSize: '0.85rem', color: '#047857' }}>
                Test your fundamental grasp of concepts frequently tested in LPU continuous evaluations (CA1, CA2) and MTEs.
              </p>
            </div>

            {courseQuizzes.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📝</div>
                <p>No sample quiz loaded for this specific subject yet.</p>
                <button className="btn btn-secondary btn-sm mt-1" onClick={() => setSelectedCourse('cse101')}>
                  Switch to CSE101 / C Programming Quiz
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {courseQuizzes.map((quiz, qIdx) => {
                  const selectedOpt = quizAnswers[quiz.id]
                  return (
                    <div key={quiz.id} className="card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                        <span style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '0.95rem' }}>
                          Q{qIdx + 1}. {quiz.question}
                        </span>
                      </div>

                      {/* Options */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.75rem' }}>
                        {quiz.options.map((opt, optIdx) => {
                          const isChosen = selectedOpt === optIdx
                          let optStyle = {
                            padding: '0.6rem 0.85rem',
                            borderRadius: '8px',
                            border: '1.5px solid var(--border)',
                            background: isChosen ? '#eff6ff' : 'var(--surface)',
                            cursor: showQuizResults ? 'default' : 'pointer',
                            fontSize: '0.88rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            transition: 'all 0.15s ease'
                          }

                          if (showQuizResults) {
                            if (optIdx === quiz.correct) {
                              optStyle.border = '2px solid var(--green)'
                              optStyle.background = 'var(--green-bg)'
                              optStyle.color = 'var(--green)'
                              optStyle.fontWeight = 600
                            } else if (isChosen && optIdx !== quiz.correct) {
                              optStyle.border = '2px solid var(--red)'
                              optStyle.background = 'var(--red-bg)'
                              optStyle.color = 'var(--red)'
                            }
                          }

                          return (
                            <div
                              key={optIdx}
                              style={optStyle}
                              onClick={() => handleOptionSelect(quiz.id, optIdx)}
                            >
                              <span style={{
                                width: 22, height: 22, borderRadius: '50%',
                                border: '1px solid currentColor', display: 'flex',
                                alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700
                              }}>
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span>{opt}</span>
                            </div>
                          )
                        })}
                      </div>

                      {/* Explanation if submitted */}
                      {showQuizResults && (
                        <div style={{ marginTop: '0.75rem', padding: '0.6rem 0.8rem', borderRadius: '6px', background: '#f8fafc', borderLeft: '3px solid var(--teal)', fontSize: '0.82rem' }}>
                          💡 <strong>Explanation:</strong> {quiz.explanation}
                        </div>
                      )}
                    </div>
                  )
                })}

                {/* Submit Quiz Actions */}
                <div className="card" style={{ textAlign: 'center', padding: '1.25rem' }}>
                  {!showQuizResults ? (
                    <button
                      className="btn btn-primary"
                      onClick={() => setShowQuizResults(true)}
                      disabled={Object.keys(quizAnswers).length === 0}
                    >
                      🚀 Check My Answers & Score
                    </button>
                  ) : (
                    <div>
                      <h3 style={{ margin: '0 0 0.5rem', color: 'var(--navy)' }}>
                        Your Score: {calculateScore()} / {courseQuizzes.length}
                      </h3>
                      <p className="muted" style={{ margin: '0 0 1rem' }}>
                        {calculateScore() === courseQuizzes.length
                          ? '🌟 Excellent! You have strong mastery of these fundamentals.'
                          : '📖 Review the explanations above to prepare for your class evaluation.'}
                      </p>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setQuizAnswers({})
                          setShowQuizResults(false)
                        }}
                      >
                        🔄 Retake Practice Quiz
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 3: SYLLABUS ================= */}
        {activeTab === 'syllabus' && (
          <div className="card">
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--navy)', marginBottom: '0.5rem' }}>
              First Year Core Curriculum Overview
            </h2>
            <p className="muted mb-2">
              Course breakdown according to university academic standards for freshers.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem' }}>
              {COURSES.map(c => (
                <div key={c.id} style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '0.85rem', background: 'var(--surface2)' }}>
                  <div style={{ fontWeight: 600, color: 'var(--navy)', fontSize: '0.92rem' }}>{c.name}</div>
                  <div className="muted" style={{ fontSize: '0.78rem', marginTop: '0.2rem' }}>{c.school}</div>
                  <div style={{ marginTop: '0.5rem', fontSize: '0.82rem', color: 'var(--text)' }}>
                    • Continuous Assessment (CA): 30 Marks<br />
                    • Mid-Term Exam (MTE): 20 Marks<br />
                    • End-Term Exam (ETE): 50 Marks
                  </div>
                </div>
              ))}
            </div>

            <div className="alert alert-info mt-2">
              ℹ️ <strong>UMS Tip:</strong> Detailed weekly lecture-by-lecture syllabus can be checked under the "My Courses" section on the official UMS student portal.
            </div>
          </div>
        )}

        {/* ================= TAB 4: TIPS ================= */}
        {activeTab === 'tips' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="card">
              <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--navy)', marginBottom: '0.5rem' }}>
                📌 The 75% Attendance Golden Rule
              </h2>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.6 }}>
                At LPU, maintaining at least <strong>75% attendance</strong> in every course is mandatory to be eligible for Mid-Term and End-Term examinations.
              </p>
              <ul style={{ paddingLeft: '1.2rem', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.4rem' }}>
                <li>Check UMS attendance daily; report discrepancies within 48 hours to the respective faculty.</li>
                <li>Duty Leaves (DL) and Medical Leaves (ML) must be applied promptly through UMS with verified doctor slips.</li>
                <li>Falling below 65% puts a student into detention in that specific subject.</li>
              </ul>
            </div>

            <div className="card">
              <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--navy)', marginBottom: '0.5rem' }}>
                💡 Library & Study Room Protocol
              </h2>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.6 }}>
                The Central Library (Block 36) provides silent zones, digital book scanners, and air-conditioned reading halls open until late evening during exam weeks.
              </p>
            </div>
          </div>
        )}

        {/* Footer Navigation */}
        <hr className="divider" />
        <div className="gap-sm" style={{ justifyContent: 'center' }}>
          <Link to="/map" className="btn btn-secondary btn-sm">🗺️ Open Campus Map</Link>
          <Link to="/ask" className="btn btn-primary btn-sm">✏️ Ask a Study Question Anonymously</Link>
          <Link to="/home" className="btn btn-secondary btn-sm">← Back to Guidance</Link>
        </div>
      </main>
    </div>
  )
}
