import { useState, useEffect, useRef } from 'react'
import { QUESTIONS, PHASE_LABELS, PHASE_DESCRIPTIONS } from '../data/questions'

const styles = {
  container: {
    minHeight: '100vh',
    padding: '2rem',
    maxWidth: '720px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
  },
  topBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
  },
  backBtn: {
    color: 'var(--text-muted)',
    background: 'none',
    fontSize: '0.9rem',
    padding: '0.5rem 1rem',
    borderRadius: '8px',
    border: '1px solid var(--border)',
    transition: 'var(--transition)',
  },
  progressText: {
    color: 'var(--text-muted)',
    fontSize: '0.85rem',
  },
  categoryHeader: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  categoryIcon: {
    fontSize: '3rem',
    display: 'block',
    marginBottom: '0.75rem',
  },
  categoryName: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.8rem',
    fontWeight: 600,
    marginBottom: '0.5rem',
  },
  phaseBar: {
    display: 'flex',
    justifyContent: 'center',
    gap: '0.5rem',
    marginBottom: '2.5rem',
    flexWrap: 'wrap',
  },
  phasePill: {
    padding: '0.4rem 1rem',
    borderRadius: '20px',
    fontSize: '0.8rem',
    border: '1px solid var(--border)',
    color: 'var(--text-muted)',
    background: 'transparent',
    transition: 'var(--transition)',
  },
  phasePillActive: {
    border: '1px solid var(--accent)',
    color: 'var(--accent-light)',
    background: 'rgba(124, 92, 252, 0.1)',
  },
  phasePillDone: {
    border: '1px solid var(--success)',
    color: 'var(--success)',
    background: 'rgba(56, 239, 125, 0.08)',
  },
  questionCard: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  phaseLabel: {
    fontSize: '0.8rem',
    color: 'var(--accent-light)',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    marginBottom: '0.5rem',
  },
  phaseDesc: {
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
    marginBottom: '1.5rem',
  },
  question: {
    fontSize: '1.3rem',
    fontWeight: 500,
    lineHeight: 1.6,
    marginBottom: '1.5rem',
  },
  textarea: {
    width: '100%',
    minHeight: '160px',
    padding: '1.25rem',
    fontSize: '1rem',
    lineHeight: 1.7,
    color: 'var(--text-primary)',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    resize: 'vertical',
    transition: 'var(--transition)',
    marginBottom: '1rem',
  },
  followUp: {
    padding: '1rem 1.25rem',
    background: 'rgba(124, 92, 252, 0.06)',
    border: '1px solid rgba(124, 92, 252, 0.15)',
    borderRadius: 'var(--radius)',
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    marginBottom: '1.5rem',
    lineHeight: 1.6,
  },
  followUpLabel: {
    color: 'var(--accent-light)',
    fontSize: '0.8rem',
    fontWeight: 500,
    marginBottom: '0.3rem',
    display: 'block',
  },
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: '2rem',
  },
  prevBtn: {
    padding: '0.75rem 1.5rem',
    fontSize: '0.95rem',
    color: 'var(--text-secondary)',
    background: 'transparent',
    border: '1px solid var(--border)',
    borderRadius: '60px',
    transition: 'var(--transition)',
  },
  nextBtn: {
    padding: '0.75rem 2rem',
    fontSize: '0.95rem',
    fontWeight: 500,
    color: '#fff',
    background: 'linear-gradient(135deg, var(--accent) 0%, #9d65fd 100%)',
    borderRadius: '60px',
    transition: 'var(--transition)',
    boxShadow: '0 4px 16px var(--accent-glow)',
  },
  skipBtn: {
    padding: '0.75rem 1.5rem',
    fontSize: '0.9rem',
    color: 'var(--text-muted)',
    background: 'transparent',
    border: 'none',
    transition: 'var(--transition)',
  },
  progressBar: {
    height: '3px',
    background: 'var(--border)',
    borderRadius: '2px',
    marginBottom: '2rem',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, var(--accent), var(--success))',
    borderRadius: '2px',
    transition: 'width 0.5s ease-out',
  },
}

