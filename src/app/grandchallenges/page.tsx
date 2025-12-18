
'use client';

import React, { useState } from 'react';
import { AppSidebar } from '@/components/AppSidebar';

const challenges = [
    {
        id: "riemann_hypothesis",
        name: "Riemann Hypothesis",
        question: "How do prime numbers hide their patterns?",
        intuitive_explanation: "Prime numbers seem random, but the Riemann Hypothesis suggests they follow a deep, hidden 'music' or pattern related to the zeros of a specific mathematical function. Cracking it would unlock profound secrets about the nature of numbers.",
        vector_approach: "We can treat the distribution of primes and the values of the Riemann zeta function as two distinct, high-dimensional vectors. By applying Dimensional Analysis, we can search for a geometric transformation (a 'rotation' or 'projection') that maps one vector onto the other, revealing the hidden structure that connects them.",
        summation: [
            {
                title: "Vector Definition",
                description: "Define the distribution of prime numbers up to a limit N as a vector (V_primes) and the locations of non-trivial zeta function zeros as another vector (V_zeros).",
                formula: "Primes -> V_primes, Zeros -> V_zeros"
            },
            {
                title: "Comparative Analysis",
                description: "Measure the 'distance' or 'correlation' between the two vectors. A high correlation would suggest a deep structural relationship, as predicted by the hypothesis.",
                formula: "correlation(V_primes, V_zeros)"
            },
            {
                title: "Creative Synthesis",
                description: "Attempt to generate a function (F) that transforms the zero vector into the prime distribution vector, effectively creating a predictive model for primes.",
                formula: "F(V_zeros) ≈ V_primes"
            }
        ]
    },
    {
        id: "p_vs_np",
        name: "P vs NP",
        question: "Is it easier to check an answer than to find it?",
        intuitive_explanation: "Some problems (like solving a Sudoku) are incredibly hard to solve from scratch, but if someone gives you a potential solution, it's very easy to check if it's correct. The 'P vs NP' question asks if this is always true, or if there's a secret shortcut to solving these 'hard' problems just as easily.",
        vector_approach: "We can represent a 'problem' as a vector space and a 'solution' as a specific point within that space. 'Finding' the solution is a search through this vast space, while 'checking' it is simply verifying the properties of a given point. We can use Adaptive Anticipation to analyze the geometric properties of the problem space to predict if a 'shortcut' (a direct path to the solution point) is likely to exist.",
        summation: [
            {
                title: "Dimensional Analysis",
                description: "Define the entire set of possible answers to a problem as a multi-dimensional 'solution space' (S).",
                formula: "Problem -> S"
            },
            {
                title: "Adaptive Anticipation",
                description: "Analyze the geometric properties of the solution space (e.g., its curvature, density) to predict the complexity of finding a valid solution path.",
                formula: "f(geometry(S)) -> path_complexity"
            },
            {
                title: "Comparative Analysis",
                description: "Compare the complexity of the 'search path' algorithm vs. the 'verification' algorithm for a given solution point.",
                formula: "compare(complexity_search, complexity_verify)"
            }
        ]
    },
    {
        id: "navier_stokes",
        name: "Navier-Stokes",
        question: "Can we predict the motion of fluids?",
        intuitive_explanation: "The equations describing fluid motion (like water in a pipe or air over a wing) are known, but we can't prove that they always work. For turbulent, chaotic flow, we don't know if the math will ever 'break' by predicting an impossible result, like infinite energy.",
        vector_approach: "We can model the state of a fluid at any given moment as a vector (velocity, pressure, density). The Navier-Stokes equations describe the trajectory of this vector over time. We can use Adaptive Anticipation to run simulations, projecting the vector's path forward to see if it ever enters an 'undefined' or 'chaotic' region of the state space, which would signify the equation 'breaking'.",
        summation: [
            {
                title: "Vector Definition",
                description: "Represent the state of a fluid at a point in time as a state vector (V_t).",
                formula: "FluidState -> V_t"
            },
            {
                title: "Adaptive Anticipation",
                description: "Use the Navier-Stokes equations as a function to project the fluid's next state vector, simulating its evolution.",
                formula: "V_t+1 = f_NS(V_t)"
            },
            {
                title: "Serendipity Engine",
                description: "Search for 'outlier' initial state vectors (V_0) that, when projected forward, lead to a chaotic or physically impossible state (V_n), thus finding a counterexample.",
                formula: "find V_0 where f_NS(V_0) -> ∞"
            }
        ]
    },
    {
        id: "hodge_conjecture",
        name: "Hodge Conjecture",
        question: "Can complex shapes be built from simple ones?",
        intuitive_explanation: "This conjecture proposes that the most complicated, high-dimensional geometric shapes (that are hard to visualize) can be understood by studying the simple, 'nice' shapes that can be drawn on their surface. It's like saying you can understand a complex sculpture by studying all the possible loops of string you can lay on it.",
        vector_approach: "We can use Dimensional Analysis to represent a complex shape as a high-dimensional vector. Then, we can create separate vectors for each of the 'simple' sub-shapes (Hodge cycles) it contains. The Hodge Conjecture then becomes a question of whether the vector for the complex shape can be fully reconstructed by adding together the vectors of its simple components.",
        summation: [
            {
                title: "Dimensional Analysis",
                description: "Represent a complex geometric object (X) and its simple sub-shapes (c_i) as vectors in a shared algebraic space.",
                formula: "X -> V_X, c_i -> v_i"
            },
            {
                title: "Creative Synthesis (Summation)",
                description: "Test if the vector of the complex shape can be formed by a weighted sum of the vectors of its simple components.",
                formula: "V_X ≈ Σ w_i * v_i"
            },
            {
                title: "Comparative Analysis",
                description: "Measure the 'difference' between the original complex shape vector and the synthesized vector. If the difference is zero, the conjecture holds for that shape.",
                formula: "||V_X - (Σ w_i * v_i)||"
            }
        ]
    },
     {
        id: "consciousness",
        name: "Nature of Consciousness",
        question: "Is consciousness an emergent property or something fundamental?",
        intuitive_explanation: "Is our subjective experience of 'redness' or 'sadness' just a complex illusion created by neurons firing, or is consciousness a basic ingredient of the universe, like mass or charge, that our brains have learned to tap into?",
        vector_approach: "We can model a brain state as a vector of neural activity (V_neural). We can also create a vector representing a subjective experience, based on self-reported descriptions (V_qualia). By using Comparative Analysis, we can search for a correlation. If there's always a direct, predictable mapping, it suggests emergence. If the relationship is complex or non-linear, it might suggest something more fundamental.",
        summation: [
            {
                title: "Dimensional Analysis",
                description: "Represent a physical brain state (neural firing patterns) as a vector V_neural, and the corresponding subjective report ('I feel happy') as a vector V_qualia.",
                formula: "BrainState -> V_neural, Report -> V_qualia"
            },
            {
                title: "Relational Measurement",
                description: "Measure the correlation between the neural vector and the qualia vector across thousands of instances. Is the mapping consistent and predictable?",
                formula: "correlation(V_neural, V_qualia)"
            },
            {
                title: "Adaptive Anticipation",
                description: "Attempt to build a function that predicts the qualia vector from the neural vector. The difficulty of creating this function informs the debate.",
                formula: "Can we find f where f(V_neural) = V_qualia?"
            }
        ]
    },
    {
        id: "good_life",
        name: "The Good Life",
        question: "What is the meaning of a 'good life'?",
        intuitive_explanation: "Is a 'good life' defined by happiness, purpose, contribution, pleasure, or something else entirely? This is a philosophical question about the ultimate goal of human existence.",
        vector_approach: "This is a problem of Dimensional Analysis. We can't define 'the' good life, but we can define 'a' good life. We can create a vector space with dimensions like 'Contribution', 'Personal Growth', 'Happiness', 'Community', etc. Any individual's definition of a good life is a specific point (a vector) in this space. The goal is not to find one answer, but to map the entire space of possible answers.",
        summation: [
            {
                title: "Dimensional Analysis",
                description: "Define the core 'dimensions' of human value (e.g., happiness, purpose, security, community). This creates a 'Value Space'.",
                formula: "ValueSpace -> R^n"
            },
            {
                title: "Vector Definition",
                description: "Represent any individual's definition of a 'good life' as a unique vector (V_life) within this Value Space.",
                formula: "MyGoodLife -> V_life"
            },
            {
                title: "Comparative Analysis",
                description: "Compare different 'good life' vectors to understand their philosophical similarities and differences (e.g., comparing a hedonist's vector to a stoic's vector).",
                formula: "cos(V_life_1, V_life_2)"
            }
        ]
    }
];

