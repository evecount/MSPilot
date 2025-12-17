import ParadoxicalInquiryClient from "./client";
import { AppSidebar } from "@/components/app-sidebar";

export default function ParadoxicalInquiryPage() {
  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Paradoxical Inquiry</h1>
        <p>
         Deconstruct a concept to find the opposing ideas held within it, revealing the tension that gives it meaning.
        </p>
         <div style={{ border: '2px solid #000', padding: '1rem', margin: '1rem 0' }}>
            <p><strong>Core Principle:</strong> The algorithm of opposition: Two opposing ideas are not a conflict to be won, but a tension to be held and transcended.</p>
            <p><strong>Cognitive Architecture:</strong> A concept can be modeled as a vector containing parallel but opposing internal forces, representing a paradox. <code>α ||Vᵢ||</code></p>
        </div>
        
        <div className="brutalist-grid brutalist-grid-2-col">
          <ParadoxicalInquiryClient />

          <div style={{ border: '2px solid #000', padding: '1rem' }}>
              <h3>Mathematical Summation</h3>
              <p>The core logic of deconstruction.</p>
              <div>
                <h4>Define the Axiom (α)</h4>
                <p>The user provides the primary concept or axiom (α), which is then defined as a vector (c).</p>
                <code>α -> c</code>
              </div>
              <div>
                <h4>Deconstruct via Inverse Comparison</h4>
                <p>To find the internal paradox (||Vᵢ||), the tool compares the concept vector (c) to its generated inverse (c'). The analysis of this opposition reveals the core tension.</p>
                <code>cos(c, c') -> ||Vᵢ||</code>
              </div>
          </div>
        </div>
      </main>
    </div>
  );
}
