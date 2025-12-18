
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AppSidebar } from '@/components/AppSidebar';
import { CORE_ALGORITHMS } from '@/lib/core-algorithms';

const briefs = [
    {
        id: "travel",
        name: "Travel",
        company: "Airbnb",
        problem: "How can we create a personalized booking experience that matches a user's vague desires with specific, relevant listings and activities?",
        steps: [
            {
              step: 1,
              title: "Understand the User's Need",
              description: "Turn a vague query like 'somewhere fun for a weekend' into actionable parameters by analyzing its semantic and emotional content.",
              tools: ["Contextual Understanding", "Paradoxical Inquiry"]
            },
            {
              step: 2,
              title: "Match Listings to Intent",
              description: "Find the best matches by measuring the semantic distance between user intent and listing descriptions, going beyond simple keywords.",
              tools: ["Comparative Analysis", "Dimensional Analysis"]
            },
            {
              step: 3,
              title: "Generate a Creative Itinerary",
              description: "Synthesize disparate user preferences—like 'modern loft,' 'jazz music,' and 'spicy food'—into a compelling, personalized weekend plan.",
              tools: ["Creative Synthesis"]
            },
            {
              step: 4,
              title: "Anticipate Future Needs",
              description: "After booking, analyze the itinerary to predict and suggest next steps, like dinner reservations or weather forecasts, creating a seamless experience.",
              tools: ["Adaptive Anticipation"]
            }
        ],
        summation: [
            {
                title: "Semantic Decomposition",
                description: "Deconstruct the user's vague desire ('fun weekend') into its core semantic and emotional vectors.",
                formula: "f('fun weekend') -> { u, v }"
            },
            {
                title: "Relational Comparison",
                description: "Measure the cosine similarity between the user's intent vectors and the vectors of listings/activities to find the closest matches.",
                formula: "cos(u, v_listing)"
            },
            {
                title: "Creative Synthesis",
                description: "Blend the vectors of the top-matched listings and user preferences into a novel, cohesive itinerary vector.",
                formula: "blend(c_listing, c_preference) -> c_itinerary"
            },
        ]
    },
    {
        id: "logistics",
        name: "Logistics",
        company: "DHL / Tingkat",
        problem: "How can we design the most efficient delivery routes to minimize travel distance and time while ensuring timely delivery for all customers?",
        steps: [
            {
                step: 1,
                title: "Cluster Delivery Points",
                description: "Group addresses into geographically dense clusters to create logical service zones.",
                tools: ["Dimensional Analysis"]
            },
            {
                step: 2,
                title: "Determine Optimal Path",
                description: "Within each cluster, calculate the shortest possible route that connects all delivery points (the 'Traveling Salesman Problem').",
                tools: ["Comparative Analysis"]
            },
            {
                step: 3,
                title: "Adapt to Real-Time Conditions",
                description: "Monitor live traffic data and predict potential delays, dynamically re-routing drivers as needed.",
                tools: ["Adaptive Anticipation"]
            },
            {
                step: 4,
                title: "Generate Smart Schedules",
                description: "Synthesize driver availability, route calculations, and delivery windows into an optimized master schedule for the entire fleet.",
                tools: ["Creative Synthesis"]
            }
        ],
        summation: [
            {
                title: "Scalar Interaction",
                description: "Use Dimensional Analysis to group delivery points (c₁...cₙ) into geographically dense clusters based on their vector proximity.",
                formula: "Σ(c₁...cₙ) -> Cluster"
            },
            {
                title: "Relational Comparison",
                description: "Within each cluster, use Comparative Analysis to find the shortest path connecting all points by minimizing the total distance.",
                formula: "minimize Σ ||pᵢ₊₁ - pᵢ||"
            },
            {
                title: "Adaptive Anticipation",
                description: "Project future traffic patterns and potential delays based on real-time data, allowing for predictive re-routing.",
                formula: "ƒ(V_traffic) -> V_future"
            },
            {
                title: "Creative Synthesis",
                description: "Synthesize all data—clusters, paths, and predictions—into a single, optimized master schedule for the entire fleet.",
                formula: "blend(clusters, paths, ƒ(V)) -> Schedule"
            }
        ]
    },
    {
        id: "retail",
        name: "Retail",
        company: "Amazon / Netflix",
        problem: "How can we build a recommendation engine that not only suggests similar items but also introduces users to novel, serendipitous discoveries they wouldn't have found otherwise?",
        steps: [
            {
                step: 1,
                title: "Vectorize User & Item Profiles",
                description: "Convert user preferences and item attributes into high-dimensional vectors.",
                tools: ["Dimensional Analysis"]
            },
            {
                step: 2,
                title: "Measure Similarity",
                description: "Use cosine similarity to find items that are conceptually aligned with a user's known preferences, providing reliable recommendations.",
                tools: ["Comparative Analysis"]
            },
            {
                step: 3,
                title: "Introduce Serendipity",
                description: "Intentionally select items that are geometrically distant but share a subtle, non-obvious connection to the user's profile, sparking novel discovery.",
                tools: ["Serendipity Engine"]
            },
            {
                step: 4,
                title: "Adapt to Feedback",
                description: "Analyze how users interact with both similar and serendipitous recommendations to continuously refine their profile vector.",
                tools: ["Adaptive Anticipation"]
            }
        ],
        summation: [
            {
                title: "Vector Definition",
                description: "Map users and items to vectors in a shared N-dimensional space.",
                formula: "User -> u, Item -> v"
            },
            {
                title: "Similarity Recommendation",
                description: "Recommend items where the cosine similarity between the user and item vector is high.",
                formula: "recommend if cos(u, v) > 0.8"
            },
            {
                title: "Serendipity Recommendation",
                description: "Recommend items that are geometrically distant but share a minimal, non-zero alignment, maximizing novelty.",
                formula: "recommend if argmax(d(u, v)) s.t. cos(u, v) > 0.1"
            },
            {
                title: "Profile Adaptation",
                description: "Update the user's vector based on their interaction with recommendations, refining future suggestions.",
                formula: "u_t+1 = f(u_t, interaction)"
            }
        ]
    },
    {
        id: "real-estate",
        name: "Real Estate",
        company: "McDonald's",
        problem: "How can we predict the next high-growth neighborhood (gentrification) by analyzing subtle, leading indicators before property values skyrocket?",
        steps: [
            {
                step: 1,
                title: "Define Neighborhood Vectors",
                description: "For each neighborhood, create a vector of features including demographics, business types, permit applications, and social media activity.",
                tools: ["Dimensional Analysis"]
            },
            {
                step: 2,
                title: "Track Vector Trajectories",
                description: "Analyze the change (velocity) of these neighborhood vectors over time to identify which features are changing most rapidly.",
                tools: ["Adaptive Anticipation"]
            },
            {
                step: 3,
                title: "Compare to Growth Patterns",
                description: "Compare the trajectory of a target neighborhood to the historical trajectories of previously gentrified areas to find a pattern match.",
                tools: ["Comparative Analysis"]
            },
            {
                step: 4,
                title: "Generate Growth Score",
                description: "Synthesize the rate of change and pattern match into a single 'Gentrification Score' to rank neighborhoods by future potential.",
                tools: ["Creative Synthesis"]
            }
        ],
        summation: [
            {
                title: "Vector Definition",
                description: "Define each neighborhood as a time-series of vectors.",
                formula: "Neighborhood -> [v_t1, v_t2, v_t3...]"
            },
            {
                title: "Velocity Calculation",
                description: "Calculate the 'velocity' of change for each neighborhood vector to measure its rate of transformation.",
                formula: "Δv = v_t2 - v_t1"
            },
            {
                title: "Pattern Matching",
                description: "Measure the similarity between a neighborhood's velocity vector (Δv_target) and the historical velocity vectors of known growth areas (Δv_growth).",
                formula: "cos(Δv_target, Δv_growth)"
            },
            {
                title: "Score Synthesis",
                description: "Blend the magnitude of the velocity and the pattern match score to produce a final predictive ranking.",
                formula: "Score = blend(||Δv_target||, cos(Δv))"
            }
        ]
    },
    {
        id: "finance",
        name: "Finance",
        company: "Bridgewater",
        problem: "How can we quantify a company's 'brand value' or 'trustworthiness'—intangible assets not found on a balance sheet—to make better investment decisions?",
        steps: [
            {
                step: 1,
                title: "Extract Semantic Concepts",
                description: "Analyze news articles, social media, and earnings calls to extract semantic concepts related to the company.",
                tools: ["Contextual Understanding"]
            },
            {
                step: 2,
                title: "Vectorize Intangibles",
                description: "Define abstract concepts like 'trust', 'innovation', and 'risk' as vectors based on the extracted semantic data.",
                tools: ["Dimensional Analysis"]
            },
            {
                step: 3,
                title: "Measure Alignment",
                description: "Compare the company's 'trust' vector against an ideal 'trustworthy company' benchmark vector to quantify its brand alignment.",
                tools: ["Comparative Analysis"]
            },
            {
                step: 4,
                title: "Synthesize into a Score",
                description: "Combine the alignment scores for various intangible assets (trust, innovation, etc.) into a single, actionable 'Brand Value Score'.",
                tools: ["Creative Synthesis"]
            }
        ],
        summation: [
            {
                title: "Semantic Vectorization",
                description: "Convert textual data about a company into a semantic vector representing concepts like 'trust' or 'innovation'.",
                formula: "f(text_corpus) -> v_trust"
            },
            {
                title: "Benchmark Comparison",
                description: "Measure the cosine similarity between the company's 'trust' vector and an idealized 'benchmark' trust vector.",
                formula: "cos(v_trust, v_benchmark)"
            },
            {
                title: "Score Synthesis",
                description: "Create a composite 'Brand Value' score by taking a weighted blend of the alignment scores for various intangible vectors.",
                formula: "Value = blend(cos_trust, cos_innovation, ...)"
            }
        ]
    }
];

