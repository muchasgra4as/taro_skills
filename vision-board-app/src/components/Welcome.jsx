import { useState, useEffect } from 'react'

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
    position: 'relative',
    overflow: 'hidden',
  },
  bgOrb1: {
    position: 'absolute',
    width: '400px',
    height: '400px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(124, 92, 252, 0.15) 0%, transparent 70%)',
    top: '-100px',
    right: '-100px',
    pointerEvents: 'none',
  },
  bgOrb2: {
    position: 'absolute',
    width: '300px',
    height: '300px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(56, 239, 125, 0.1) 0%, transparent 70%)',
    bottom: '-50px',
    left: '-50px',
    pointerEvents: 'none',
  },
  content: {
    maxWidth: '640px',
    textAlign: 'center',
    position: 'relative',
    zIndex: 1,
  },
  icon: {
    fontSize: '4rem',
    marginBottom: '1.5rem',
    display: 'block',
  },
  title: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
    fontWeight: 700,
    lineHeight: 1.2,
    marginBottom: '1rem',
    background: 'linear-gradient(135deg, #f0f0f5 0%, #a0a0b8 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: {
    fontSize: '1.15rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.8,
    marginBottom: '2.5rem',
    fontWeight: 300,
  },
  highlight: {
    color: 'var(--accent-light)',
    fontWeight: 500,
    WebkitTextFillColor: 'var(--accent-light)',
  },
  buttonGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    alignItems: 'center',
  },
  startButton: {
    padding: '1rem 3rem',
    fontSize: '1.1rem',
    fontWeight: 500,
    color: '#fff',
    background: 'linear-gradient(135deg, var(--accent) 0%, #9d65fd 100%)',
    border: 'none',
    borderRadius: '60px',
    cursor: 'pointer',
    transition: 'var(--transition)',
    boxShadow: '0 4px 24px var(--accent-glow)',
    letterSpacing: '0.05em',
  },
  viewBoardButton: {
    padding: '0.75rem 2rem',
    fontSize: '0.95rem',
    fontWeight: 400,
    color: 'var(--text-secondary)',
    background: 'transparent',
    border: '1px solid var(--border)',
    borderRadius: '60px',
    cursor: 'pointer',
    transition: 'var(--transition)',
  },
  steps: {
    display: 'flex',
    gap: '2rem',
    marginTop: '3.5rem',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  step: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.5rem',
    maxWidth: '140px',
  },
  stepNumber: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.85rem',
    color: 'var(--accent-light)',
    fontWeight: 600,
  },
  stepLabel: {
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
    textAlign: 'center',
    lineHeight: 1.5,
  },
}

const STEPS = [
  { num: 1, label: 'カテゴリを選ぶ' },
  { num: 2, label: '想いを深掘り' },
  { num: 3, label: 'ビジョンを磨く' },
  { num: 4, label: 'ボードに可視化' },
]

export default function Welcome({ onStart, hasExistingData, onViewBoard }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true))
  }, [])

  return (
    <div style={styles.container}>
      <div style={styles.bgOrb1} />
      <div style={styles.bgOrb2} />
      <div
        style={{
          ...styles.content,
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s ease-out',
        }}
      >
        <span style={styles.icon}>🔮</span>
        <h1 style={styles.title}>Vision Board</h1>
        <p style={styles.subtitle}>
          あなたの<span style={styles.highlight}>夢</span>、
          <span style={styles.highlight}>願望</span>、
          <span style={styles.highlight}>必要性</span>を深掘りし、
          <br />
          解像度を上げてビジョンボードに可視化します。
        </p>
        <div style={styles.buttonGroup}>
          <button
            style={styles.startButton}
            onClick={onStart}
            onMouseEnter={e => {
              e.target.style.transform = 'translateY(-2px)'
              e.target.style.boxShadow = '0 8px 32px var(--accent-glow)'
            }}
            onMouseLeave={e => {
              e.target.style.transform = 'translateY(0)'
              e.target.style.boxShadow = '0 4px 24px var(--accent-glow)'
            }}
          >
            はじめる
          </button>
          {hasExistingData && (
            <button
              style={styles.viewBoardButton}
              onClick={onViewBoard}
              onMouseEnter={e => {
                e.target.style.borderColor = 'var(--accent)'
                e.target.style.color = 'var(--text-primary)'
              }}
              onMouseLeave={e => {
                e.target.style.borderColor = 'var(--border)'
                e.target.style.color = 'var(--text-secondary)'
              }}
            >
              ボードを見る
            </button>
          )}
        </div>
        <div style={styles.steps}>
          {STEPS.map((step, i) => (
            <div
              key={step.num}
              style={{
                ...styles.step,
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(16px)',
                transition: `all 0.6s ease-out ${0.3 + i * 0.1}s`,
              }}
            >
              <div style={styles.stepNumber}>{step.num}</div>
              <span style={styles.stepLabel}>{step.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
