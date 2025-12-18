import EmergentInquiryClient from "./client";
import { AppSidebar } from "@/components/app-sidebar";

export default function EmergentInquiryPage() {
  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Emergent Inquiry</h1>
        <p>
          This is not a simple Q&A. Provide a topic, and I will ask questions. Our dialogue—the history of our exchange—will shape a new, shared knowledge base together. Future answers are shaped by previous questions.
        </p>
        <div style={{ border: '2px solid #000', padding: '1rem', margin: '1rem 0' }}>
            <p><strong>Core Principle:</strong> The algorithm of knowledge: The wisest answer is often a better question. Knowledge is not a possession, but an emergent property of a shared, evolving dialogue.</p>
            <p><strong>Cognitive Architecture:</strong> Asking the right questions helps define the boundaries and relationships within a vector space. <code>topic -> [q1, q2...]</code></p>
        </div>
        
        <div className="brutalist-grid brutalist-grid-2-col">
          <div>
               <div style={{ border: '2px solid #000', padding: '1rem' }}>
                  <h3>Inquiry Tool</h3>
                  <p>
                      Provide a topic to begin our dialogue. Your answers shape my next questions.
                  </p>
                  <EmergentInquiryClient />
              </div>
          </div>
          <div>
               <div style={{ border: '2px solid #000', padding: '1rem' }}>
                  <h3>Mathematical Summation</h3>
                  <p>The core logic of structured inquiry.</p>
                  <div>
                    <h4>Topic Vectorization</h4>
                    <p>The user's topic is mapped to a vector (c) within the AI's high-dimensional knowledge space (Rⁿ).</p>
                    <code>topic -> c in Rⁿ</code>
                  </div>
                  <div>
                    <h4>Gap & Analogy Analysis</h4>
                    <p>The system compares the topic vector (c) to known vectors (v) to find both conceptual gaps (low similarity) and strong analogies (high similarity), understanding what is unknown and what is related.</p>
                    <code>cos(c, v)</code>
                  </div>
                    <div>
                    <h4>Initial Question Generation</h4>
                    <p>The AI generates questions (q) to either probe identified gaps directly or to transfer relevant questions from analogous concepts, turning both ambiguity and similarity into paths for inquiry.</p>
                    <code>Σ(c, Rⁿ, cos(θ)) -> [q₁, q₂, ...]</code>
                  </div>
                    <div>
                    <h4>Iterative Refinement</h4>
                    <p>Each answer from the user updates the context (n). The entire process repeats, generating a new, more refined set of questions (q^(n+1)) that builds upon the shared history.</p>
                    <code>Σ(c+n, Rⁿ, cos(θ)) -> qⁿ⁺¹</code>
                  </div>
              </div>
               <div style={{ border: '2px solid #000', padding: '1rem', marginTop: '1rem' }}>
                  <h3>Deeper Abstraction</h3>
                  <p>Relational Fingerprinting.</p>
                    <div>
                    <h4>Vectors of Similarities</h4>
                    <p>The set of all cosine similarity scores between our topic vector (c) and every other vector in the knowledge space (Rⁿ) forms a new, higher-order vector. This "relational fingerprint" doesn't just place the concept, it describes its unique relationship to everything else, much like a CNN feature map.</p>
                    <code>[cos(c,v₁), cos(c,v₂)...] -> V_relational</code>
                  </div>
              </div>
          </div>
        </div>
      </main>
    </div>
  );
}