export default function DeepDive({ category, answers, onAnswer, onComplete, onBack, progress }) {
  const [currentQ, setCurrentQ] = useState(0)
  const [visible, setVisible] = useState(true)
  const textareaRef = useRef(null)

  const questions = QUESTIONS[category.id] || []
  const question = questions[currentQ]
  const currentAnswer = answers[question?.id] || ''

  const phases = [...new Set(questions.map(q => q.phase))]
  const currentPhase = question?.phase
  const answeredPhases = new Set(
    questions.filter(q => answers[q.id]?.trim()).map(q => q.phase)
  )

  useEffect(() => {
    setVisible(false)
    const t = setTimeout(() => setVisible(true), 50)
    return () => clearTimeout(t)
  }, [currentQ])

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus()
    }
  }, [currentQ, visible])

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(prev => prev + 1)
    } else {
      onComplete()
    }
  }

  const handlePrev = () => {
    if (currentQ > 0) {
      setCurrentQ(prev => prev - 1)
    }
  }

  const progressPercent = ((currentQ + 1) / questions.length) * 100

  if (!question) return null

  return (
    <div style={styles.container}>
      <div style={styles.topBar}>
        <button
          style={styles.backBtn}
          onClick={onBack}
          onMouseEnter={e => { e.target.style.borderColor = 'var(--accent)' }}
          onMouseLeave={e => { e.target.style.borderColor = 'var(--border)' }}
        >
          ← カテゴリ選択
        </button>
        <span style={styles.progressText}>
          {progress.current} / {progress.total} カテゴリ
        </span>
      </div>

      <div style={styles.categoryHeader}>
        <span style={styles.categoryIcon}>{category.icon}</span>
        <h2 style={styles.categoryName}>{category.name}</h2>
      </div>

      <div style={styles.progressBar}>
        <div style={{ ...styles.progressFill, width: `${progressPercent}%` }} />
      </div>

      <div style={styles.phaseBar}>
        {phases.map(phase => {
          const isActive = phase === currentPhase
          const isDone = answeredPhases.has(phase) && !isActive
          return (
            <span
              key={phase}
              style={{
                ...styles.phasePill,
                ...(isActive ? styles.phasePillActive : {}),
                ...(isDone ? styles.phasePillDone : {}),
              }}
            >
              {PHASE_LABELS[phase]}
            </span>
          )
        })}
      </div>

      <div
        style={{
          ...styles.questionCard,
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(12px)',
          transition: 'all 0.35s ease-out',
        }}
      >
        <div style={styles.phaseLabel}>{PHASE_LABELS[currentPhase]}</div>
        <div style={styles.phaseDesc}>{PHASE_DESCRIPTIONS[currentPhase]}</div>
        <h3 style={styles.question}>{question.question}</h3>

        <textarea
          ref={textareaRef}
          style={styles.textarea}
          value={currentAnswer}
          onChange={e => onAnswer(question.id, e.target.value)}
          placeholder={question.placeholder}
          onFocus={e => { e.target.style.borderColor = 'var(--accent)' }}
          onBlur={e => { e.target.style.borderColor = 'var(--border)' }}
        />

        {question.followUp && currentAnswer.trim().length > 20 && (
          <div style={styles.followUp}>
            <span style={styles.followUpLabel}>💡 さらに考えてみましょう</span>
            {question.followUp}
          </div>
        )}
      </div>

      <div style={styles.nav}>
        {currentQ > 0 ? (
          <button
            style={styles.prevBtn}
            onClick={handlePrev}
            onMouseEnter={e => { e.target.style.borderColor = 'var(--border-light)' }}
            onMouseLeave={e => { e.target.style.borderColor = 'var(--border)' }}
          >
            ← 前へ
          </button>
        ) : (
          <div />
        )}
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          {!currentAnswer.trim() && (
            <button
              style={styles.skipBtn}
              onClick={handleNext}
              onMouseEnter={e => { e.target.style.color = 'var(--text-secondary)' }}
              onMouseLeave={e => { e.target.style.color = 'var(--text-muted)' }}
            >
              スキップ
            </button>
          )}
          <button
            style={styles.nextBtn}
            onClick={handleNext}
          >
            {currentQ < questions.length - 1 ? '次へ →' : '完了 ✓'}
          </button>
        </div>
      </div>
    </div>
  )
}
