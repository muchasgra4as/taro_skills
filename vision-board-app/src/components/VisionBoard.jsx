import { useState, useEffect, useRef } from 'react'

const styles = {
  container: {
    minHeight: '100vh',
    padding: '2rem',
    position: 'relative',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2.5rem',
    position: 'relative',
  },
  title: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
    fontWeight: 700,
    marginBottom: '0.5rem',
    background: 'linear-gradient(135deg, #f0f0f5 0%, #a0a0b8 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: {
    color: 'var(--text-muted)',
    fontSize: '0.95rem',
    fontWeight: 300,
  },
  toolbar: {
    display: 'flex',
    justifyContent: 'center',
    gap: '0.75rem',
    marginBottom: '2rem',
    flexWrap: 'wrap',
  },
  toolBtn: {
    padding: '0.5rem 1.25rem',
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: '60px',
    transition: 'var(--transition)',
  },
  board: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '1.5rem',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
  },
  card: {
    borderRadius: 'var(--radius-lg)',
    overflow: 'hidden',
    position: 'relative',
    minHeight: '280px',
    display: 'flex',
    flexDirection: 'column',
    transition: 'var(--transition)',
    cursor: 'default',
  },
  cardGradient: {
    position: 'absolute',
    inset: 0,
    opacity: 0.9,
    zIndex: 0,
  },
  cardPattern: {
    position: 'absolute',
    inset: 0,
    opacity: 0.05,
    backgroundImage: `radial-gradient(circle at 20% 50%, white 1px, transparent 1px),
                       radial-gradient(circle at 80% 20%, white 1px, transparent 1px),
                       radial-gradient(circle at 40% 80%, white 1.5px, transparent 1.5px)`,
    backgroundSize: '60px 60px, 80px 80px, 100px 100px',
    zIndex: 1,
  },
  cardContent: {
    position: 'relative',
    zIndex: 2,
    padding: '2rem',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  cardIcon: {
    fontSize: '2.5rem',
    marginBottom: '1rem',
    filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.3))',
  },
  cardCategory: {
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    letterSpacing: '0.15em',
    color: 'rgba(255,255,255,0.7)',
    marginBottom: '0.5rem',
    fontWeight: 500,
  },
  cardTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.4rem',
    fontWeight: 600,
    color: '#fff',
    lineHeight: 1.4,
    marginBottom: '1rem',
    textShadow: '0 2px 8px rgba(0,0,0,0.3)',
  },
  cardDesc: {
    fontSize: '0.88rem',
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 1.7,
    flex: 1,
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitLineClamp: 5,
    WebkitBoxOrient: 'vertical',
  },
  cardFooter: {
    marginTop: '1.25rem',
    display: 'flex',
    justifyContent: 'flex-end',
  },
  editBtn: {
    padding: '0.4rem 1rem',
    fontSize: '0.8rem',
    color: 'rgba(255,255,255,0.8)',
    background: 'rgba(255,255,255,0.15)',
    border: '1px solid rgba(255,255,255,0.2)',
    borderRadius: '20px',
    backdropFilter: 'blur(4px)',
    transition: 'var(--transition)',
  },
  emptyCard: {
    borderRadius: 'var(--radius-lg)',
    border: '2px dashed var(--border)',
    minHeight: '280px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
    padding: '2rem',
    cursor: 'pointer',
    transition: 'var(--transition)',
  },
  emptyIcon: {
    fontSize: '2rem',
    opacity: 0.4,
  },
  emptyText: {
    color: 'var(--text-muted)',
    fontSize: '0.9rem',
  },
  modal: {
    position: 'fixed',
    inset: 0,
    zIndex: 100,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
  },
  modalBackdrop: {
    position: 'absolute',
    inset: 0,
    background: 'rgba(0,0,0,0.7)',
    backdropFilter: 'blur(4px)',
  },
  modalContent: {
    position: 'relative',
    background: 'var(--bg-secondary)',
    borderRadius: 'var(--radius-lg)',
    border: '1px solid var(--border)',
    padding: '2rem',
    maxWidth: '600px',
    width: '100%',
    maxHeight: '80vh',
    overflow: 'auto',
    boxShadow: 'var(--shadow-lg)',
  },
  modalClose: {
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1rem',
    transition: 'var(--transition)',
  },
  modalTitle: {
    fontSize: '1.5rem',
    fontWeight: 600,
    marginBottom: '0.5rem',
  },
  modalCategory: {
    color: 'var(--text-muted)',
    fontSize: '0.9rem',
    marginBottom: '1.5rem',
  },
  modalDesc: {
    fontSize: '1rem',
    lineHeight: 1.8,
    color: 'var(--text-secondary)',
    whiteSpace: 'pre-wrap',
  },
  dateStamp: {
    textAlign: 'center',
    color: 'var(--text-muted)',
    fontSize: '0.85rem',
    marginTop: '3rem',
    paddingTop: '2rem',
    borderTop: '1px solid var(--border)',
  },
}

