import { Link, Outlet } from 'react-router-dom'
import './App.css'

export default function App() {
  return (
    <div className="App">
      <nav>
        <Link to="/profile">Profile</Link>
        <Link to="/login">Login</Link>
      </nav>
      <Outlet />
    </div>
  )
}
