import { useAuth } from '../../auth/AuthContext'
import Logo from '../atoms/Logo'

export default function Navbar() {
  const { user, logout } = useAuth()

  async function handleLogout() {
    await logout()
  }

  return (
    <nav className="navbar">
      <div className="navbar__brand">
        <Logo />
        <span className="navbar__title">Mood Tracker</span>
      </div>
      <div className="navbar__actions">
        <span className="navbar__user-email">{user?.email}</span>
        <button className="navbar__logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  )
}
