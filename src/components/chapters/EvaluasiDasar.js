'use client';
import Checklist from '@/components/Checklist';

export default function EvaluasiDasar() {
  const items = [
    'Dapat melakukan tuning bass dengan akurat menggunakan chromatic tuner',
    'Posisi memegang bass (berdiri & duduk) sudah benar dan nyaman',
    'Dapat memainkan alternating finger (telunjuk & tengah) dengan konsisten',
    'Dapat melakukan chromatic exercise naik-turun di fret 1–4 tanpa suara buzz',
    'Dapat bermain dengan metronome di 70 BPM tanpa rushing atau dragging',
    'Memahami dan dapat menghitung nilai not: quarter, eighth, sixteenth',
    'Hafal posisi root note semua chord dasar (C, D, E, F, G, A, B) di fretboard',
    'Dapat memainkan C Major Scale naik-turun dengan bersih',
    'Dapat memainkan progresi I-IV-V dalam C Major dan G Major',
    'Dapat memainkan progresi I-V-vi-IV (pop progression)',
    'Dapat membuat groove pop sederhana dalam 4/4 dengan metronome',
    'Dapat bermain reggae groove dengan palm mute yang benar',
    'Dapat memainkan lagu sederhana (minimal 1 lagu) dari awal hingga akhir',
    'Memahami konsep muting dan dapat meredam senar yang tidak dimainkan',
    'Dapat bermain setidaknya 4 birama tanpa berhenti di 80 BPM',
  ];

  return (
    <>
      <div className="section">
        <div className="callout banana">
          <span className="callout-icon">🍊</span>
          <div>
            <p className="callout-title">Selamat Sampai di Titik Ini!</p>
            <p className="callout-body">
              Kamu sudah menyelesaikan <strong>Level Dasar</strong>! Ini adalah pencapaian yang
              luar biasa. Banyak orang yang berhenti sebelum mencapai titik ini. Kamu sudah
              membangun fondasi yang kuat untuk berkembang lebih jauh.
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Checklist Kemampuan Level Dasar</h2>
        <p style={{ marginBottom: 24, color: '#666' }}>
          Centang setiap item yang sudah kamu kuasai. Idealnya kamu bisa menyelesaikan minimal
          <strong> 12 dari 15 item</strong> sebelum lanjut ke Level Menengah.
        </p>
        <Checklist
          title="Evaluasi Level Dasar"
          icon="✅"
          items={items}
        />
      </div>

      <div className="section">
        <h2 className="section-title">Panduan Lanjut</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Skor</th><th>Status</th><th>Rekomendasi</th></tr></thead>
            <tbody>
              {[
                ['15/15 ✨', 'Sempurna!', 'Lanjutkan ke Level Menengah dengan percaya diri'],
                ['12–14/15 ✅', 'Siap lanjut', 'Lanjutkan ke Level Menengah sambil terus latihan item yang belum'],
                ['9–11/15 🔄', 'Hampir', 'Ulangi Bab 3–6, fokus pada item yang belum tercapai. 2 minggu lagi'],
                ['<9/15 💪', 'Perlu review', 'Kembali ke Bab 1, buat jadwal latihan harian yang konsisten'],
              ].map((row) => (
                <tr key={row[0]}>
                  <td><strong>{row[0]}</strong></td>
                  <td>{row[1]}</td>
                  <td>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Self-Assessment: Mainkan Lagu Ini</h2>
        <div className="exercise-box">
          <p className="exercise-title">Tes Praktis — Lagu Evaluasi Level Dasar</p>
          <div className="exercise-content">
            <p style={{ color: '#CCC' }}>Mainkan bassline berikut dari awal sampai akhir tanpa berhenti di 80 BPM:</p>
            <div className="exercise-notation">
{`Key: C Major | Time: 4/4 | BPM: 80
Progresi: C - Am - F - G (masing-masing 2 bar)

Bar 1-2: C (root)
A |--3--3--3--3--3--3--3--3--|

Bar 3-4: Am (root A)
A |--0--0--0--0--0--0--0--0--|

Bar 5-6: F (root F, senar E)
E |--1--1--1--1--1--1--1--1--|

Bar 7-8: G (root G, senar E)
E |--3--3--3--3--3--3--3--3--|

Ulangi 2x. Evaluasi: apakah groove konsisten? Apakah suara bersih?`}
            </div>
          </div>
        </div>
      </div>

      <div className="callout tip">
        <span className="callout-icon">🚀</span>
        <div>
          <p className="callout-title">Siap untuk Level Menengah?</p>
          <p className="callout-body">
            Jika kamu sudah menyelesaikan 12+ dari 15 checklist dan bisa memainkan lagu evaluasi
            di atas dengan nyaman, kamu siap untuk melanjutkan ke <strong>Bab 7 — Teknik
            Menengah</strong>. Selamat! Perjalanan yang lebih seru menantimu di depan! 🎸
          </p>
        </div>
      </div>
    </>
  );
}
