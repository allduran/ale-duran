import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Navbar from '../components/Navbar';
import postsMetadata from '../data/posts.json';
import './Post.css';

// Títulos h2 que deben renderizarse como PILLS
const PILL_KEYWORDS = ['PROBLEMA', 'CUTRE', 'PRO'];

function getPillClass(text) {
  const upper = text.toUpperCase();
  if (upper.includes('PROBLEMA')) return 'pill--problema';
  if (upper.includes('CUTRE')) return 'pill--cutre';
  if (upper.includes('PRO')) return 'pill--pro';
  return null;
}

export default function Post() {
  const { slug } = useParams();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  const meta = postsMetadata.find(p => p.slug === slug);

  useEffect(() => {
    fetch(`/ale-duran/posts/${slug}.md`)
      .then(res => {
        if (!res.ok) throw new Error('Post no encontrado');
        return res.text();
      })
      .then(text => { setContent(text); setLoading(false); })
      .catch(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="loading">Cargando...</div>;
  if (!content) return <div className="post-not-found">Post no encontrado. <Link to="/blog">Volver</Link></div>;

  return (
    <>
      <Navbar />
      <div className="post-header">
        <div className="post-header-tag">{meta?.badge} · {meta?.readTime}</div>
        <h1>{meta?.title}</h1>
        <div className="post-header-meta">Ale Durán · {meta?.date}</div>
      </div>

      <div className="post-body">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            code({ inline, className, children, ...props }) {
              const match = /language-(\w+)/.exec(className || '');
              return !inline && match ? (
                <SyntaxHighlighter
                  style={vscDarkPlus}
                  language={match[1]}
                  PreTag="div"
                  customStyle={{ borderLeft: '4px solid #FBBB4A', borderRadius: '4px', margin: '40px 0' }}
                  {...props}
                >
                  {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
              ) : (
                <code className={className} {...props}>{children}</code>
              );
            },
            h2({ children }) {
              const text = children.toString();
              const pillClass = getPillClass(text);

              if (pillClass) {
                return (
                  <div className="section-label">
                    <span className={`pill ${pillClass}`}>{children}</span>
                  </div>
                );
              }

              // H2 genérico (CONCLUSIÓN, etc.)
              return <h2 className="plain-heading">{children}</h2>;
            },
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </>
  );
}