'use client';
import Link from 'next/link';
import { chapters } from '@/data/chapters';

export default function Home() {
  return (
    <>
      {/* ===== COVER ===== */}
      <section className="cover-page" id="cover">
        <div className="cover-hero">
          <div className="cover-bg-pattern" />
          <span className="cover-banana-pattern" style={{ top: '10%', left: '5%' }}>🍊</span>
          <span className="cover-banana-pattern" style={{ bottom: '15%', right: '5%', animationDelay: '3s' }}>🎸</span>
          <span className="cover-banana-pattern" style={{ top: '50%', left: '45%', animationDelay: '1.5s' }}>🎵</span>

          <div className="cover-text">
            <div className="cover-badge">
              <img src="/logo_tms.PNG" alt="TMS Logo" style={{ height: 18, width: 'auto', borderRadius: 2 }} /> Tulungagung Music School
            </div>
            <h1 className="cover-title">
              Panduan Lengkap<br />
              Belajar{' '}
              <span className="highlight">Bass</span>
              <br />
              Dasar hingga<br />
              <span className="highlight">Menengah</span>
            </h1>
            <p className="cover-subtitle">
              Teknik · Groove · Scale · Walking Bass · Slap Bass · Improvisasi
              <br />
              Untuk pemula usia 10 tahun hingga dewasa 🎸
            </p>
            <div className="cover-tags">
              <span className="cover-tag">🎵 12 Bab Lengkap</span>
              <span className="cover-tag">✅ Evaluasi Bertahap</span>
              <span className="cover-tag">📋 Lampiran & Kamus</span>
              <span className="cover-tag">🖨️ Bisa Dicetak</span>
            </div>
            <div className="cover-cta-group">
              <Link href="/bab/kata-pengantar" className="btn-primary">
                📖 Mulai Belajar
              </Link>
              <a href="#toc" className="btn-secondary">
                📑 Daftar Isi
              </a>
            </div>
          </div>

          <div className="cover-image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/cover.png"
              alt="Cover eBook Panduan Bass Guitar"
              style={{ width: 340, borderRadius: 24 }}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div
              style={{
                display: 'none',
                width: 340,
                height: 420,
                background: 'linear-gradient(135deg, #F97316 0%, #C2410C 100%)',
                borderRadius: 24,
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 120,
                flexDirection: 'column',
                gap: 16,
                boxShadow: '0 20px 80px rgba(0,0,0,0.6)',
              }}
            >
              <span>🎸</span>
              <span style={{ fontSize: 24, fontFamily: 'Outfit, sans-serif', fontWeight: 900, color: '#0D0D0D' }}>
                BASS BOOK
              </span>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="cover-stats">
          {[
            { num: '12', label: 'Bab Materi' },
            { num: '2', label: 'Level (Dasar & Menengah)' },
            { num: '30', label: 'Hari Jadwal Latihan' },
            { num: '100+', label: 'Latihan Praktis' },
          ].map((s) => (
            <div key={s.label} className="cover-stat">
              <span className="cover-stat-number">{s.num}</span>
              <p className="cover-stat-label">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== DAFTAR ISI ===== */}
      <section className="toc-section" id="toc">
        <div className="page-wrapper">
          <div className="toc-header">
            <p className="section-label">📑 Navigasi Buku</p>
            <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 'clamp(1.8rem,4vw,2.8rem)' }}>
              Daftar Isi
            </h2>
            <p style={{ color: '#888', marginTop: 8, fontSize: '1.05rem' }}>
              Klik untuk langsung ke bab yang kamu inginkan
            </p>
          </div>

          <div className="toc-grid">
            {chapters.map((ch) => {
              const href = ch.slug === 'lampiran' ? '/lampiran' : `/bab/${ch.slug}`;
              return (
                <Link key={ch.slug} href={href} className={`toc-card ${ch.type}`}>
                  <div className="toc-card-icon">{ch.icon}</div>
                  <div style={{ flex: 1 }}>
                    <p className="toc-card-num">{ch.num || ch.label}</p>
                    <p className="toc-card-title">{ch.title}</p>
                    <p className="toc-card-desc">{ch.desc}</p>
                    <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
                      <span className={`badge ${ch.type === 'special' || ch.type === 'evaluation' ? 'badge-yellow' : 'badge-black'}`}>
                        {ch.level}
                      </span>
                      <span className="badge" style={{ background: '#F0F0F0', color: '#555' }}>
                        ⏱ {ch.time}
                      </span>
                    </div>
                  </div>
                  <span className="toc-card-arrow">→</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
