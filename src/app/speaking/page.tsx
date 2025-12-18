
import Link from 'next/link';
import { AppSidebar } from '@/components/AppSidebar';

export default function SpeakingPage() {
  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Speaking & Engagements</h1>
        <p>
          Exploring the frontiers of algorithmic thought and its application to real-world resilience.
        </p>

        <div style={{ border: '2px solid #000', padding: '1rem', margin: '1rem 0' }}>
          <h3>Invite Gwendalynn to Speak</h3>
          <p>
            Gwendalynn Lim Wan Ting is available for select speaking engagements, workshops, and presentations on the core topics explored within MS Pilot, with a special focus on:
          </p>
          <p style={{fontWeight: 'bold', fontSize: '1.2em', textAlign: 'center', margin: '2rem 0'}}>
              Quantum Resilience: Building Algorithmic Frameworks for an Unpredictable World
          </p>
          <p>
            This talk deconstructs how the principles of vector-based reasoning and geometric algorithm design can be used to build systems—corporate, technological, or social—that are not just robust, but are fundamentally adaptive and antifragile in the face of systemic shocks and quantum-level uncertainty.
          </p>
          <p>
            Ideal for academic conferences, corporate R&D summits, and forward-thinking investment forums.
          </p>
           <p>
            To inquire about availability and rates, please use the "Contact Team" link in the sidebar navigation.
          </p>
        </div>
      </main>
    </div>
  );
}

    