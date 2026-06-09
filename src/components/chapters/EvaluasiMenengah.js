'use client';
import Checklist from '@/components/Checklist';

export default function EvaluasiMenengah() {
  const items = [
    'Dapat melakukan hammer-on dan pull-off dengan suara yang jelas dan bersih',
    'Dapat melakukan slide up dan slide down dengan mulus',
    'Dapat mengintegrasikan ghost note (dead note) dalam groove funk',
    'Memahami dan dapat memainkan A Minor Pentatonic scale dalam 2 posisi berbeda',
    'Dapat memainkan Blues scale dengan blue note yang berkarakter',
    'Memahami perbedaan karakter Dorian dan Mixolydian dan dapat menggunakannya',
    'Dapat memainkan arpeggio mayor, minor, dan dominant 7 di semua posisi',
    'Dapat membuat walking bass sederhana 4-bar di atas progresi ii-V-I',
    'Dapat memainkan 12-bar blues dengan walking bass di 70 BPM',
    'Dapat membedakan dan memainkan groove Pop, Rock, Funk, Jazz, R&B, dan Reggae',
    'Dapat melakukan thumb slap dengan suara konsisten dan rebound yang baik',
    'Dapat melakukan pop (cabut senar) dengan suara yang jelas',
    'Dapat memainkan basic slap pattern T-P dengan eighth note di 70 BPM',
    'Dapat mengenali root note dari lagu yang belum dikenal dalam waktu < 2 menit',
    'Dapat menyalin (transcribe) bassline sederhana dari sebuah lagu',
    'Dapat improvisasi menggunakan Am pentatonic di atas backing track',
    'Dapat bermain bersama backing track tanpa berhenti selama 4 menit',
    'Dapat membuat bassline sendiri (8 bar) dan memainkannya konsisten',
  ];

  return (
    <>
      <div className="section">
        <div className="callout banana">
          <span className="callout-icon">🏆</span>
          <div>
            <p className="callout-title">Selamat! Kamu Sudah Hampir di Puncak!</p>
            <p className="callout-body">
              Kamu telah menyelesaikan seluruh kurikulum Level Menengah! Ini bukan perjalanan yang
              mudah — butuh dedikasi, latihan konsisten, dan keberanian untuk terus belajar.
              Kamu luar biasa! 🎸🍊
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Checklist Kemampuan Level Menengah</h2>
        <p style={{ marginBottom: 24, color: '#666' }}>
          Idealnya selesaikan minimal <strong>15 dari 18 item</strong> sebelum melanjutkan ke Level Lanjut.
        </p>
        <Checklist
          title="Evaluasi Level Menengah"
          icon="🏆"
          items={items}
        />
      </div>

      <div className="section">
        <h2 className="section-title">Self-Assessment: Jam Session</h2>
        <div className="exercise-box">
          <p className="exercise-title">Final Test — Jam Session 10 Menit</p>
          <div className="exercise-content">
            <div className="exercise-notation">
{`Tugas: Rekam dirimu bermain 10 menit dengan backing track.

Struktur:
- 2 menit: Groove dasar (pilih genre favoritmu)
- 2 menit: Teknik menengah (hammer-on, pull-off, slide dalam groove)
- 2 menit: Walking bass atau arpeggio bassline
- 2 menit: Slap bass pattern
- 2 menit: Improvisasi bebas (pentatonic / blues scale)

Evaluasi rekaman:
☐ Timing konsisten (tidak rushing/dragging)
☐ Suara bersih (tidak ada buzz yang tidak disengaja)
☐ Dinamika bervariasi (tidak flat)
☐ Groove terasa natural
☐ Transisi antar teknik mulus`}
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Panduan Lanjut</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Skor</th><th>Status</th><th>Rekomendasi</th></tr></thead>
            <tbody>
              {[
                ['18/18 🌟', 'Luar biasa!', 'Siap untuk Level Lanjut — kamu adalah bassist yang solid!'],
                ['15–17/18 ✅', 'Siap lanjut', 'Lanjutkan ke Level Lanjut + terus latih item yang belum'],
                ['11–14/18 🔄', 'Hampir siap', 'Review Bab 7–12 yang relevan selama 3 minggu lagi'],
                ['<11/18 💪', 'Perlu review', 'Ulangi level menengah dengan jadwal latihan harian yang lebih konsisten'],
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
    </>
  );
}
