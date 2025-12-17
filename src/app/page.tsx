
import Link from 'next/link';
import { AppSidebar } from '@/components/app-sidebar';

export default function HomePage() {
  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <div style={{ textAlign: 'center', border: '2px solid #000', padding: '2rem' }}>
          <h1 style={{ fontSize: '3rem', margin: 0 }}>MS Pilot</h1>
          <p style={{ fontSize: '1.2rem', marginTop: '0.5rem', marginBottom: '2rem' }}>An Exploration in Algorithmic Reasoning</p>
          <p>
            Welcome. This is an interactive environment for deconstructing complexity.
            It's built on the idea that all core decision-making processes can be understood as fundamental geometric operations on vectors.
          </p>
          <p>
            An algorithm is not a rigid set of instructions, but a fluid mode of reasoning applied to a pattern.
          </p>
          <div style={{ marginTop: '2rem' }}>
            <Link href="/dashboard">
              <button style={{
                backgroundColor: '#f0f0f0',
                color: '#000',
                padding: '0.8rem 1.5rem',
                margin: '0 1rem',
                border: '2px outset #f0f0f0',
                cursor: 'pointer'
              }}>
                Make Algorithm
              </button>
            </Link>
            <Link href="/whitepaper">
              <button style={{
                backgroundColor: '#f0f0f0',
                color: '#000',
                padding: '0.8rem 1.5rem',
                margin: '0 1rem',
                border: '2px outset #f0f0f0',
                cursor: 'pointer'
              }}>
                Read White Paper
              </button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
