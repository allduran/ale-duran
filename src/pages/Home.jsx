import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import posts from '../data/posts.json'
import './Home.css'

export default function Home() {
  return (
    <>
      <Navbar />
      <section className="hero">
        <div className="hero-tag">Power Platform · Dynamics 365 · Azure</div>
        <div className="amber-bar" />
        <h1>Las soluciones que <em>realmente</em> escalan</h1>
        <p>
          Cada post parte de un problema real: lo que suele hacerse mal,
          y lo que debería hacerse bien. Código, arquitectura, y por qué importa.
        </p>
      </section>
      <div className="posts-grid">
        {posts.map((post) => (
          <Link to={`/blog/${post.slug}`} key={post.slug} className="post-card">
            <div>
              <div className="post-meta">
                <span className="badge">{post.badge}</span>
                <span className="post-date">{post.date}</span>
              </div>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
            </div>
            <span className="arrow">→</span>
          </Link>
        ))}
      </div>
    </>
  )
}