export default function CaseStudiesPage() {
    const [activeTab, setActiveTab] = useState(briefs[0].id);
    const activeBrief = briefs.find(b => b.id === activeTab);

    const getToolHref = (toolTitle: string) => {
      const tool = CORE_ALGORITHMS.find(t => t.title === toolTitle);
      return tool ? tool.href : '/';
    }

  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Case Studies</h1>
        <p>
          Explore how the core algorithms of MS Pilot can be combined to deconstruct and solve complex, real-world business problems.
        </p>

        <div style={{ border: '2px solid #000', padding: '1rem', marginTop: '1rem' }}>
          <div>
              {briefs.map((brief) => (
                  <button 
                      key={brief.id} 
                      onClick={() => setActiveTab(brief.id)}
                      style={{ fontWeight: activeTab === brief.id ? 'bold' : 'normal', marginRight: '1rem' }}
                  >
                      {brief.name}
                  </button>
              ))}
          </div>
          {activeBrief && (
              <div style={{ marginTop: '1rem' }}>
                  <div className="brutalist-grid brutalist-grid-2-col">
                      <div>
                          <div style={{ border: '2px solid #000', padding: '1rem' }}>
                              <h3>{activeBrief.company}: {activeBrief.name}</h3>
                              <p>{activeBrief.problem}</p>
                              <hr />
                              {activeBrief.steps.map((step) => (
                                  <div key={step.step} style={{ marginBottom: '1.5rem' }}>
                                      <h4>Step {step.step}: {step.title}</h4>
                                      <p>{step.description}</p>
                                      <div>
                                          {step.tools.map((tool) => (
                                              <Link href={getToolHref(tool)} key={tool}>
                                                  <button style={{ marginRight: '0.5rem' }}>{tool}</button>
                                              </Link>
                                          ))}
                                      </div>
                                  </div>
                              ))}
                          </div>
                      </div>
                      <div>
                           <div style={{ border: '2px solid #000', padding: '1rem' }}>
                              <h3>Mathematical Summation</h3>
                              <p>The core logic of the solution.</p>
                              {activeBrief.summation.map((sum) => (
                                   <div key={sum.title} style={{ marginTop: '1rem' }}>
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

    