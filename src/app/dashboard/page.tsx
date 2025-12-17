
'use client';

import Link from 'next/link'
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Loader2 } from 'lucide-react'
import { spontaneousConversation, type SpontaneousConversationOutput } from '@/ai/flows/spontaneous-conversation';
import { AppSidebar } from '@/components/app-sidebar';
import { saveAlgorithm } from '@/app/serendipity-engine/actions';
import type { AlgorithmicSolution, SynthesizedAlgorithm } from '@/lib/types';
import { proposeSummation, type ProposeSummationOutput } from '@/ai/flows/propose-summation';


const caseStudyTopics = [
    "Travel (Airbnb): How can we create a personalized booking experience that matches a user's vague desires with specific, relevant listings and activities?",
    "Logistics (DHL): How can we design the most efficient delivery routes to minimize travel distance and time while ensuring timely delivery for all customers?",
    "Retail: How can we predict which products a customer is likely to buy next based on their past purchase history and browsing behavior?",
    "Real Estate: How can we identify undervalued neighborhoods that are poised for gentrification and growth by analyzing city data?",
    "Finance: How can we determine the true value of a company by assessing its intangible assets like brand strength and market perception?"
];

type ConversationMessage = {
  role: 'user' | 'bot';
  content: string;
};

type ActiveConversation = {
  id: string; 
  topic: string;
  messages: ConversationMessage[];
};

