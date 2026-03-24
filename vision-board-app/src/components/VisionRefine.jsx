import { useState, useEffect } from 'react'
import { QUESTIONS } from '../data/questions'

const styles = {
  container: {
    minHeight: '100vh',
    padding: '3rem 2rem',
    maxWidth: '800px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    marginBottom: '3rem',
  },
  title: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '2rem',
    fontWeight: 600,
    marginBottom: '0.75rem',
  },
  subtitle: {
    color: 'var(--text-secondary)',
    fontSize: '1rem',
    fontWeight: 300,
  },
  categorySection: {
    marginBottom: '2.5rem',
    padding: '2rem',
    background: 'var(--bg-card)',
    borderRadius: 'var(--radius-lg)',
    border: '1px solid var(--border)',
  },
  categoryHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginBottom: '1.5rem',
  },
  categoryIcon: {
    fontSize: '1.8rem',
  },
  categoryName: {
    fontSize: '1.3rem',
    fontWeight: 500,
  },
  answersGrid: {
    display: 'grid',
    gap: '1rem',
    marginBottom: '1.5rem',
  },
  answerItem: {
    padding: '1rem',
    background: 'rgba(255,255,255,0.03)',
    borderRadius: 'var(--radius)',
    border: '1px solid rgba(255,255,255,0.05)',
  },
  answerLabel: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    marginBottom: '0.3rem',
  },
  answerText: {
    fontSize: '0.95rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
  },
  visionSection: {
    borderTop: '1px solid var(--border)',
    paddingTop: '1.5rem',
  },
  visionLabel: {
    fontSize: '0.9rem',
    color: 'var(--accent-light)',
    fontWeight: 500,
    marginBottom: '0.75rem',
    display: 'block',
  },
  visionTitle: {
    width: '100%',
    padding: '1rem 1.25rem',
    fontSize: '1.1rem',
    fontWeight: 500,
    color: 'var(--text-primary)',
    background: 'rgba(124, 92, 252, 0.06)',
    border: '1px solid rgba(124, 92, 252, 0.2)',
    borderRadius: 'var(--radius)',
    transition: 'var(--transition)',
    marginBottom: '1rem',
  },
  visionDesc: {
    width: '100%',
    minHeight: '100px',
    padding: '1rem 1.25rem',
    fontSize: '0.95rem',
    lineHeight: 1.7,
    color: 'var(--text-primary)',
    background: 'var(--bg-secondary)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    resize: 'vertical',
    transition: 'var(--transition)',
  },
  hint: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    marginTop: '0.5rem',
    lineHeight: 1.5,
  },
  footer: {
    textAlign: 'center',
    marginTop: '2rem',
  },
  completeBtn: {
    padding: '1rem 3rem',
    fontSize: '1.1rem',
    fontWeight: 500,
    color: '#fff',
    background: 'linear-gradient(135deg, var(--accent) 0%, #9d65fd 100%)',
    borderRadius: '60px',
    transition: 'var(--transition)',
    boxShadow: '0 4px 24px var(--accent-glow)',
  },
}

export default function VisionRefine({ categories, answers, visions, onVisionUpdate, onComplete }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true))
  }, [])

  // Initialize visions from the last answer (vision phase) if not set
  useEffect(() => {
    categories.forEach(cat => {
      if (!visions[cat.id]) {
        const catQuestions = QUESTIONS[cat.id] || []
        const catAnswers = answers[cat.id] || {}
        const visionQ = catQuestions.find(q => q.phase === 'vision')
        const visionAnswer = visionQ ? catAnswers[visionQ.id] : ''

        // Collect all non-empty answers for description
        const allAnswers = catQuestions
          .filter(q => q.phase !== 'vision' && catAnswers[q.id]?.trim())
          .map(q => catAnswers[q.id].trim())
          .join('\n\n')

        onVisionUpdate(cat.id, {
          title: visionAnswer || '',
          description: allAnswers,
          keywords: [],
        })
      }
    })
  }, [categories, answers, visions, onVisionUpdate])

  const hasAnyVision = categories.some(cat => visions[cat.id]?.title?.trim())

  return (
    <div style={styles.container}>
      <div
        style={{
          ...styles.header,
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(16px)',
          transition: 'all 0.5s ease-out',
        }}
      >
        <h2 style={styles.title}>ビジョンを磨く</h2>
        <p style={styles.subtitle}>
          回答を振り返り、各カテゴリのビジョンを仕上げましょう
        </p>
      </div>

      {categories.map((cat, i) => {
        const vision = visions[cat.id] || { title: '', description: '' }
        const catAnswers = answers[cat.id] || {}
        const catQuestions = QUESTIONS[cat.id] || []
        const answeredQuestions = catQuestions.filter(q => catAnswers[q.id]?.trim())

        return (
          <div
            key={cat.id}
            style={{
              ...styles.categorySection,
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(16px)',
              transition: `all 0.5s ease-out ${0.1 + i * 0.1}s`,
            }}
          >
            <div style={styles.categoryHeader}>
              <span style={styles.categoryIcon}>{cat.icon}</span>
              <span style={styles.categoryName}>{cat.name}</span>
            </div>

            {answeredQuestions.length > 0 && (
              <div style={styles.answersGrid}>
                {answeredQuestions.map(q => (
                  <div key={q.id} style={styles.answerItem}>
                    <div style={styles.answerLabel}>{q.question}</div>
                    <div style={styles.answerText}>{catAnswers[q.id]}</div>
                  </div>
                ))}
              </div>
            )}

            <div style={styles.visionSection}>
              <span style={styles.visionLabel}>✨ ビジョンステートメント</span>
              <input
                style={styles.visionTitle}
                type="text"
                value={vision.title}
                onChange={e =>
                  onVisionUpdate(cat.id, { ...vision, title: e.target.value })
                }
                placeholder="このカテゴリのビジョンを一文で表現してください"
                onFocus={e => { e.target.style.borderColor = 'var(--accent)' }}
                onBlur={e => { e.target.style.borderColor = 'rgba(124, 92, 252, 0.2)' }}
              />
              <textarea
                style={styles.visionDesc}
                value={vision.description}
                onChange={e =>
                  onVisionUpdate(cat.id, { ...vision, description: e.target.value })
                }
                placeholder="具体的なイメージ、達成したい状態、そのために取り組みたいことなどを自由に書いてください"
                onFocus={e => { e.target.style.borderColor = 'var(--accent)' }}
                onBlur={e => { e.target.style.borderColor = 'var(--border)' }}
              />
              <p style={styles.hint}>
                💡 深掘りの回答を元に、あなたのビジョンを具体的に言語化しましょう
              </p>
            </div>
          </div>
        )
      })}

      <div style={styles.footer}>
        <button
          style={{
            ...styles.completeBtn,
            opacity: hasAnyVision ? 1 : 0.5,
          }}
          onClick={onComplete}
        >
          ビジョンボードを作成する 🎨
        </button>
      </div>
    </div>
  )
}
