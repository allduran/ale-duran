import { Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Ale<span>Durán</span>
      </Link>
      <div className="nav-links">
        <Link to="/blog">Blog</Link>
        <Link to="/sobre-mi">Sobre mí</Link>
      </div>
    </nav>
  )
}