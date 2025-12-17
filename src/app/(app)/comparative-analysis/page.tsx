import ComparativeAnalysisClient from "./client";

export default function ComparativeAnalysisPage() {
  return (
    <div>
      <h1>Comparative Analysis</h1>
      <p>
       Measure the semantic "distance" between two concepts to reveal their hidden relationships.
      </p>
       <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
          <p><strong>Core Principle:</strong> The algorithm of opposition: Two opposing ideas are not a conflict to be won, but a tension to be held and transcended.</p>
          <p><strong>Cognitive Architecture:</strong> The relationship between two concepts can be understood as the angle between their vectors, measured with cosine similarity. <code>cos(u, v)</code></p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <ComparativeAnalysisClient />
        <div style={{ border: '1px solid #ccc', padding: '1rem' }}>
            <h3>Mathematical Summation</h3>
            <p>The core logic of relational measurement.</p>
            <div>
                <h4>Concept Definition</h4>
                <p>Each concept is first defined as a vector (u and v) in a high-dimensional space using Dimensional Analysis.</p>
                <code>Concept A -&gt; u, Concept B -&gt; v</code>
            </div>
             <div>
                <h4>Relational Measurement</h4>
                <p>The cosine similarity is calculated to measure the angle between the two vectors. A score of 1 means they are identical, 0 means they are unrelated (orthogonal), and -1 means they are opposites.</p>
                <code>cos(u, v) = (u ⋅ v) / (||u|| ⋅ ||v||)</code>
            </div>
        </div>
      </div>
    </div>
  );
}
