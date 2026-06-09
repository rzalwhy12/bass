'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { chapters } from '@/data/chapters';

export default function Navbar() {
  const pathname = usePathname();

  const handlePrint = () => window.print();

  const isActive = (slug) => {
    if (slug === 'home') return pathname === '/';
    return pathname.includes(slug);
  };

  return (
    <nav className="navbar" aria-label="Navigasi utama">
      <Link href="/" className="navbar-logo">
        <img src="/logo_tms.PNG" alt="TMS Logo" style={{ height: 28, width: 'auto', marginRight: 4, borderRadius: 4 }} />
        Bass Book
      </Link>

      <div className="navbar-nav">
        <Link
          href="/"
          className={`navbar-link ${isActive('home') ? 'active' : ''}`}
        >
          Cover
        </Link>
        {chapters.map((ch) => (
          <Link
            key={ch.slug}
            href={ch.slug === 'lampiran' ? '/lampiran' : `/bab/${ch.slug}`}
            className={`navbar-link ${isActive(ch.slug) ? 'active' : ''}`}
          >
            {ch.label}
          </Link>
        ))}
      </div>

      <div className="navbar-actions" style={{ display: 'flex', gap: '8px' }}>
        <Link href="/cetak-semua" className="btn-print" style={{ background: '#F97316', color: 'white', border: 'none', textDecoration: 'none', display: 'flex', alignItems: 'center' }} aria-label="Cetak Semua Bab">
          📚 Cetak Semua
        </Link>
        <button className="btn-print" onClick={handlePrint} aria-label="Cetak halaman ini">
          🖨️ Cetak Bab Ini
        </button>
      </div>
    </nav>
  );
}