export default function GrandChallengesPage() {
    const [activeTab, setActiveTab] = useState(challenges[0].id);
    const activeChallenge = challenges.find(c => c.id === activeTab);

  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Grand Challenges</h1>
        <p>
          Applying the MS Pilot framework to some of the deepest questions in science and philosophy.
        </p>

        <div className="card" style={{ marginTop: '1rem' }}>
          <div>
              {challenges.map((challenge) => (
                  <button 
                      key={challenge.id} 
                      onClick={() => setActiveTab(challenge.id)}
                      style={{ fontWeight: activeTab === challenge.id ? 'bold' : 'normal', marginRight: '1rem', marginBottom: '0.5rem' }}
                  >
                      {challenge.name}
                  </button>
              ))}
          </div>
          {activeChallenge && (
              <div style={{ marginTop: '1rem' }}>
                  <div className="brutalist-grid brutalist-grid-2-col">
                      <div>
                          <div className="card">
                              <h3>{activeChallenge.name}</h3>
                              <p style={{fontStyle: 'italic'}}>"{activeChallenge.question}"</p>
                              <hr />
                              <h4>Intuitive Explanation</h4>
                              <p>{activeChallenge.intuitive_explanation}</p>
                              <h4>A Vector-Based Approach</h4>
                              <p>{activeChallenge.vector_approach}</p>
                          </div>
                      </div>
                      <div>
                           <div className="card">
                              <h3>Algorithmic Pathway</h3>
                              <p>The proposed algorithmic recipe to reframe the problem.</p>
                              {activeChallenge.summation.map((sum) => (
                                   <div key={sum.title} style={{ marginTop: '1rem', borderTop: '2px solid hsl(var(--border))', paddingTop: '1rem' }}>
                                      <h4>{sum.title}</h4>
                                      <p>{sum.description}</p>
                                      <code>{sum.formula}</code>
                                   </div>
                              ))}
                          </div>
                      </div>
                  </div>
              </div>
          )}
         </div>
      </main>
    </div>
  );
}

    