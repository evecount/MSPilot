'use client';
import AdaptiveAnticipationClient from "./client";
import { useState, useCallback } from "react";
import { AppSidebar } from "@/components/app-sidebar";

type Message = {
  role: "user" | "bot";
  content: string;
};

const quickStartScenarios = [
  {
    title: "Travel Planning",
    messages: [
      { role: "user", content: "I need to book a flight to Paris for next month." },
      { role: "user", content: "I'm looking for a hotel near the Eiffel Tower." },
      { role: "user", content: "What are some must-see museums?" },
    ] as Message[]
  },
  {
    title: "Project Management",
    messages: [
      { role: "user", content: "Let's create a new task for the Q3 report." },
      { role: "user", content: "Assign it to the finance team and set the deadline for Friday." },
      { role: "user", content: "Also, schedule a review meeting for next week." },
    ] as Message[]
  },
  {
    title: "Brainstorming Session",
    messages: [
      { role: "user", content: "We need a new slogan for our 'Eco-friendly' product line." },
      { role: "user", content: "Maybe something about nature and sustainability." },
      { role: "user", content: "I like the word 'harmony'. Can we work with that?" },
    ] as Message[]
  }
];

export default function AdaptiveAnticipationPage() {
  const [clientMessages, setClientMessages] = useState<Message[]>([]);
  const [key, setKey] = useState(Date.now()); 

  const startScenario = (messages: Message[]) => {
    setClientMessages(messages);
    setKey(Date.now());
  };
  
  const startOver = () => {
    setClientMessages([]);
    setKey(Date.now());
  }

  const handleQuickStart = useCallback((messages: Message[]) => {
  }, []);

  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Adaptive Anticipation</h1>
        <p>
          Engage in a conversation and let the AI foresee your requirements based on your interaction history.
        </p>
        <div style={{ border: '2px solid #000', padding: '1rem', margin: '1rem 0' }}>
            <p><strong>Core Principle:</strong> The algorithm of assistance: The most effective help is not just responsive, but predictive. It answers the question you haven’t yet asked.</p>
            <p><strong>Cognitive Architecture:</strong> We can predict future intent by analyzing the trajectory of vectors over time. <code>ƒ(Vn) -&gt; Vn+1</code></p>
        </div>
        
        <div className="brutalist-grid brutalist-grid-2-col">
          <div>
              <div style={{ border: '2px solid #000', padding: '1rem', marginBottom: '1rem' }}>
                  <h3>Quick Start</h3>
                  <p>Don't know where to start? Try one of these scenarios.</p>
                   {clientMessages.length > 0 && (
                      <button onClick={startOver}>
                          Start Over
                      </button>
                  )}
                  <div>
                    {quickStartScenarios.map((scenario) => (
                        <button key={scenario.title} onClick={() => startScenario(scenario.messages)}>
                          {scenario.title}
                        </button>
                    ))}
                  </div>
              </div>

              <AdaptiveAnticipationClient key={key} onQuickStart={handleQuickStart} />
          </div>
          <div>
               <div style={{ border: '2px solid #000', padding: '1rem' }}>
                  <h3>Mathematical Summation</h3>
                  <p>The core logic of intent projection.</p>
                  <div>
                    <h4>Interaction Vectorization</h4>
                    <p>Each user interaction (message, action) is converted into a vector (V₁, V₂, V₃...), creating a time-series sequence representing their journey through the semantic space.</p>
                    <code>Interactions -> [V₁, V₂, V₃...]</code>
                  </div>
                  <div>
                    <h4>Intent Projection (Regression)</h4>
                    <p>The tool applies a regression function (f) to the sequence of vectors to predict the most probable next vector (Vₙ₊₁), effectively anticipating the user's next logical need or question.</p>
                    <code>ƒ(V₁, V₂...Vₙ) -&gt; Vₙ₊₁</code>
                  </div>
              </div>
          </div>
        </div>
      </main>
    </div>
  );
}
