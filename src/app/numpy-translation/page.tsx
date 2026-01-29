'use client';

import { useState } from "react";
import { AppSidebar } from "@/components/AppSidebar";
import { numpyTranslator, type NumpyTranslatorOutput } from "@/ai/flows/numpy-translator";

const translations = [
    {
        title: "Element-wise Operations (Addition, Subtraction, etc.)",
        description: "For two matrices, A and B, of the same shape, these operations are applied element by element.",
        la_code: "A + B, A - B, A ⊙ B, A ⊘ B",
        numpy_code: "A + B, A - B, A * B, A / B"
    },
    {
        title: "Scalar Operations",
        description: "Adding or multiplying a single number (a scalar) to a matrix applies the operation to every element.",
        la_code: "c + A, c ⋅ A",
        numpy_code: "c + A, c * A"
    },
    {
        title: "Matrix Multiplication (Dot Product)",
        description: "This is true matrix multiplication, where the number of columns in the first matrix must match the number of rows in the second. Note the different operator from element-wise multiplication.",
        la_code: "A ⋅ B",
        numpy_code: "A @ B  # or np.dot(A, B)"
    },
    {
        title: "Transpose",
        description: "Swapping the rows and columns of a matrix.",
        la_code: "Aᵀ",
        numpy_code: "A.T  # or A.transpose()"
    },
    {
        title: "Inverse",
        description: "Finding the inverse of a square matrix A such that A ⋅ A⁻¹ results in the identity matrix.",
        la_code: "A⁻¹",
        numpy_code: "np.linalg.inv(A)"
    },
    {
        title: "Determinant",
        description: "A scalar value that can be computed from the elements of a square matrix.",
        la_code: "det(A) or |A|",
        numpy_code: "np.linalg.det(A)"
    },
    {
        title: "Identity Matrix",
        description: "A square matrix with ones on the main diagonal and zeros everywhere else.",
        la_code: "Iₙ",
        numpy_code: "np.eye(n)"
    },
    {
        title: "Summation (Across an Axis)",
        description: "Summing all elements in a matrix, or summing along a specific row or column.",
        la_code: "Σ A (total), Σ Aᵢ (rows), Σ Aⱼ (cols)",
        numpy_code: "A.sum(), A.sum(axis=1), A.sum(axis=0)"
    }
];

export default function NumpyTranslationPage() {
  const [formulaInput, setFormulaInput] = useState('cos(u, v)');
  const [translationResult, setTranslationResult] = useState<NumpyTranslatorOutput | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTranslate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formulaInput.trim()) {
      setError("Please enter a formula to translate.");
      return;
    }

    setIsTranslating(true);
    setTranslationResult(null);
    setError(null);

    try {
      const result = await numpyTranslator({ formula: formulaInput });
      setTranslationResult(result);
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
      setError(`Failed to get translation: ${errorMessage}`);
    } finally {
      setIsTranslating(false);
    }
  };


  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>NumPy Translation: From Concept to Code</h1>
        <p>
            This page is a guide for translating linear algebra concepts into executable NumPy code. Use the tool below to translate your own formulas or explore the reference guide.
        </p>
        
        <div className="card" style={{margin: '1.5rem 0'}}>
          <h3>Interactive Algorithm Translator</h3>
          <form onSubmit={handleTranslate} style={{border: 'none', padding: 0, boxShadow: 'none'}}>
            <div style={{marginBottom: '1rem'}}>
              <label htmlFor="formulaInput">Enter a formula from an MS Pilot algorithm:</label>
              <input
                id="formulaInput"
                type="text"
                value={formulaInput}
                onChange={(e) => setFormulaInput(e.target.value)}
                placeholder="e.g., cos(u, v), Aᵀ, ||v - u||"
              />
            </div>
            <button type="submit" disabled={isTranslating} style={{width: '100%'}}>
              {isTranslating ? "Translating..." : "Translate to NumPy"}
            </button>
          </form>

          {isTranslating && <div className="spinner" style={{margin: '2rem auto', position: 'relative', height: '40px'}}></div>}
          
          {error && (
            <div className="card" style={{marginTop: '1rem', backgroundColor: 'hsl(var(--destructive) / 0.1)', color: 'hsl(var(--destructive-foreground))'}}>
              <p><strong>Error:</strong> {error}</p>
            </div>
          )}

          {translationResult && (
            <div style={{marginTop: '1.5rem'}}>
              <h4>Translation Result</h4>
              <div className="card" style={{backgroundColor: 'hsl(var(--background))'}}>
                  <p><strong>Operation:</strong> {translationResult.operationName}</p>
                  <hr/>
                  <h5>NumPy Code</h5>
                  <code>{translationResult.numpyCode}</code>
                  <hr/>
                  <h5>Linear Algebra Explanation</h5>
                  <p>{translationResult.linearAlgebraExplanation}</p>
                  <hr/>
                  <h5>MS Pilot Conceptual Explanation</h5>
                  <p>{translationResult.conceptualExplanation}</p>
              </div>
            </div>
          )}
        </div>

        <div className="card" style={{ marginTop: '1.5rem' }}>
            <h3>Reference Guide</h3>
            {translations.map((item, index) => (
                <div key={item.title} style={{ borderBottom: index < translations.length - 1 ? '2px solid hsl(var(--border))' : 'none', padding: '1.5rem 0' }}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <div className="brutalist-grid brutalist-grid-2-col">
                        <div className="card" style={{backgroundColor: 'hsl(var(--background))'}}>
                            <h4>Linear Algebra</h4>
                            <code>{item.la_code}</code>
                        </div>
                        <div className="card" style={{backgroundColor: 'hsl(var(--background))'}}>
                            <h4>NumPy Code</h4>
                            <code>{item.numpy_code}</code>
                        </div>
                    </div>
                </div>
            ))}
        </div>

        <div className="card" style={{ marginTop: '1.5rem' }}>
            <h3>Why This Matters</h3>
            <p>
                This direct mapping is the bridge from theory to practice. It means the conceptual algorithms we co-create in MS Pilot are not just abstract ideas. Each mathematical formula in a 'summation' can be directly translated into a line of NumPy code. This allows you to take the algorithms you synthesize here and implement them directly in computational environments like Jupyter or Google Colab notebooks, turning abstract reasoning into executable analysis.
            </p>
        </div>

      </main>
    </div>
  );
}
