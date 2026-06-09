'use client';

export default function PrintButton() {
  return (
    <button 
      onClick={() => window.print()} 
      style={{ 
        marginTop: 16, 
        padding: '10px 20px', 
        background: '#F97316', 
        color: 'white', 
        border: 'none', 
        borderRadius: 8, 
        cursor: 'pointer', 
        fontWeight: 'bold',
        fontSize: '1rem',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8
      }}
    >
      🖨️ Mulai Cetak (Cmd+P)
    </button>
  );
}
