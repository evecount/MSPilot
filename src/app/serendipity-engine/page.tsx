'use client';

import React, { useState, useEffect } from 'react';
import { serendipityEngine, type SerendipityEngineOutput } from '@/ai/flows/serendipity-engine';
import { AppSidebar } from '@/components/app-sidebar';
import { saveAlgorithm } from './actions';
import type { AlgorithmicSolution } from '@/lib/types';

export default function SerendipityEnginePage() {
    const [result, setResult] = useState<SerendipityEngineOutput | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [history, setHistory] = useState<any>(null);

    const fetchHistory = () => {
        if (typeof window !== 'undefined') {
            const allHistory: any = {};
            const keys = [
                'contextualUnderstandingHistory',
                'comparativeAnalysisHistory',
                'creativeSynthesisHistory',
                'adaptiveAnticipationHistory',
                'emergentInquiryHistory',
            ];
            keys.forEach(key => {
                const data = localStorage.getItem(key);
                if (data) {
                    allHistory[key] = JSON.parse(data);
                }
            });
            setHistory(allHistory);
        }
    };
    
    useEffect(() => {
        fetchHistory();
    }, []);

    const handleCompile = async () => {
        if (!history || Object.keys(history).length === 0) {
            alert("No History Found. Please interact with the other tools first to build up a history.");
            return;
        }

        setIsLoading(true);
        setResult(null);

        try {
            const input = { history: JSON.stringify(history, null, 2) };
            const synthesizedAlgorithm = await serendipityEngine(input);
            
            const newSolution: AlgorithmicSolution = {
                id: new Date().toISOString(),
                problemId: synthesizedAlgorithm.problemId,
                title: synthesizedAlgorithm.title,
                timestamp: new Date().toLocaleString(),
                synthesizedAlgorithm,
                sourceHistory: history,
            };

            await saveAlgorithm(newSolution);
            
            setResult(synthesizedAlgorithm);
            alert("Algorithm Synthesized & Saved! A new NP-hard solution has been recorded.");
        } catch (error) {
            console.error(error);
            alert('Synthesis Failed. Could not generate an algorithm from the current history. Try exploring other tools a bit more!');
        } finally {
            setIsLoading(false);
        }
    };
    
    const hasHistory = history && Object.keys(history).length > 0;

  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Serendipity Engine</h1>
        <p>
            This is the culmination of your journey: a compiler that analyzes your entire interaction history across all tools to synthesize a new, emergent algorithm.
        </p>
        <div style={{ border: '2px solid #000', padding: '1rem', margin: '1rem 0' }}>
            <p><strong>Core Principle:</strong> The algorithm of intention: The most profound discoveries are often made when we are not looking for anything in particular. This is the institutionalized "Aha!" moment.</p>
            <p><strong>Cognitive Architecture:</strong> Constrained Randomness: The system identifies a geometrically distant but minimally related concept, maximizing leverage from minimal contact. <code>argmax(d(c_ref, c_prop)) such that cos(theta) > epsilon</code></p>
        </div>

        <div style={{ border: '2px solid #000', padding: '1rem', margin: '1rem 0' }}>
            <h2>Algorithm Compiler</h2>
            <p>
                Your interactions across the various tools are collected here. Run the compiler to discover the unique algorithm you've been building.
            </p>
            <button onClick={handleCompile} disabled={isLoading || !hasHistory} style={{width: '100%', margin: '1rem 0'}}>
                {isLoading ? "Compiling Your Journey..." : "Synthesize & Save Algorithm"}
            </button>
            {!hasHistory && !isLoading && (
                    <p>No interaction history found. Explore the other tools to begin.</p>
            )}
        </div>
          
          {result && (
            <div style={{ border: '2px solid #000', padding: '1rem', margin: '1rem 0' }}>
                <h2>Problem #{result.problemId}: {result.title}</h2>
                <p>{result.description}</p>
                <hr />
                <h3>Mathematical Summation</h3>
                {result.summation.map((step, index) => {
                    return (
                        <div key={index} style={{margin: '1rem 0'}}>
                            <h4>{step.title}</h4>
                            <p>{step.description}</p>
                            <code>{step.formula}</code>
                        </div>
                    )
                })}
            </div>
          )}

           {history && (
            <div style={{ border: '2px solid #000', padding: '1rem', margin: '1rem 0' }}>
                <h3>Interaction History (JSON)</h3>
                <p>The raw data being fed into the compiler.</p>
                <pre style={{backgroundColor: '#111', color: '#f0f0f0', padding: '1rem', maxHeight: '300px', overflow: 'auto'}}>
                    {JSON.stringify(history, null, 2)}
                </pre>
            </div>
           )}
      </main>
    </div>
  );
}
