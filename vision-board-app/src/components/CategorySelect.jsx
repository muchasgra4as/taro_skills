import { useState, useEffect } from 'react'
import { CATEGORIES } from '../data/questions'

const styles = {
  container: {
    minHeight: '100vh',
    padding: '3rem 2rem',
    maxWidth: '900px',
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
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
    gap: '1rem',
    marginBottom: '3rem',
  },
  card: {
    padding: '1.5rem',
    borderRadius: 'var(--radius)',
    border: '1px solid var(--border)',
    background: 'var(--bg-card)',
    cursor: 'pointer',
    transition: 'var(--transition)',
    position: 'relative',
    overflow: 'hidden',
  },
  cardSelected: {
    border: '1px solid var(--accent)',
    boxShadow: '0 0 20px var(--accent-glow)',
  },
  cardIcon: {
    fontSize: '2rem',
    marginBottom: '0.75rem',
    display: 'block',
  },
  cardName: {
    fontSize: '1.05rem',
    fontWeight: 500,
    marginBottom: '0.4rem',
  },
  cardDesc: {
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
    lineHeight: 1.5,
  },
  checkmark: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    background: 'var(--accent)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.75rem',
    color: '#fff',
    fontWeight: 700,
  },
  footer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    alignItems: 'center',
  },
  count: {
    color: 'var(--text-muted)',
    fontSize: '0.9rem',
  },
  nextButton: {
    padding: '0.85rem 2.5rem',
    fontSize: '1rem',
    fontWeight: 500,
    color: '#fff',
    background: 'linear-gradient(135deg, var(--accent) 0%, #9d65fd 100%)',
    borderRadius: '60px',
    transition: 'var(--transition)',
    boxShadow: '0 4px 24px var(--accent-glow)',
    opacity: 1,
  },
  nextButtonDisabled: {
    opacity: 0.4,
    cursor: 'not-allowed',
    boxShadow: 'none',
  },
}

export default function CategorySelect({ selected: initialSelected, onComplete }) {
  const [selected, setSelected] = useState(initialSelected || [])
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true))
  }, [])

  const toggle = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const canProceed = selected.length >= 1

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
        <h2 style={styles.title}>探求するテーマを選ぶ</h2>
        <p style={styles.subtitle}>深掘りしたいライフカテゴリを選んでください（複数可）</p>
      </div>

      <div style={styles.grid}>
        {CATEGORIES.map((cat, i) => {
          const isSelected = selected.includes(cat.id)
          return (
            <div
              key={cat.id}
              style={{
                ...styles.card,
                ...(isSelected ? styles.cardSelected : {}),
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(16px)',
                transition: `all 0.4s ease-out ${i * 0.05}s`,
              }}
              onClick={() => toggle(cat.id)}
              onMouseEnter={e => {
                if (!isSelected) {
                  e.currentTarget.style.borderColor = 'var(--border-light)'
                  e.currentTarget.style.background = 'var(--bg-card-hover)'
                }
              }}
              onMouseLeave={e => {
                if (!isSelected) {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.background = 'var(--bg-card)'
                }
              }}
            >
              {isSelected && <div style={styles.checkmark}>✓</div>}
              <span style={styles.cardIcon}>{cat.icon}</span>
              <div style={styles.cardName}>{cat.name}</div>
              <div style={styles.cardDesc}>{cat.description}</div>
            </div>
          )
        })}
      </div>

      <div style={styles.footer}>
        <span style={styles.count}>{selected.length} カテゴリ選択中</span>
        <button
          style={{
            ...styles.nextButton,
            ...(!canProceed ? styles.nextButtonDisabled : {}),
          }}
          onClick={() => canProceed && onComplete(selected)}
          disabled={!canProceed}
        >
          深掘りを始める →
        </button>
      </div>
    </div>
  )
}
