import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import './Home.css'

const FEATURED_POSTS = [
  {
    slug: 'aprobaciones-produccion',
    badge: 'POWER AUTOMATE',
    date: 'Abr 2025',
    title: 'Aprobaciones que no fallan en producción',
    excerpt: 'Por qué encadenar 20 flows es una trampa, y cómo resolverlo con un plugin en C#.',
  },
  {
    slug: 'calculo-precios-d365',
    badge: 'DYNAMICS 365',
    date: 'Mar 2025',
    title: 'Cálculo de precios sin JavaScript en el formulario',
    excerpt: 'La solución cutre existe. La solución pro usa Business Rules + Plugin pipeline.',
  },
  {
    slug: 'integracion-legacy',
    badge: 'AZURE',
    date: 'Feb 2025',
    title: 'Integrar D365 con sistemas legacy sin morir en el intento',
    excerpt: 'Service Bus, retry policies y por qué el Dataverse connector de Logic Apps te va a decepcionar.',
  },
]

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
        {FEATURED_POSTS.map((post) => (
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