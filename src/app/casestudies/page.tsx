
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
              tools: ["Contextual Understanding", "Emergent Inquiry"]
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
    // ... other briefs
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