export default function DashboardPage() {
    const [activeConversation, setActiveConversation] = useState<ActiveConversation | null>(null);
    const [message, setMessage] = useState('');
    const [isStartingConversation, setIsStartingConversation] = useState(false);
    const [isSendingMessage, setIsSendingMessage] = useState(false);
    const [spinningContent, setSpinningContent] = useState('Click to Start');
    const [isSpinning, setIsSpinning] = useState(false);
    const spinInterval = useRef<NodeJS.Timeout | null>(null);
    
    const [synthesizedSolution, setSynthesizedSolution] = useState<AlgorithmicSolution | null>(null);
    const [humanLedTitle, setHumanLedTitle] = useState('');
    const [humanLedDescription, setHumanLedDescription] = useState('');
    const [isProposing, setIsProposing] = useState(false);

    const [conversationHistory, setConversationHistory] = useState<ActiveConversation[]>([]);
    const [isHistoryOpen, setIsHistoryOpen] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Load history from local storage on initial render
    useEffect(() => {
        try {
            const storedHistory = localStorage.getItem('msPilotConversationHistory');
            if (storedHistory) {
                setConversationHistory(JSON.parse(storedHistory));
            }
        } catch (error) {
            console.error("Failed to parse conversation history:", error);
            localStorage.removeItem('msPilotConversationHistory');
        }
    }, []);

    // Function to save history to local storage
    const saveHistory = (history: ActiveConversation[]) => {
        setConversationHistory(history);
        localStorage.setItem('msPilotConversationHistory', JSON.stringify(history));
    };
    
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(() => {
        scrollToBottom()
    }, [activeConversation?.messages, isSendingMessage]);

    const spinnerTopics = [
        ...caseStudyTopics
    ];
    
    const handleProposeSummation = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!humanLedTitle || !humanLedDescription) {
            alert('Please fill out the problem name and description first.');
            return;
        }
        setIsProposing(true);
        setSynthesizedSolution(null);
        setActiveConversation(null);
        try {
            const result = await proposeSummation({ title: humanLedTitle, description: humanLedDescription });
            
            const synthesizedAlgorithm: SynthesizedAlgorithm = {
                problemId: result.problemId,
                title: result.title,
                description: result.description,
                summation: result.summation,
            };
            const newSolution: AlgorithmicSolution = {
                id: new Date().toISOString(),
                problemId: result.problemId,
                title: result.title,
                timestamp: new Date().toLocaleString(),
                synthesizedAlgorithm,
                sourceHistory: { 
                    manualCreation: true,
                    title: humanLedTitle,
                    description: humanLedDescription 
                },
            };

            const saveResult = await saveAlgorithm(newSolution);
            if (saveResult.success && saveResult.solution) {
                setSynthesizedSolution(saveResult.solution);
                setHumanLedTitle('');
                setHumanLedDescription('');
            } else {
                 throw new Error(saveResult.message || 'Failed to save algorithm.');
            }

        } catch (error) {
            console.error('Failed to propose summation:', error);
            alert(`Error: ${error instanceof Error ? error.message : "An unknown error occurred."}`);
        } finally {
            setIsProposing(false);
        }
    };


    const stopSpinningAndStartConversation = useCallback(async (finalTopic: string) => {
        setIsSpinning(false);
        if (spinInterval.current) {
            clearInterval(spinInterval.current);
            spinInterval.current = null;
        }

        setIsStartingConversation(true);
        setActiveConversation(null); 
        setSynthesizedSolution(null);

        try {
            const output: SpontaneousConversationOutput = await spontaneousConversation({ topic: finalTopic });
            const newConversation: ActiveConversation = {
                id: new Date().toISOString(),
                topic: finalTopic,
                messages: [{ role: 'bot', content: output.openingLine }],
            };
            setActiveConversation(newConversation);
            const currentHistory = JSON.parse(localStorage.getItem('msPilotConversationHistory') || '[]');
            saveHistory([newConversation, ...currentHistory]);

        } catch (error) {
            console.error(error);
            alert("An error occurred. Failed to start a new conversation. Please try again.");
        } finally {
            setIsStartingConversation(false);
        }
    }, []);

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
        if (isStartingConversation || isSendingMessage || isProposing) return;

        if (isSpinning) {
            stopSpinningAndStartConversation(spinningContent);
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
        const updatedConversation: ActiveConversation = {
            ...activeConversation,
            messages: [...activeConversation.messages, userMessage],
        };

        // This state update is crucial for the UI to show the user's message immediately.
        setActiveConversation(updatedConversation);
        
        // This updates the main history list in state and local storage.
        const updatedHistory = conversationHistory.map(conv => conv.id === updatedConversation.id ? updatedConversation : conv);
        saveHistory(updatedHistory);
        
        setMessage('');
        setIsSendingMessage(true);
        setSynthesizedSolution(null);

        try {
            // CRITICAL FIX: Use the 'userMessage.content' directly, which is guaranteed to be correct.
            // Do not rely on the 'activeConversation' state variable here as it may not have updated yet.
            const result = await proposeSummation({
              title: updatedConversation.topic,
              description: userMessage.content,
            });

             const synthesizedAlgorithm: SynthesizedAlgorithm = {
                problemId: result.problemId,
                title: result.title,
                description: result.description,
                summation: result.summation,
            };
            
            const newSolution: AlgorithmicSolution = {
                id: new Date().toISOString(),
                problemId: synthesizedAlgorithm.problemId,
                title: synthesizedAlgorithm.title,
                timestamp: new Date().toLocaleString(),
                synthesizedAlgorithm,
                // CRITICAL FIX: Pass the fully updated conversation history to be saved.
                sourceHistory: {
                    topic: updatedConversation.topic,
                    messages: updatedConversation.messages,
                },
            };

            const saveResult = await saveAlgorithm(newSolution);
            if (saveResult.success && saveResult.solution) {
                setSynthesizedSolution(saveResult.solution);
                setActiveConversation(null); // Clear conversation on success to show the result
            } else {
                 throw new Error(saveResult.message || 'Failed to save algorithm.');
            }

        } catch (error) {
            console.error('Failed to synthesize from conversation:', error);
            const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
            alert(`Synthesis Failed: ${errorMessage}\n\nYour conversation progress has been saved. You can try again from the history view.`);
            // Don't clear the conversation on error, so user can retry
            setActiveConversation(prev => prev ? {...prev } : null);
        } finally {
            setIsSendingMessage(false);
        }
    };

    const loadConversationFromHistory = (conversation: ActiveConversation) => {
        setActiveConversation(conversation);
        setSynthesizedSolution(null);
        setIsHistoryOpen(false);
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
              <h3>Co-Creation: Synthesize from Ambiguity</h3>
              <p>
                This is an inductive process. Start with a vague problem. Provide a single, intuitive response. The AI will synthesize an entirely new algorithm from these two disparate, unknown points. This is about creative discovery.
              </p>
                <p>These five case studies are well-known problems. The goal is to see how the solution to one (e.g., logistics) can be algorithmically mapped to another (e.g., travel).</p>
              <div style={{ padding: '2rem 0', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                  <button
                      onClick={handleSpinClick}
                      disabled={isStartingConversation || isSendingMessage || isProposing}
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
                  <div>
                    <button onClick={() => setIsHistoryOpen(true)} disabled={conversationHistory.length === 0}>
                        View History ({conversationHistory.length})
                    </button>
                   </div>
              </div>
            </div>

            {isHistoryOpen && (
                <div style={{ border: '2px solid #000', padding: '1rem', marginTop: '1rem', background: '#fff' }}>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                        <h3>Conversation History</h3>
                        <button onClick={() => setIsHistoryOpen(false)}>Close</button>
                    </div>
                     {conversationHistory.map(conv => (
                        <div key={conv.id} style={{border: '1px solid #ccc', padding: '0.5rem', margin: '0.5rem 0', cursor: 'pointer'}} onClick={() => loadConversationFromHistory(conv)}>
                            <p style={{fontWeight: 'bold', margin: 0}}>{conv.topic}</p>
                            <p style={{fontSize: '0.8em', margin: 0}}>Last updated: {new Date(conv.id).toLocaleString()}</p>
                        </div>
                     ))}
                </div>
            )}

            {activeConversation && !synthesizedSolution && (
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
                          placeholder={isSendingMessage ? "Synthesizing your response..." : "Type your response..."}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          style={{ flex: 1, backgroundColor: '#222', color: '#f0f0f0', border: '2px solid #f0f0f0' }}
                          disabled={isSendingMessage || activeConversation.messages.some(m => m.role === 'user')}
                      />
                      <button type="submit" style={{backgroundColor: '#f0f0f0', color: '#000', border: '2px solid #f0f0f0'}} disabled={isSendingMessage || activeConversation.messages.some(m => m.role === 'user')}>
                        {isSendingMessage ? <Loader2 className="animate-spin" /> : 'Send & Synthesize'}
                      </button>
                  </form>
              </div>
            )}
          </div>

          <div style={{ border: '2px solid #f0f0f0', padding: '1rem' }}>
              <h3>Led Creation: Propose from Definition</h3>
              <p>This is a deductive process. Clearly define your problem. The AI will analyze it and propose a step-by-step mathematical summation to solve it. This is about structured deconstruction.</p>
              
              <form onSubmit={handleProposeSummation}>
                <div style={{marginBottom: '1rem'}}>
                    <label>Problem Name</label>
                    <input 
                        type="text" 
                        name="algorithmTitle" 
                        placeholder="e.g., Predicting Blackjack Outcomes" 
                        style={{width: '100%'}}
                        value={humanLedTitle}
                        onChange={(e) => setHumanLedTitle(e.target.value)}
                    />
                </div>
                 <div style={{marginBottom: '1rem'}}>
                    <label>What problem are you trying to solve?</label>
                    <textarea 
                        name="algorithmDescription" 
                        placeholder="e.g., 'Analyze card counting strategies to determine the optimal moment to increase a bet based on deck composition.'" 
                        style={{width: '100%'}} 
                        value={humanLedDescription}
                        onChange={(e) => setHumanLedDescription(e.target.value)}
                    />
                </div>
                <button type="submit" disabled={isProposing || isSendingMessage} style={{width: '100%'}}>
                    {isProposing ? <><Loader2 className="animate-spin" /> Proposing...</> : 'Propose Summation'}
                </button>
              </form>
          </div>
        </div>
          
        {synthesizedSolution && (
            <div style={{ border: '2px solid #000', padding: '1rem', margin: '2rem 0', backgroundColor: '#d4edda' }}>
                <h2>Algorithm Created Successfully!</h2>
                <h3>Problem #{synthesizedSolution.problemId}: {synthesizedSolution.title}</h3>
                <p>{synthesizedSolution.synthesizedAlgorithm.description}</p>
                <hr />
                <h3>Mathematical Summation</h3>
                {synthesizedSolution.synthesizedAlgorithm.summation.map((step, index) => {
                    return (
                        <div key={index} style={{margin: '1rem 0', border: '2px solid #ccc', padding: '1rem'}}>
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

    