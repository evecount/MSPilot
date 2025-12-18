
'use client';

import { useState, useEffect } from 'react';
import { AppSidebar } from "@/components/AppSidebar";
import type { AlgorithmicSolution } from '@/lib/types';
import Link from 'next/link';

export default function SerendipityEnginePage() {
  const [solutions, setSolutions] = useState<AlgorithmicSolution[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [attribution, setAttribution] = useState('');

  useEffect(() => {
    // This component now loads data from localStorage, which is synchronous.
    // The effect will only run once on the client-side.
    try {
      const storedSolutions = localStorage.getItem('serendipityEngineHistory');
      if (storedSolutions) {
        setSolutions(JSON.parse(storedSolutions));
      }
    } catch (error) {
      console.error("Failed to parse solutions from localStorage:", error);
      alert("There was an error loading your session history.");
    }
    setIsLoading(false);
  }, []);
  
  const clearHistory = () => {
    localStorage.removeItem('serendipityEngineHistory');
    setSolutions([]);
    alert("Your session's algorithm archive has been cleared.");
  }


  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Serendipity Engine: Session Algorithm Archive</h1>
        
        <div className="card" style={{border: '2px solid red', backgroundColor: 'hsl(var(--destructive) / 0.1)'}}>
            <h3>Important Notice: Your Work is Not Saved</h3>
            <p>
                As an open-source exploration, this platform **does not save your data to a server**. All algorithms you create are only stored in your browser for your current session.
            </p>
            <p>
                To permanently save your work, you **must take a screenshot** of the synthesized algorithm. If you close your browser or clear your cache, this history will be lost.
            </p>
        </div>

        <div className="card" style={{marginTop: '1.5rem'}}>
            <label htmlFor="attribution">Add Your Attribution (e.g., Name or LinkedIn URL)</label>
            <input
                id="attribution"
                type="text"
                value={attribution}
                onChange={(e) => setAttribution(e.target.value)}
                placeholder="This is not saved and is for screenshot purposes only."
            />
        </div>

        {solutions.length > 0 && (
            <button onClick={clearHistory} style={{marginTop: '1rem'}}>Clear Session History</button>
        )}

        {isLoading ? (
          <div className="card" style={{marginTop: '1.5rem'}}>
            <p>Loading algorithm archive from your session...</p>
          </div>
        ) : solutions.length > 0 ? (
          <div>
            {solutions.map((solution) => (
              <div key={solution.id} className="card" style={{ margin: '1.5rem 0' }}>
                <h3>#{solution.problemId}: {solution.synthesizedAlgorithm.title}</h3>
                <p><em>Synthesized on: {solution.timestamp}</em></p>
                <div className="card" style={{backgroundColor: 'hsl(var(--muted))', fontSize: '0.9em' }}>
                    <p style={{margin: '0.5rem 0'}}><strong>Proof of Synthesis ID:</strong> <code>{solution.id}</code></p>
                    {attribution && (
                        <p style={{margin: '0.5rem 0'}}><strong>Co-Created By:</strong> {attribution}</p>
                    )}
                    <p style={{margin: 0}}>Please credit MS Pilot when referencing this co-created work.</p>
                </div>
                <hr />
                <h4>Source Insight</h4>
                <div className="card" style={{backgroundColor: 'hsl(var(--background))'}}>
                    <p><strong>Question:</strong> {solution.sourceHistory.topic}</p>
                    <p><strong>Your Answer:</strong> {solution.sourceHistory.messages.find((m: any) => m.role === 'user')?.content}</p>
                </div>
                <h4>Mathematical Summation</h4>
                {solution.synthesizedAlgorithm.summation.map((step, index) => (
                  <div key={index} className="card" style={{margin: '1rem 0', backgroundColor: 'hsl(var(--background))'}}>
                    <h5>{step.title}</h5>
                    <p>{step.description}</p>
                    <code>{step.formula}</code>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <div className="card" style={{marginTop: '1.5rem'}}>
            <h2>No algorithms have been synthesized in this session.</h2>
            <p>
              Go to the <Link href="/dashboard">Dashboard</Link> to start the co-creation process. Engage with the spinner or the form to synthesize your first algorithm.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
