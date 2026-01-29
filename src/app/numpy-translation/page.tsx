
'use client';

import { AppSidebar } from "@/components/AppSidebar";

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
  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>NumPy Translation: From Concept to Code</h1>
        <p>
            NumPy is specifically designed to make the translation from linear algebra to code very intuitive. Most common linear algebra operations have direct equivalents in NumPy, either as operators or functions. This page is a guide to that translation.
        </p>
        
        <div className="card" style={{ marginTop: '1.5rem' }}>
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
                This direct mapping is one of the primary reasons NumPy is so powerful. It allows you to write code that closely resembles the mathematical expressions you're working with. The algorithms we synthesize in MS Pilot, which are defined by their mathematical summations (e.g., <code>cos(u, v)</code>), can be directly implemented using these NumPy operations.
            </p>
        </div>

      </main>
    </div>
  );
}
