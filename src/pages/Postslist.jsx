import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import './PostsList.css'

const ALL_POSTS = [
  {
    slug: 'aprobaciones-produccion',
    badge: 'POWER AUTOMATE',
    date: 'Abr 2025',
    title: 'Aprobaciones que no fallan en producción',
    excerpt: 'Por qué encadenar 20 flows es una trampa.',
  },
  {
    slug: 'calculo-precios-d365',
    badge: 'DYNAMICS 365',
    date: 'Mar 2025',
    title: 'Cálculo de precios sin JavaScript en el formulario',
    excerpt: 'Business Rules + Plugin pipeline.',
  },
  {
    slug: 'integracion-legacy',
    badge: 'AZURE',
    date: 'Feb 2025',
    title: 'Integrar D365 con sistemas legacy',
    excerpt: 'Service Bus, retry policies y Dataverse connector.',
  },
  {
    slug: 'copilot-studio-vs-azure-ai',
    badge: 'AI · COPILOT',
    date: 'Ene 2025',
    title: 'Copilot Studio vs Azure AI: cuándo usar cada uno',
    excerpt: 'No todo necesita Azure OpenAI. A veces sí.',
  },
]

export default function PostsList() {
  return (
    <>
      <Navbar />
      <div className="list-header">
        <div className="list-tag">Todos los posts</div>
        <div className="amber-bar" />
      </div>
      <div className="posts-grid">
        {ALL_POSTS.map((post) => (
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