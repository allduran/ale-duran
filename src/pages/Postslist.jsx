import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import posts from '../data/posts.json'
import './PostsList.css'

export default function PostsList() {
  return (
    <>
      <Navbar />
      <div className="list-header">
        <div className="list-tag">Todos los posts</div>
        <div className="amber-bar" />
      </div>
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