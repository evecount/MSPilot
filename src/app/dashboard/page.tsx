
'use client';

import Link from 'next/link'
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Loader2 } from 'lucide-react'
import { spontaneousConversation, type SpontaneousConversationOutput } from '@/ai/flows/spontaneous-conversation';
import { AppSidebar } from '@/components/app-sidebar';
import { saveAlgorithm } from '@/app/serendipity-engine/actions';
import type { AlgorithmicSolution, SynthesizedAlgorithm } from '@/lib/types';
import { proposeSummation, type ProposeSummationOutput } from '@/ai/flows/propose-summation';
import { serendipityEngine } from '@/ai/flows/serendipity-engine';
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
  "How to design a better coffee cup.",
  "The algorithm of a perfect morning routine.",
  "The secret to a viral video.",
  "How to learn a new skill in a week.",
  "The connection between music and memory.",
  "How to make a city more walkable.",
  "The nature of consciousness.",
  "The balance between tradition and progress.",
  "The meaning of a 'good life'.",
  "The relationship between art and society.",
  "The ethics of artificial intelligence.",
  "What is the underlying connection between all of mathematics? (Langlands Program)",
  "How does turbulence in air and water really work? (Navier-Stokes Equation)",
  "Is there a mathematical 'Theory of Everything'? (Yang-Mills and Mass Gap)",
  "What's the fastest way to solve any 'find the answer' problem? (P vs NP)",
  "How do prime numbers hide their patterns? (Riemann Hypothesis)",
  "Can every shape be simplified into a sphere? (Poincaré Conjecture)",
];

type ConversationMessage = {
  role: 'user' | 'bot';
  content: string;
};

type ActiveConversation = {
  topic: string;
  messages: ConversationMessage[];
  isComplete: boolean;
};

