import ContextualUnderstandingClient from "./client";
import { AppSidebar } from "@/components/app-sidebar";

export default function ContextualUnderstandingPage() {
  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Contextual Understanding</h1>
        <p>
          Analyze user input to derive semantic meaning, understanding the emotional and intellectual nuances behind the words.
        </p>
        <div style={{ border: '2px solid #000', padding: '1rem', margin: '1rem 0' }}>
            <p><strong>Core Principle:</strong> The algorithm of meaning: Language is both specific and ambiguous. A word is a point, but its meaning is a landscape.</p>
            <p><strong>Cognitive Architecture:</strong> Semantic Decomposition: The AI models text as a matrix of vectors (u, v), decomposing it into its literal components and subtext to construct a multi-layered model of meaning. <code>{'f(x) -> { u, v }'}</code></p>
        </div>
        <div className="brutalist-grid brutalist-grid-2-col">
          <ContextualUnderstandingClient />
          <div style={{ border: '2px solid #000', padding: '1rem' }}>
              <h3>Mathematical Summation</h3>
              <p>The core logic of semantic deconstruction.</p>
              <div>
                <h4>Semantic Decomposition</h4>
                <p>The user provides text (x), which is decomposed into two distinct vectors: the literal meaning (u) and the emotional/intellectual subtext (v).</p>
                <code>f(x) -> {'{ u, v }'}</code>
              </div>
                <div>
                <h4>Relational Comparison</h4>
                <p>The tool analyzes the relationship (e.g., angle, distance) between the literal vector (u) and the subtext vector (v) to identify nuances like sarcasm or irony, where the vectors might be orthogonal or opposed.</p>
                <code>cos(u, v)</code>
              </div>
          </div>
        </div>
      </main>
    </div>
  );
}
