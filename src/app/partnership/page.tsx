
import Link from 'next/link';
import { AppSidebar } from '@/components/AppSidebar';

export default function PartnershipPage() {
  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Partnership & Collaboration</h1>
        <p>
          This platform is a living document and a working Minimum Viable Product (MVP) for a powerful new approach to algorithm design and synthesis.
        </p>

        <div style={{ border: '2px solid #000', padding: '1rem', margin: '1rem 0' }}>
          <h3>What is MS Pilot?</h3>
          <p>
            MS Pilot is an interactive engine for deconstructing complex problems into their fundamental algorithmic components. By treating all concepts as vectors, we can use geometric and mathematical principles to analyze, combine, and synthesize novel solutions. The tools on this site are not just demonstrations; they are functional, generative instruments for collaborative algorithm creation.
          </p>
        </div>

        <div style={{ border: '2px solid #000', padding: '1rem', margin: '1rem 0' }}>
          <h3>Who We Are Seeking to Partner With</h3>
          <p>
            We believe this technology has profound implications for various fields. We are actively seeking collaboration with:
          </p>
          <ul>
            <li>
              <strong>Academic Institutions & Researchers:</strong> To explore the theoretical underpinnings of this model and apply it to new research areas, from computational theory to cognitive science.
            </li>
            <li>
              <strong>Investors & Venture Capitalists:</strong> To scale this MVP into a robust, enterprise-grade platform for bespoke algorithm development and strategic problem-solving.
            </li>
            <li>
              <strong>Corporate R&D Departments:</strong> To apply this engine to your most challenging business problems, from logistics and finance to market prediction and product innovation.
            </li>
             <li>
              <strong>Quantum Researchers & Mathematicians:</strong> To explore the deeper connections between high-dimensional vector spaces, geometric reasoning, and next-generation computing paradigms.
            </li>
          </ul>
        </div>

         <div style={{ border: '2px solid #000', padding: '1rem', margin: '1rem 0' }}>
          <h3>Get in Touch</h3>
          <p>
            This is just the beginning. If you are intrigued by the potential of this Algorithm Design Engine and wish to be part of its evolution, we invite you to connect with the creators.
          </p>
          <p>
              Explore the <Link href="/whitepaper">White Paper</Link> to understand the core philosophy, or dive into the <Link href="/casestudies">Case Studies</Link> to see its practical application.
          </p>
        </div>
      </main>
    </div>
  );
}

    