export default function DashboardPage() {
    const [activeConversation, setActiveConversation] = useState<ActiveConversation | null>(null);
    const [message, setMessage] = useState('');
    const [isStartingConversation, setIsStartingConversation] = useState(false);
    const [isSendingMessage, setIsSendingMessage] = useState(false);
    const [spinningContent, setSpinningContent] = useState('Click to Start');
    const [isSpinning, setIsSpinning] = useState(false);
    const spinInterval = useRef<NodeJS.Timeout | null>(null);

    const [humanLedTitle, setHumanLedTitle] = useState('');
    const [humanLedDescription, setHumanLedDescription] = useState('');
    const [proposedSummation, setProposedSummation] = useState<ProposeSummationOutput | null>(null);
    const [isProposing, setIsProposing] = useState(false);
    
    const [synthesizedSolution, setSynthesizedSolution] = useState<AlgorithmicSolution | null>(null);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(() => {
        scrollToBottom()
    }, [activeConversation?.messages, isSendingMessage]);

    const spinnerTopics = [
        ...staticTopics,
        ...allSolutions.map(s => `Problem #${s.problemId}: ${s.title}`)
    ];

    const handleProposeSummation = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!humanLedTitle || !humanLedDescription) {
            alert('Please fill out the problem name and description first.');
            return;
        }
        setIsProposing(true);
        setProposedSummation(null);
        setSynthesizedSolution(null);
        try {
            const result = await proposeSummation({ title: humanLedTitle, description: humanLedDescription });
            setProposedSummation(result);
        } catch (error) {
            console.error('Failed to propose summation:', error);
            alert(`Error: ${error instanceof Error ? error.message : "An unknown error occurred."}`);
        } finally {
            setIsProposing(false);
        }
    };
    

    const handleSaveHumanLedAlgorithm = async () => {
        if (!proposedSummation) {
            alert('Please generate a summation before saving.');
            return;
        }

        setIsSendingMessage(true);
        try {
            const newSolution: AlgorithmicSolution = {
                id: new Date().toISOString(),
                problemId: proposedSummation.problemId,
                title: proposedSummation.title,
                timestamp: new Date().toLocaleString(),
                synthesizedAlgorithm: {
                    problemId: proposedSummation.problemId,
                    title: proposedSummation.title,
                    description: proposedSummation.description,
                    summation: proposedSummation.summation,
                },
                sourceHistory: { 
                    manualCreation: true,
                    title: humanLedTitle,
                    description: humanLedDescription 
                },
            };

            const result = await saveAlgorithm(newSolution);
            if (result.success && result.solution) {
                setSynthesizedSolution(result.solution);
                setHumanLedTitle('');
                setHumanLedDescription('');
                setProposedSummation(null);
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
        setActiveConversation(null); 
        setSynthesizedSolution(null);

        try {
            const output: SpontaneousConversationOutput = await spontaneousConversation({ topic: finalTopic });
            setActiveConversation({
                topic: finalTopic,
                messages: [{ role: 'bot', content: output.openingLine }],
                isComplete: false,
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
        setActiveConversation(null);
        setSynthesizedSolution(null);
        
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
        if (!message.trim() || !activeConversation || isSendingMessage || activeConversation.isComplete) return;

        const userMessage: ConversationMessage = { role: 'user', content: message };
        setActiveConversation(prev => prev ? { ...prev, messages: [...prev.messages, userMessage], isComplete: true } : null);
        setMessage('');
        setIsSendingMessage(true);

        try {
            const currentConversation = {
                topic: activeConversation.topic,
                messages: [...activeConversation.messages, userMessage],
            };

            const synthesizedAlgorithm = await serendipityEngine({ history: JSON.stringify(currentConversation) });

             const newSolution: AlgorithmicSolution = {
                id: new Date().toISOString(),
                problemId: synthesizedAlgorithm.problemId,
                title: synthesizedAlgorithm.title,
                timestamp: new Date().toLocaleString(),
                synthesizedAlgorithm,
                sourceHistory: currentConversation,
            };

            const result = await saveAlgorithm(newSolution);
            if (result.success && result.solution) {
                setSynthesizedSolution(result.solution);
                setActiveConversation(null);
            } else {
                 throw new Error(result.message || 'Failed to save algorithm.');
            }

        } catch (error) {
            console.error('Failed to synthesize from conversation:', error);
            alert(`Synthesis Failed: ${error instanceof Error ? error.message : "An unknown error occurred."}`);
            setActiveConversation(prev => prev ? {...prev, isComplete: false} : null);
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
                Spin the wheel to provide the seed concept. Let's build your own algorithm.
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
                      {isSendingMessage && (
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
                                  <Loader2 className="animate-spin" style={{marginRight: '0.5rem'}} /> Synthesizing...
                              </div>
                          </div>
                      )}
                      <div ref={messagesEndRef} />
                  </div>
                  <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '0.5rem' }}>
                      <input
                          type="text"
                          placeholder={isSendingMessage || activeConversation.isComplete ? "Synthesizing your response..." : "Type your response..."}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          style={{ flex: 1, backgroundColor: '#222', color: '#f0f0f0', border: '2px solid #f0f0f0' }}
                          disabled={isSendingMessage || activeConversation.isComplete}
                      />
                      <button type="submit" style={{backgroundColor: '#f0f0f0', color: '#000', border: '2px solid #f0f0f0'}} disabled={isSendingMessage || activeConversation.isComplete}>
                        {isSendingMessage ? <Loader2 className="animate-spin" /> : 'Send'}
                      </button>
                  </form>
              </div>
            )}
          </div>

          <div style={{ border: '2px solid #f0f0f0', padding: '1rem' }}>
              <h3>Led Creation</h3>
              <p>Architect an algorithm from scratch. Describe the problem, and let the AI propose the mathematical steps to solve it.</p>
              
              <form onSubmit={handleProposeSummation}>
                <div style={{marginBottom: '1rem'}}>
                    <label>Problem Name</label>
                    <input 
                        type="text" 
                        name="algorithmTitle" 
                        placeholder="e.g., Predicting Digital Roulette Patterns" 
                        style={{width: '100%'}}
                        value={humanLedTitle}
                        onChange={(e) => setHumanLedTitle(e.target.value)}
                    />
                </div>
                 <div style={{marginBottom: '1rem'}}>
                    <label>What problem are you trying to solve?</label>
                    <textarea 
                        name="algorithmDescription" 
                        placeholder="e.g., 'Analyze historical spin data to predict the next likely outcome based on pattern cycles.'" 
                        style={{width: '100%'}} 
                        value={humanLedDescription}
                        onChange={(e) => setHumanLedDescription(e.target.value)}
                    />
                </div>
                <button type="submit" disabled={isProposing || isSendingMessage} style={{width: '100%'}}>
                    {isProposing ? 'Proposing Steps...' : 'Propose Summation'}
                </button>
              </form>

              {proposedSummation && (
                  <div style={{marginTop: '1rem'}}>
                      <h4>Proposed Mathematical Summation</h4>
                        {proposedSummation.summation.map((step, index) => (
                            <div key={index} style={{ border: '2px solid #ddd', padding: '1rem', marginBottom: '1rem' }}>
                                <p><strong>Step {index + 1}: {step.title}</strong></p>
                                <p>{step.description}</p>
                                <code>{step.formula}</code>
                            </div>
                        ))}
                      <button onClick={handleSaveHumanLedAlgorithm} disabled={isSendingMessage} style={{width: '100%'}}>
                          {isSendingMessage ? 'Saving...' : 'Save Proposed Algorithm'}
                      </button>
                  </div>
              )}
          </div>
        </div>
          
        {synthesizedSolution && (
            <div style={{ border: '2px solid #000', padding: '1rem', margin: '1rem 0', backgroundColor: '#d4edda' }}>
                <h2>Algorithm Synthesized!</h2>
                <h3>Problem #{synthesizedSolution.synthesizedAlgorithm.problemId}: {synthesizedSolution.synthesizedAlgorithm.title}</h3>
                <p>{synthesizedSolution.synthesizedAlgorithm.description}</p>
                <hr />
                <h3>Mathematical Summation</h3>
                {synthesizedSolution.synthesizedAlgorithm.summation.map((step, index) => {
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

    
