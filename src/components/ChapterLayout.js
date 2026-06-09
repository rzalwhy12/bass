import Link from 'next/link';
import { getPrevNext } from '@/data/chapters';

export default function ChapterLayout({ chapter, children }) {
  const { prev, next } = getPrevNext(chapter.slug);

  return (
    <div className="chapter-page">
      {/* Header */}
      <header className="chapter-header">
        <div className="page-wrapper">
          <span className="chapter-badge">
            {chapter.icon} {chapter.num || chapter.label}
          </span>
          <h1 className="chapter-title">{chapter.title}</h1>
          {chapter.intro && <p className="chapter-intro">{chapter.intro}</p>}
          <div className="chapter-meta">
            <span className="chapter-meta-item">⏱ <strong>{chapter.time}</strong></span>
            <span className="chapter-meta-item">📊 Level: <strong>{chapter.level}</strong></span>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="chapter-body">
        <div className="page-wrapper">
          {children}

          {/* Navigation */}
          <nav className="chapter-nav" aria-label="Navigasi bab">
            {prev ? (
              <Link
                href={prev.slug === 'lampiran' ? '/lampiran' : `/bab/${prev.slug}`}
                className="chapter-nav-btn"
              >
                ← {prev.title}
              </Link>
            ) : (
              <Link href="/" className="chapter-nav-btn">
                ← Kembali ke Cover
              </Link>
            )}
            {next && (
              <Link
                href={next.slug === 'lampiran' ? '/lampiran' : `/bab/${next.slug}`}
                className="chapter-nav-btn next"
              >
                {next.title} →
              </Link>
            )}
          </nav>
        </div>
      </div>
    </div>
  );
}
