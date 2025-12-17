import DimensionalAnalysisClient from "./client";
import { AppSidebar } from "@/components/app-sidebar";

export default function DimensionalAnalysisPage() {
  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Dimensional Analysis</h1>
        <p>
          How is making a burger faster the same as improving car manufacturing efficiency? Both are assembly line optimizations. This tool reveals the hidden algorithmic unity between two seemingly unrelated problems.
        </p>
        <div style={{ border: '2px solid #000', padding: '1rem', margin: '1rem 0' }}>
            <p><strong>Core Principle:</strong> The algorithm of space: Any concept can be mapped to a point in a high-dimensional space. The distance and direction between these points define their relationship.</p>
            <p><strong>Cognitive Architecture:</strong> The "entanglement" between two concepts is the magnitude of the difference between their vectors. <code>|| v - u ||</code></p>
        </div>
          <div style={{ border: '2px solid #000', padding: '1rem', marginBottom: '1rem' }}>
              <DimensionalAnalysisClient />
          </div>
          <div style={{ border: '2px solid #000', padding: '1rem' }}>
              <h3>Mathematical Summation</h3>
              <p>The core logic of measuring structural similarity.</p>
              <div>
                <h4>Concept-to-Vector Mapping</h4>
                <p>Two different problems are mapped to vectors (u and v) in the same high-dimensional space, abstracting them into pure structure.</p>
                <code>Problem A -> u; Problem B -> v</code>
              </div>
              <div>
                <h4>Difference Vector Calculation</h4>
                <p>A new vector (d) is created by subtracting one problem vector from the other, representing the total difference between them.</p>
                <code>d = v - u</code>
              </div>
              <div>
                <h4>Magnitude Calculation (Entanglement)</h4>
                <p>The magnitude (or Euclidean norm) of the difference vector is calculated. A smaller magnitude means the problems are structurally similar, or "entangled." A score of 0 means they are identical.</p>
                <code>Entanglement = ||d||</code>
              </div>
          </div>
      </main>
    </div>
  );
}
