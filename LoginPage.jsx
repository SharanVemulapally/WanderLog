import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useBucketList } from '../../context/BucketListContext'
import './Navbar.css'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { bucketList, visited } = useBucketList()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar">
      <Link to="/explore" className="navbar-brand">
        <span className="navbar-globe">🌍</span>
        <span className="navbar-logo-text">WanderLog</span>
      </Link>

      <div className="navbar-links">
        <Link to="/explore" className={`nav-link ${isActive('/explore') ? 'active' : ''}`}>
          Explore
        </Link>
        <Link to="/bucketlist" className={`nav-link ${isActive('/bucketlist') ? 'active' : ''}`}>
          Bucket List
          {bucketList.length > 0 && (
            <span className="nav-badge">{bucketList.length}</span>
          )}
        </Link>
        <Link to="/visited" className={`nav-link ${isActive('/visited') ? 'active' : ''}`}>
          Visited
          {visited.length > 0 && (
            <span className="nav-badge nav-badge--green">{visited.length}</span>
          )}
        </Link>
      </div>

      <div className="navbar-user">
        <div className="user-avatar">
          {user?.email?.charAt(0).toUpperCase()}
        </div>
        <div className="user-info">
          <span className="user-email">{user?.email?.split('@')[0]}</span>
          <button className="logout-btn" onClick={handleLogout}>Sign out</button>
        </div>
      </div>
    </nav>
  )
}