export default function VisionBoard({ categories, visions, answers, onEdit, onReset, onAddMore }) {
  const [visible, setVisible] = useState(false)
  const [expandedCard, setExpandedCard] = useState(null)

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true))
  }, [])

  const visibleCategories = categories.filter(cat => visions[cat.id]?.title?.trim())
  const today = new Date().toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div style={styles.container}>
      <div
        style={{
          ...styles.header,
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(16px)',
          transition: 'all 0.6s ease-out',
        }}
      >
        <h1 style={styles.title}>My Vision Board</h1>
        <p style={styles.subtitle}>あなたの夢と願望の地図</p>
      </div>

      <div style={styles.toolbar}>
        <button
          style={styles.toolBtn}
          onClick={onAddMore}
          onMouseEnter={e => {
            e.target.style.borderColor = 'var(--accent)'
            e.target.style.color = 'var(--text-primary)'
          }}
          onMouseLeave={e => {
            e.target.style.borderColor = 'var(--border)'
            e.target.style.color = 'var(--text-secondary)'
          }}
        >
          + テーマを追加
        </button>
        <button
          style={styles.toolBtn}
          onClick={onReset}
          onMouseEnter={e => {
            e.target.style.borderColor = 'var(--accent)'
            e.target.style.color = 'var(--text-primary)'
          }}
          onMouseLeave={e => {
            e.target.style.borderColor = 'var(--border)'
            e.target.style.color = 'var(--text-secondary)'
          }}
        >
          🔄 はじめからやり直す
        </button>
      </div>

      <div style={styles.board}>
        {visibleCategories.map((cat, i) => {
          const vision = visions[cat.id]
          return (
            <div
              key={cat.id}
              style={{
                ...styles.card,
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.97)',
                transition: `all 0.6s ease-out ${0.1 + i * 0.08}s`,
              }}
              onClick={() => setExpandedCard(cat.id)}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px) scale(1.01)'
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.4)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{ ...styles.cardGradient, background: cat.gradient }} />
              <div style={styles.cardPattern} />
              <div style={styles.cardContent}>
                <span style={styles.cardIcon}>{cat.icon}</span>
                <span style={styles.cardCategory}>{cat.name}</span>
                <h3 style={styles.cardTitle}>{vision.title}</h3>
                {vision.description && (
                  <p style={styles.cardDesc}>{vision.description}</p>
                )}
                <div style={styles.cardFooter}>
                  <button
                    style={styles.editBtn}
                    onClick={e => {
                      e.stopPropagation()
                      onEdit(cat.id)
                    }}
                    onMouseEnter={e => {
                      e.target.style.background = 'rgba(255,255,255,0.25)'
                    }}
                    onMouseLeave={e => {
                      e.target.style.background = 'rgba(255,255,255,0.15)'
                    }}
                  >
                    編集する
                  </button>
                </div>
              </div>
            </div>
          )
        })}

        <div
          style={{
            ...styles.emptyCard,
            opacity: visible ? 1 : 0,
            transition: `all 0.6s ease-out ${0.1 + visibleCategories.length * 0.08}s`,
          }}
          onClick={onAddMore}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'var(--accent)'
            e.currentTarget.style.background = 'rgba(124, 92, 252, 0.05)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'var(--border)'
            e.currentTarget.style.background = 'transparent'
          }}
        >
          <span style={styles.emptyIcon}>+</span>
          <span style={styles.emptyText}>新しいビジョンを追加</span>
        </div>
      </div>

      <p style={styles.dateStamp}>作成日: {today}</p>

      {/* Detail Modal */}
      {expandedCard && (() => {
        const cat = categories.find(c => c.id === expandedCard)
        const vision = visions[expandedCard]
        if (!cat || !vision) return null
        return (
          <div style={styles.modal}>
            <div
              style={styles.modalBackdrop}
              onClick={() => setExpandedCard(null)}
            />
            <div style={styles.modalContent}>
              <button
                style={styles.modalClose}
                onClick={() => setExpandedCard(null)}
              >
                ×
              </button>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{cat.icon}</div>
              <h2 style={styles.modalTitle}>{vision.title}</h2>
              <p style={styles.modalCategory}>{cat.name}</p>
              <div style={styles.modalDesc}>{vision.description}</div>
            </div>
          </div>
        )
      })()}
    </div>
  )
}
