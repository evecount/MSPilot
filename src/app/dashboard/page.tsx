
'use client';

import Link from 'next/link'
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Loader2 } from 'lucide-react'
import { spontaneousConversation, type SpontaneousConversationOutput } from '@/ai/flows/spontaneous-conversation';
import { continueConversation, type ContinueConversationOutput, type ConversationMessage } from '@/ai/flows/continue-conversation';
import { AppSidebar } from '@/components/app-sidebar';
import { saveAlgorithm } from '@/app/serendipity-engine/actions';
import type { AlgorithmicSolution, SummationStep } from '@/lib/types';
import { classifyAlgorithmStep } from '@/ai/flows/classify-algorithm-step';
import { serendipityEngine, type SerendipityEngineOutput } from '@/ai/flows/serendipity-engine';
import allSolutions from '@/lib/algorithmic-solutions.json';


const features = [
  {
    title: 'Contextual Understanding',
    href: '/contextual-understanding',
    description: 'Decompose language to understand its emotional and intellectual nuances.'
  },
  {
    title: 'Comparative Analysis',
    href: '/comparative-analysis',
    description: 'Measure the semantic "distance" between two concepts to reveal hidden relationships.'
  },
   {
    title: 'Paradoxical Inquiry',
    href: '/paradoxical-inquiry',
    description: 'Deconstruct a concept to find the opposing ideas held within it.'
  },
  {
    title: 'Adaptive Anticipation',
    href: '/adaptive-anticipation',
    description: 'Foresee user requirements based on interaction history.'
  },
  {
    title: 'Creative Synthesis',
    href: '/creative-synthesis',
    description: 'Combine distinct concepts to generate novel ideas, artwork, or stories.'
  },
  {
    title: 'Emergent Inquiry',
    href: '/emergent-inquiry',
    description: 'Provide a topic and let the AI ask questions to build a knowledge base together.'
  },
  {
    title: 'Serendipity Engine',
    href: '/serendipity-engine',
    description: 'The institutionalized "Aha!" moment. A completed algorithm born from collaboration.'
  },
  {
    title: 'Dimensional Analysis',
    href: '/dimensional-analysis',
    description: 'Map concepts to a high-dimensional space where distance and direction define meaning.'
  }
];

const staticTopics = [
  "What is the underlying connection between all of mathematics? (Langlands Program)",
  "How does turbulence in air and water really work? (Navier-Stokes Equation)",
  "Is there a mathematical 'Theory of Everything'? (Yang-Mills and Mass Gap)",
  "What's the fastest way to solve any 'find the answer' problem? (P vs NP)",
  "How do prime numbers hide their patterns? (Riemann Hypothesis)",
  "Can every shape be simplified into a sphere? (Poincaré Conjecture)",
  "What are the secret rules governing random systems? (Birch and Swinnerton-Dyer Conjecture)",
  "Is there a universal pattern connecting number theory and geometry? (Hodge Conjecture)",
  "The nature of consciousness.",
  "The balance between tradition and progress.",
  "The meaning of a 'good life'.",
  "The relationship between art and society.",
  "The ethics of artificial intelligence.",
];

type ActiveConversation = {
  topic: string;
  messages: ConversationMessage[];
};

type ManualStep = {
    title: string;
    description: string;
    formula: string;
};

