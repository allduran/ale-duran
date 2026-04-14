import Navbar from '../components/Navbar'
import './AboutMe.css'

const CERTS = [
  { code: 'PL-200', label: 'Power Platform Functional Consultant' },
  { code: 'PL-400', label: 'Power Platform Developer' },
  { code: 'MB-280', label: 'Dynamics 365 Customer Experience Analyst' },
  { code: 'MB-230', label: 'Dynamics 365 Customer Service Functional Consultant' },
  { code: 'AI-102', label: 'Azure AI Engineer Associate' },
]

export default function AboutMe() {
  return (
    <>
      <Navbar />
      <div className="sobre-header">
        <div className="sobre-tag">Sobre mí</div>
        <div className="amber-bar" />
        <h1>Ale Durán</h1>
        <p className="sobre-subtitle">Developer & Architect · Power Platform · Dynamics 365 · Azure</p>
      </div>
      <div className="sobre-body">
        <section className="sobre-section">
          <p>
            Trabajo a diario con Power Platform y Dynamics 365: desde plugins en C# y arquitecturas en Azure
            hasta configuración funcional de Customer Service y Marketing.
            Este blog nació de ver las mismas soluciones frágiles repetirse una y otra vez,
            y querer documentar cómo hacerlas bien.
          </p>
        </section>

        <section className="sobre-section">
          <div className="sobre-section-title">Certificaciones</div>
          <div className="cert-list">
            {CERTS.map((c) => (
              <div key={c.code} className="cert-item">
                <span className="cert-code">{c.code}</span>
                <span className="cert-label">{c.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="sobre-section">
          <div className="sobre-section-title">Contacto</div>
          <p>
            Puedes encontrarme en{' '}
            <a
              href="https://www.linkedin.com/in/allduran"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            .
          </p>
        </section>
      </div>
    </>
  )
}