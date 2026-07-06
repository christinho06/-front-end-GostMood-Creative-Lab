import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { login, loading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirect = new URLSearchParams(location.search).get('redirect') || '/'
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const userData = await login(form.email, form.password)
      if (redirect !== '/') {
        navigate(redirect)
      } else if (userData.role === 'admin') {
        navigate('/admin')
      } else if (userData.role === 'seller') {
        navigate('/vendeur')
      } else {
        navigate('/')
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur de connexion')
    }
  }

  return (
    <div className="page" style={styles.page}>
      <div style={styles.box}>
        <div style={styles.header}>
          <span style={styles.icon}>♪</span>
          <h1 style={styles.title}>Connexion</h1>
          <p style={styles.sub}>Bienvenue sur GostMood Creative Lab</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              placeholder="votre@email.com"
              required
            />
          </div>
          <div className="form-group">
            <label>Mot de passe</label>
            <input
              type="password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} disabled={loading}>
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>

        <div style={styles.demo}>
          <p style={{ color: '#7d5560', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Comptes de demo :</p>
          <div style={styles.demoGrid}>
            <div style={styles.demoItem}>
              <strong>Admin</strong>
              <span>admin@soundmarket.com</span>
              <span>admin1234</span>
            </div>
            <div style={styles.demoItem}>
              <strong>Vendeur</strong>
              <span>beatmaker@soundmarket.com</span>
              <span>seller1234</span>
            </div>
            <div style={styles.demoItem}>
              <strong>Acheteur</strong>
              <span>jean@example.com</span>
              <span>buyer1234</span>
            </div>
          </div>
        </div>

        <p style={styles.link}>
          Pas encore de compte ?{' '}
          <Link to="/inscription" style={{ color: '#ddba3c' }}>S'inscrire</Link>
        </p>
      </div>
    </div>
  )
}

const styles = {
  page: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem 1rem',
    minHeight: 'calc(100vh - 70px)',
  },
  box: {
    background: '#251414',
    border: '1px solid #3d2020',
    borderRadius: '20px',
    padding: '2.5rem',
    width: '100%',
    maxWidth: '420px',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  icon: {
    fontSize: '2rem',
    color: '#ddba3c',
    display: 'block',
    marginBottom: '0.75rem',
  },
  title: {
    fontSize: '1.6rem',
    fontWeight: 700,
    marginBottom: '0.25rem',
  },
  sub: {
    color: '#c9a4ac',
    fontSize: '0.9rem',
  },
  demo: {
    margin: '1.5rem 0',
    padding: '1rem',
    background: 'rgba(124,58,237,0.05)',
    border: '1px solid rgba(124,58,237,0.15)',
    borderRadius: '10px',
  },
  demoGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  demoItem: {
    display: 'flex',
    gap: '0.5rem',
    alignItems: 'center',
    fontSize: '0.75rem',
    color: '#c9a4ac',
    flexWrap: 'wrap',
    '& strong': { color: '#ddba3c', minWidth: '60px' },
  },
  link: {
    textAlign: 'center',
    color: '#c9a4ac',
    fontSize: '0.875rem',
    marginTop: '1rem',
  },
}