export default function DashboardPage() {
    const [activeConversation, setActiveConversation] = useState<ActiveConversation | null>(null);
    const [message, setMessage] = useState('');
    const [isStartingConversation, setIsStartingConversation] = useState(false);
    const [isSendingMessage, setIsSendingMessage] = useState(false);
    const [spinningContent, setSpinningContent] = useState('Click to Start');
    const [isSpinning, setIsSpinning] = useState(false);
    const spinInterval = useRef<NodeJS.Timeout | null>(null);

    const [showExample, setShowExample] = useState(false);
    const [manualSteps, setManualSteps] = useState<ManualStep[]>([]);

    // Combine static and dynamic topics for the spinner
    const spinnerTopics = [
        ...staticTopics,
        ...allSolutions.map(s => `Problem #${s.problemId}: ${s.title}`)
    ];
    
    const addManualStep = () => {
        setManualSteps([...manualSteps, { title: '', description: '', formula: ''}]);
    };

    const handleManualStepChange = (index: number, field: keyof ManualStep, value: string) => {
        const newSteps = [...manualSteps];
        newSteps[index][field] = value;
        setManualSteps(newSteps);
    };

    const handleSaveAlgorithm = async (e: React.FormEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const algorithmTitle = (form.querySelector('input[name="algorithmTitle"]') as HTMLInputElement)?.value;
        const algorithmDescription = (form.querySelector('textarea[name="algorithmDescription"]') as HTMLTextAreaElement)?.value;

        if (!algorithmTitle || !algorithmDescription || manualSteps.some(step => !step.title || !step.description || !step.formula)) {
            alert('Please fill out all fields for the algorithm before saving.');
            return;
        }

        setIsSendingMessage(true);
        try {
            // Use Promise.all to classify all steps in parallel
            const classifiedSteps: SummationStep[] = await Promise.all(
                manualSteps.map(async (step) => {
                    const classification = await classifyAlgorithmStep({
                        title: step.title,
                        description: step.description,
                        formula: step.formula
                    });
                    return {
                        ...step,
                        icon: classification.icon,
                    };
                })
            );

            const newSolution: AlgorithmicSolution = {
                id: new Date().toISOString(),
                problemId: Math.floor(Math.random() * 1000) + 1,
                title: algorithmTitle,
                timestamp: new Date().toLocaleString(),
                synthesizedAlgorithm: {
                    problemId: Math.floor(Math.random() * 1000) + 1,
                    title: algorithmTitle,
                    description: algorithmDescription,
                    summation: classifiedSteps,
                },
                sourceHistory: { manualCreation: true, steps: manualSteps },
            };

            const result = await saveAlgorithm(newSolution);
            if (result.success) {
                alert('Algorithm saved successfully!');
                setManualSteps([]);
                form.reset();
            } else {
                 throw new Error(result.message || 'Failed to save algorithm.');
            }

        } catch (error) {
            console.error('Failed to save algorithm:', error);
            alert(`Error: ${error instanceof Error ? error.message : "An unknown error occurred."}`);
        } finally {
            setIsSendingMessage(false);
        }
    };


    const stopSpinningAndStartConversation = useCallback(async () => {
        setIsSpinning(false);
        if (spinInterval.current) {
            clearInterval(spinInterval.current);
            spinInterval.current = null;
        }

        const finalTopic = spinningContent;
        setIsStartingConversation(true);
        setActiveConversation(null); // Clear previous conversation

        try {
            const output: SpontaneousConversationOutput = await spontaneousConversation({ topic: finalTopic });
            setActiveConversation({
                topic: finalTopic,
                messages: [{ role: 'bot', content: output.openingLine }],
            });
        } catch (error) {
            console.error(error);
            alert("An error occurred. Failed to start a new conversation. Please try again.");
        } finally {
            setIsStartingConversation(false);
        }
    }, [spinningContent]);

    const startSpinning = () => {
        setIsSpinning(true);
        setActiveConversation(null); // Clear active conversation when starting a new spin
        
        spinInterval.current = setInterval(() => {
            const randomTopic = spinnerTopics[Math.floor(Math.random() * spinnerTopics.length)];
            setSpinningContent(randomTopic);
        }, 150);
    };

    const handleSpinClick = () => {
        if (isStartingConversation || isSendingMessage) return;

        if (isSpinning) {
            stopSpinningAndStartConversation();
        } else {
            startSpinning();
        }
    };
    
    useEffect(() => {
      return () => {
        if (spinInterval.current) {
          clearInterval(spinInterval.current);
        }
      }
    }, []);


    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim() || !activeConversation || isSendingMessage) return;

        const userMessage: ConversationMessage = { role: 'user', content: message };
        const newHistory = [...activeConversation.messages, userMessage];

        setActiveConversation(prev => prev ? { ...prev, messages: newHistory } : null);
        setMessage('');
        setIsSendingMessage(true);

        try {
            const output: ContinueConversationOutput = await continueConversation({
                topic: activeConversation.topic,
                history: newHistory,
            });

            const botMessage: ConversationMessage = { role: 'bot', content: output.response };
            setActiveConversation(prev => prev ? { ...prev, messages: [...newHistory, botMessage] } : null);

        } catch (error) {
            console.error("Error continuing conversation:", error);
            const errorMessage: ConversationMessage = { role: 'bot', content: "I'm sorry, I encountered an error. Could you try rephrasing that?" };
             setActiveConversation(prev => prev ? { ...prev, messages: [...newHistory, errorMessage] } : null);
        } finally {
            setIsSendingMessage(false);
        }
    };

    const handleSynthesizeFromConversation = async () => {
        if (!activeConversation || activeConversation.messages.length < 2) {
            alert("Please have a conversation first before synthesizing.");
            return;
        }

        setIsSendingMessage(true);
        try {
            const history = {
                topic: activeConversation.topic,
                messages: activeConversation.messages,
            };

            const synthesizedAlgorithm = await serendipityEngine({ history: JSON.stringify(history) });

             const newSolution: AlgorithmicSolution = {
                id: new Date().toISOString(),
                problemId: synthesizedAlgorithm.problemId,
                title: synthesizedAlgorithm.title,
                timestamp: new Date().toLocaleString(),
                synthesizedAlgorithm,
                sourceHistory: history,
            };

            const result = await saveAlgorithm(newSolution);
            if (result.success) {
                alert(`Algorithm "${synthesizedAlgorithm.title}" synthesized and saved!`);
                // Optionally clear conversation
                setActiveConversation(null);
            } else {
                 throw new Error(result.message || 'Failed to save algorithm.');
            }

        } catch (error) {
            console.error('Failed to synthesize from conversation:', error);
            alert(`Synthesis Failed: ${error instanceof Error ? error.message : "An unknown error occurred."}`);
        } finally {
            setIsSendingMessage(false);
        }
    };
    
    const getSpinnerButtonContent = () => {
        if (isStartingConversation) {
            return <Loader2 className="animate-spin" />;
        }
        if (isSpinning) {
            return spinningContent;
        }
        return "Click to Start";
    };

  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>MS Pilot: Deconstructing Complexity</h1>
        
        <div className="brutalist-grid brutalist-grid-2-col">
          <div>
            <div style={{ border: '2px solid #f0f0f0', padding: '1rem' }}>
              <h3>Co-Creation with AI</h3>
              <p>
                This is not a simple chatbot. Every conversation is a collaboration where you teach the AI how to think about a new problem. Your dialogue builds a new algorithm.
              </p>
              <p>
                Spin the wheel to begin. Let's build your algorithm together.
              </p>
              <div style={{ padding: '2rem 0', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                  <button
                      onClick={handleSpinClick}
                      disabled={isStartingConversation || isSendingMessage}
                      style={{
                          height: '150px',
                          width: '150px',
                          borderRadius: '50%',
                          border: '2px outset #f0f0f0',
                          backgroundColor: '#000',
                          color: '#f0f0f0',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          textAlign: 'center',
                          padding: '1em',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                      }}
                  >
                     {getSpinnerButtonContent()}
                  </button>
              </div>
            </div>

            {activeConversation && (
              <div style={{ border: '2px solid #f0f0f0', padding: '1rem', marginTop: '1rem', backgroundColor: '#000', color: '#f0f0f0' }}>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #f0f0f0', paddingBottom: '0.5rem'}}>
                    <h3>Topic: {activeConversation.topic}</h3>
                    <button 
                        onClick={handleSynthesizeFromConversation}
                        disabled={isSendingMessage}
                        style={{backgroundColor: '#f0f0f0', color: '#000'}}
                    >
                        Synthesize Algorithm
                    </button>
                  </div>
                  <p>Let's explore this idea together to find and solve a problem.</p>
                  <div style={{ height: '400px', overflowY: 'auto', border: '2px solid #f0f0f0', padding: '0.5rem', marginBottom: '1rem', backgroundColor: '#111' }}>
                      {activeConversation.messages.map((msg, index) => (
                          <div key={index} style={{ marginBottom: '1rem', clear: 'both', overflow: 'auto' }}>
                              <div style={{
                                  padding: '0.5rem 1rem',
                                  border: '2px solid #444',
                                  borderRadius: '5px',
                                  backgroundColor: msg.role === 'user' ? '#222' : '#333',
                                  float: msg.role === 'user' ? 'right' : 'left',
                                  maxWidth: '80%',
                              }}>
                                  <p style={{ margin: 0 }}><strong>{msg.role}:</strong> {msg.content}</p>
                              </div>
                          </div>
                      ))}
                      {isSendingMessage && !activeConversation.messages.some(m=>m.role==='user') &&(
                           <div style={{ marginBottom: '1rem', clear: 'both', overflow: 'auto' }}>
                              <div style={{
                                  padding: '0.5rem 1rem',
                                  border: '2px solid #444',
                                  borderRadius: '5px',
                                  backgroundColor: '#333',
                                  float: 'left',
                                  maxWidth: '80%',
                                  display: 'flex',
                                  alignItems: 'center',
                              }}>
                                  <Loader2 className="animate-spin" style={{marginRight: '0.5rem'}} /> Thinking...
                              </div>
                          </div>
                      )}
                  </div>
                  <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '0.5rem' }}>
                      <input
                          type="text"
                          placeholder="Type your response..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          style={{ flex: 1, backgroundColor: '#222', color: '#f0f0f0', border: '2px solid #f0f0f0' }}
                          disabled={isSendingMessage}
                      />
                      <button type="submit" style={{backgroundColor: '#f0f0f0', color: '#000', border: '2px solid #f0f0f0'}} disabled={isSendingMessage}>Send</button>
                  </form>
              </div>
            )}
          </div>

          <div style={{ border: '2px solid #f0f0f0', padding: '1rem' }}>
              <h3>Design Manually: Human-Led Creation</h3>
              <p>Architect an algorithm from scratch by defining its purpose and composing its core mathematical steps.</p>
              
              <form onSubmit={handleSaveAlgorithm}>
                <div style={{marginBottom: '1rem'}}>
                    <label>Algorithm Title</label>
                    <input type="text" name="algorithmTitle" placeholder="e.g., Dynamic Route Optimization" style={{width: '100%'}}/>
                </div>
                 <div style={{marginBottom: '1rem'}}>
                    <label>Description</label>
                    <textarea name="algorithmDescription" placeholder="A one-sentence summary of what this algorithm does." style={{width: '100%'}} />
                </div>
                
                <h4>Mathematical Summation</h4>
                {manualSteps.map((step, index) => (
                    <div key={index} style={{ border: '2px solid #ddd', padding: '1rem', marginBottom: '1rem' }}>
                        <p>Step {index + 1}</p>
                        <input value={step.title} onChange={(e) => handleManualStepChange(index, 'title', e.target.value)} type="text" placeholder="Step Title (e.g., Scalar Interaction)" style={{marginBottom: '0.5rem', width: '100%'}} />
                        <textarea value={step.description} onChange={(e) => handleManualStepChange(index, 'description', e.target.value)} placeholder="Step Description" style={{marginBottom: '0.5rem', minHeight: '60px', width: '100%'}} />
                        <input value={step.formula} onChange={(e) => handleManualStepChange(index, 'formula', e.target.value)} type="text" placeholder="Formula (e.g., Σ(c₁...cₙ) -> Cluster)" style={{width: '100%'}}/>
                    </div>
                ))}
                
                <button type="button" onClick={addManualStep} style={{marginRight: '1rem'}}>+ Add Step</button>
                <button type="submit" disabled={isSendingMessage}>
                    {isSendingMessage ? 'Saving...' : 'Save Algorithm'}
                </button>
              </form>

              <button onClick={() => setShowExample(!showExample)} style={{width: '100%', marginTop: '2rem'}}>
                {showExample ? 'Hide' : 'Show'} Example: Dynamic Route Optimization
              </button>

              {showExample && (
                <div style={{ border: '2px solid #ccc', padding: '1rem', marginTop: '1rem' }}>
                    <p>This is an example of what we can build. This algorithm designs efficient delivery routes by combining our core modes of reasoning.</p>
                    <h4>Dynamic Route Optimization</h4>
                    <p>For companies like DHL, this algorithm minimizes travel distance and time while ensuring timely deliveries.</p>
                    
                    <h5>Mathematical Summation</h5>
                    <ul>
                        <li>
                            <h6>Scalar Interaction (Clustering)</h6>
                            <p>Group delivery points into geographically dense clusters based on their vector proximity.</p>
                            <code>Σ(c₁...cₙ) -> Cluster</code>
                        </li>
                        <li>
                            <h6>Relational Comparison (Pathfinding)</h6>
                            <p>Within each cluster, solve the "Traveling Salesman Problem" by finding the shortest path connecting all points.</p>
                            <code>minimize Σ ||pᵢ₊₁ - pᵢ||</code>
                        </li>
                        <li>
                            <h6>Adaptive Anticipation (Forecasting)</h6>
                            <p>Project future traffic patterns and potential delays based on real-time data for predictive re-routing.</p>
                            <code>ƒ(V_traffic) -> V_future</code>
                        </li>
                        <li>
                            <h6>Creative Synthesis (Scheduling)</h6>
                            <p>Synthesize all data—clusters, paths, and predictions—into a single, optimized master schedule.</p>
                            <code>blend(clusters, paths, ƒ(V)) -> Schedule</code>
                        </li>
                    </ul>
                </div>
              )}
          </div>
        </div>
          
        <div style={{ border: '2px solid #f0f0f0', padding: '1rem', marginTop: '1rem' }}>
          <h3>How to Use MS Pilot</h3>
          <p>Each tool is a step in the process of algorithmic reasoning. Explore them to deconstruct problems and synthesize solutions.</p>
          <div className="brutalist-grid brutalist-grid-3-col">
            {features.map((feature) => (
              <div key={feature.title} style={{ border: '2px solid #f0f0f0', padding: '1rem' }}>
                <h4><Link href={feature.href}>{feature.title}</Link></h4>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div style={{ border: '2px solid #f0f0f0', padding: '1rem', marginTop: '1rem' }}>
            <h3>Read the White Paper</h3>
            <p>Explore the core philosophy behind MS Pilot and the creation of algorithms through vector concepts.</p>
            <Link href="/whitepaper">
                <button>Read Now</button>
            </Link>
        </div>
      </main>
    </div>
  )
}
