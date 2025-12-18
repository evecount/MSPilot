
export default function HomePage() {
  return (
    <div style={{
      backgroundColor: '#000',
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      textAlign: 'center',
      fontFamily: 'sans-serif',
      padding: '1rem'
    }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: '0 0 0.5rem 0' }}>MS PILOT</h1>
      <p style={{ fontSize: '1.1rem', margin: '0 0 2.5rem 0', maxWidth: '400px' }}>
        An interactive white paper and toolkit for deconstructing complexity.
      </p>
      <div style={{ display: 'flex', gap: '1rem' }}>
          <a href="/whitepaper">
            <button style={{
              backgroundColor: '#000',
              color: '#fff',
              border: '2px solid #fff',
              padding: '0.8rem 1.5rem',
              fontSize: '1rem',
              cursor: 'pointer'
            }}>
              Read White Paper
            </button>
          </a>
          <a href="/dashboard">
            <button style={{
              backgroundColor: '#fff',
              color: '#000',
              border: '2px solid #fff',
              padding: '0.8rem 1.5rem',
              fontSize: '1rem',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}>
              Make Algorithm
            </button>
          </a>
      </div>
    </div>
  );
}
