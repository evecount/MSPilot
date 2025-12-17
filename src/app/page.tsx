import Link from 'next/link';

export default function RootPage() {
  return (
    <div style={{
      backgroundColor: '#000',
      color: '#f0f0f0',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      padding: '1rem',
      boxSizing: 'border-box',
    }}>
      <h1 style={{ fontSize: '2.5em', fontWeight: 'bold', borderBottom: '2px solid #f0f0f0', paddingBottom: '0.5rem', marginBottom: '1rem' }}>MS PILOT</h1>
      <p style={{ marginBottom: '3rem', fontSize: '1.2em', maxWidth: '600px' }}>
        An interactive white paper and toolkit for deconstructing complexity.
      </p>
      <div style={{ display: 'flex', flexDirection: 'row', gap: '2rem' }}>
        <Link href="/whitepaper" passHref>
          <button style={{ 
            minWidth: '200px', 
            minHeight: '60px', 
            fontSize: '1.2em', 
            backgroundColor: '#111', 
            color: '#f0f0f0',
            border: '2px solid #f0f0f0',
          }}>
            Read White Paper
          </button>
        </Link>
        <Link href="/dashboard" passHref>
          <button style={{ 
            minWidth: '200px', 
            minHeight: '60px', 
            fontSize: '1.2em',
            backgroundColor: '#f0f0f0', 
            color: '#000',
            border: '2px solid #f0f0f0',
          }}>
            Make Algorithm
          </button>
        </Link>
      </div>
    </div>
  );
}
