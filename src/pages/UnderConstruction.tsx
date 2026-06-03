import { useEffect, useState } from 'react'

export default function UnderConstruction() {
  const [ip, setIp] = useState<string | null>(null)
  const [dots, setDots] = useState('')

  useEffect(() => {
    fetch('https://api.ipify.org?format=json')
      .then(r => r.json())
      .then(data => setIp(data.ip))
      .catch(() => setIp('unavailable'))
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      setDots(d => (d.length >= 3 ? '' : d + '.'))
    }, 500)
    return () => clearInterval(id)
  }, [])

  return (
    <div style={styles.root}>
      <div style={styles.noise} />

      <div style={styles.card}>
        <div style={styles.badge}>ADMIN PORTAL</div>

        <div style={styles.iconWrap}>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <rect x="6" y="14" width="36" height="26" rx="3" stroke="currentColor" strokeWidth="2" />
            <path d="M16 14V10a8 8 0 0116 0v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="24" cy="27" r="4" stroke="currentColor" strokeWidth="2" />
            <line x1="24" y1="31" x2="24" y2="35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        <h1 style={styles.title}>Under Construction</h1>
        <p style={styles.sub}>
          The <strong>dasamonie-admin</strong> dashboard is being built.
          <br />
          Check back soon.
        </p>

        <div style={styles.divider} />

        <div style={styles.ipRow}>
          <span style={styles.ipLabel}>Your IP address</span>
          <span style={styles.ipValue}>
            {ip ?? `Detecting${dots}`}
          </span>
        </div>
      </div>

      <p style={styles.footer}>© {new Date().getFullYear()} Dasamonie</p>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  root: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#0a0a0f',
    fontFamily: "'DM Mono', 'Courier New', monospace",
    color: '#e8e6e0',
    padding: '2rem',
    position: 'relative',
    overflow: 'hidden',
  },
  noise: {
    position: 'absolute',
    inset: 0,
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
    backgroundSize: '200px 200px',
    pointerEvents: 'none',
    zIndex: 0,
  },
  card: {
    position: 'relative',
    zIndex: 1,
    background: '#13131a',
    border: '1px solid #2a2a38',
    borderRadius: '16px',
    padding: '3rem 3.5rem',
    maxWidth: '440px',
    width: '100%',
    textAlign: 'center',
    boxShadow: '0 0 0 1px #1e1e2e, 0 32px 64px rgba(0,0,0,0.5)',
  },
  badge: {
    display: 'inline-block',
    fontSize: '10px',
    letterSpacing: '0.2em',
    color: '#6b68ff',
    border: '1px solid #6b68ff44',
    borderRadius: '4px',
    padding: '4px 10px',
    marginBottom: '1.75rem',
    background: '#6b68ff11',
  },
  iconWrap: {
    color: '#6b68ff',
    marginBottom: '1.5rem',
    display: 'flex',
    justifyContent: 'center',
  },
  title: {
    fontSize: '1.75rem',
    fontWeight: 700,
    letterSpacing: '-0.02em',
    margin: '0 0 0.75rem',
    color: '#f0eee8',
    fontFamily: "'DM Sans', sans-serif",
  },
  sub: {
    fontSize: '0.875rem',
    color: '#7a7890',
    lineHeight: 1.7,
    margin: '0 0 2rem',
  },
  divider: {
    height: '1px',
    background: 'linear-gradient(90deg, transparent, #2a2a38, transparent)',
    margin: '0 0 1.5rem',
  },
  ipRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: '#0d0d14',
    border: '1px solid #1e1e2c',
    borderRadius: '8px',
    padding: '0.75rem 1rem',
  },
  ipLabel: {
    fontSize: '11px',
    letterSpacing: '0.1em',
    color: '#4a4860',
    textTransform: 'uppercase' as const,
  },
  ipValue: {
    fontSize: '0.875rem',
    color: '#6b68ff',
    fontFamily: "'DM Mono', monospace",
    letterSpacing: '0.05em',
  },
  footer: {
    position: 'relative',
    zIndex: 1,
    marginTop: '2rem',
    fontSize: '12px',
    color: '#2e2e3e',
    letterSpacing: '0.05em',
  },
}