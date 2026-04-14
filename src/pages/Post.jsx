import { useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import './Post.css'

// Aquí irán tus posts reales. De momento un post de ejemplo.
const POSTS = {
  'aprobaciones-produccion': {
    badge: 'POWER AUTOMATE',
    readTime: '8 min lectura',
    date: '10 Abr 2025',
    title: 'Aprobaciones que no fallan en producción',
    problema: `El cliente necesita un flujo de aprobaciones multinivel: manager, director,
      y en ciertos casos el CFO. Con umbrales de importe, escalado automático si no responden
      en 48h, y trazabilidad completa en Dynamics 365.`,
    cutre: `Se suele resolver con 20 Power Automates encadenados mediante HTTP requests.
      Funciona en demo. En producción falla por timeouts, no hay retry consistente,
      y cuando algo explota nadie sabe en qué paso.`,
    pro: `Un plugin síncrono en C# que gestiona la máquina de estados en Dataverse,
      con una tabla ApprovalStep como entidad central. Power Automate solo hace UI y notificaciones,
      nunca lógica de negocio.`,
    code: `// ApprovalPlugin.cs — registrado en Pre-Operation
var step = context.GetApprovalStep(target);
var engine = new ApprovalEngine(service, step);
engine.Evaluate(); // determina siguiente nivel`,
  },
}

export default function Post() {
  const { slug } = useParams()
  const post = POSTS[slug]

  if (!post) {
    return (
      <>
        <Navbar />
        <div className="post-not-found">Post no encontrado.</div>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <div className="post-header">
        <div className="post-header-tag">{post.badge} · {post.readTime}</div>
        <h1>{post.title}</h1>
        <div className="post-header-meta">Ale Durán · {post.date}</div>
      </div>
      <div className="post-body">
        <section className="post-section">
          <div className="section-label">
            <span className="pill pill--problema">PROBLEMA</span>
          </div>
          <p>{post.problema}</p>
        </section>

        <section className="post-section">
          <div className="section-label">
            <span className="pill pill--cutre">SOLUCIÓN CUTRE</span>
          </div>
          <p>{post.cutre}</p>
        </section>

        <section className="post-section">
          <div className="section-label">
            <span className="pill pill--pro">SOLUCIÓN PRO</span>
          </div>
          <p>{post.pro}</p>
          {post.code && (
            <pre className="code-block"><code>{post.code}</code></pre>
          )}
        </section>
      </div>
    </>
  )
}