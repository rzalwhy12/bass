import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'Panduan Lengkap Belajar Bass Dasar hingga Menengah',
  description:
    'eBook Bass Guitar bahasa Indonesia – Teknik, Groove, Scale, Walking Bass, Slap Bass, dan Improvisasi. Cocok untuk pemula usia 10 tahun hingga dewasa.',
  keywords: 'belajar bass, bass guitar, tutorial bass indonesia, slap bass, groove, walking bass',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <footer className="site-footer">
          <div className="page-wrapper">
            <p>
              © 2024 <strong>Tulungagung Music School</strong> · Panduan Lengkap Belajar Bass
              Dasar hingga Menengah
            </p>
            <p style={{ marginTop: '4px', fontSize: '0.8rem' }}>
              Dibuat dengan ❤️ untuk para pemain bass Indonesia
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
