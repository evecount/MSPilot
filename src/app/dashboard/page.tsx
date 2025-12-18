
'use client';

import Link from 'next/link'
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { spontaneousConversation, type SpontaneousConversationOutput } from '@/ai/flows/spontaneous-conversation';
import { AppSidebar } from '@/components/AppSidebar';
import { proposeSummation, type ProposeSummationOutput } from '@/ai/flows/propose-summation';
import spinnerContent from '@/lib/spinner-content.json';
import { useUser, useFirestore } from '@/firebase/provider';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import type { Conversation, SynthesizedAlgorithm, AlgorithmicSolution } from '@/lib/types';
import { CORE_ALGORITHMS } from '@/lib/core-algorithms';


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
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    const [activeConversation, setActiveConversation] = useState<ActiveConversation | null>(null);
    const [message, setMessage] = useState('');
    const [isStartingConversation, setIsStartingConversation] = useState(false);
    const [isSendingMessage, setIsSendingMessage] = useState(false);
    const [spinningContent, setSpinningContent] = useState<{ id: string, topic: string, randomQuestions: string[] }>({ id: '', topic: 'Click to Start', randomQuestions: [] });
    const [isSpinning, setIsSpinning] = useState(false);
    const spinInterval = useRef<NodeJS.Timeout | null>(null);
    
    const [synthesizedSolution, setSynthesizedSolution] = useState<SynthesizedAlgorithm | null>(null);
    const [humanLedTitle, setHumanLedTitle] = useState('');
    const [humanLedDescription, setHumanLedDescription] = useState('');
    const [isProposing, setIsProposing] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(() => {
        scrollToBottom()
    }, [activeConversation?.messages, isSendingMessage]);
    
    const saveToLocalStorage = (solution: AlgorithmicSolution) => {
        try {
            const existingSolutionsRaw = localStorage.getItem('serendipityEngineHistory');
            const existingSolutions: AlgorithmicSolution[] = existingSolutionsRaw ? JSON.parse(existingSolutionsRaw) : [];
            const updatedSolutions = [solution, ...existingSolutions];
            localStorage.setItem('serendipityEngineHistory', JSON.stringify(updatedSolutions));
        } catch (e) {
            console.error("Failed to save to local storage:", e);
        }
    };
    
    const handleProposeSummation = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!humanLedTitle || !humanLedDescription) {
            alert('Please fill out the problem name and description first.');
            return;
        }
        if (!user || !firestore) {
            alert("Anonymous user not ready. Please try again in a moment.");
            return;
        }

        setIsProposing(true);
        setSynthesizedSolution(null);
        setActiveConversation(null);

        try {
            const result: ProposeSummationOutput = await proposeSummation({ title: humanLedTitle, description: humanLedDescription });
            
            const problemId = Date.now();
            const finalSolution: SynthesizedAlgorithm = { ...result, problemId };
            setSynthesizedSolution(finalSolution);

            const creationId = new Date().toISOString();
            
            const newConversation: Omit<Conversation, 'id' | 'timestamp'> = {
                userId: user.uid,
                topic: `Human-led: ${humanLedTitle}`,
                userResponse: humanLedDescription,
                synthesizedAlgorithm: finalSolution,
                timestamp: serverTimestamp(),
            };

            const docRef = await addDoc(collection(firestore, "conversations"), newConversation);

            const solutionForLocalStorage: AlgorithmicSolution = {
                id: creationId,
                problemId: finalSolution.problemId,
                title: finalSolution.title,
                timestamp: new Date().toLocaleString(),
                synthesizedAlgorithm: finalSolution,
                sourceHistory: { topic: newConversation.topic, messages: [{role: 'bot', content: 'Human-led proposal.'}, {role: 'user', content: humanLedDescription}] },
            }
            saveToLocalStorage(solutionForLocalStorage);

            setHumanLedTitle('');
            setHumanLedDescription('');

        } catch (error) {
            console.error('Failed to propose summation:', error);
            alert(`Error: ${error instanceof Error ? error.message : "An unknown error occurred."}`);
        } finally {
            setIsProposing(false);
        }
    };


    const stopSpinningAndStartConversation = useCallback(async (finalTopic: {id: string, topic: string, randomQuestions: string[]}) => {
        setIsSpinning(false);
        if (spinInterval.current) {
            clearInterval(spinInterval.current);
            spinInterval.current = null;
        }

        setSpinningContent(finalTopic);
        setIsStartingConversation(true);
        setActiveConversation(null); 
        setSynthesizedSolution(null);

        try {
            const output: SpontaneousConversationOutput = await spontaneousConversation({ topicId: finalTopic.id });
            const newConversation: ActiveConversation = {
                id: new Date().toISOString(),
                topic: finalTopic.id === 'ai_curiosity' ? output.openingLine : finalTopic.topic,
                messages: [{ role: 'bot', content: output.openingLine }],
            };
            setActiveConversation(newConversation);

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
        
        const randomTopic = spinnerContent[Math.floor(Math.random() * spinnerContent.length)];

        let questionIndex = 0;
        spinInterval.current = setInterval(() => {
            setSpinningContent({ 
                id: randomTopic.id, 
                topic: randomTopic.randomQuestions[questionIndex % randomTopic.randomQuestions.length],
                randomQuestions: randomTopic.randomQuestions
            });
            questionIndex++;
        }, 150);

        // Stop spinning after a delay and select the topic
        setTimeout(() => {
            stopSpinningAndStartConversation(randomTopic);
        }, Math.random() * 2000 + 1000); // spin for 1-3 seconds
    };

    const handleSpinClick = () => {
        if (isStartingConversation || isSendingMessage || isProposing || isUserLoading || isSpinning) return;
        startSpinning();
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
        if (!user || !firestore) {
            alert("Anonymous user not ready. Please try again in a moment.");
            return;
        }

        const userMessage: ConversationMessage = { role: 'user', content: message };
        
        const updatedConversation: ActiveConversation = {
            ...activeConversation,
            messages: [...activeConversation.messages, userMessage],
        };
        
        setActiveConversation(updatedConversation);
        setMessage('');
        setIsSendingMessage(true);
        setSynthesizedSolution(null);

        try {
            // Use proposeSummation for the AI-led flow, treating the topic as the title
            // and the user's message as the description.
            const result: ProposeSummationOutput = await proposeSummation({
              title: updatedConversation.topic,
              description: userMessage.content,
            });

            const problemId = Date.now();
            const finalSolution: SynthesizedAlgorithm = { ...result, problemId };
            setSynthesizedSolution(finalSolution);
            setActiveConversation(null); 

            const creationId = new Date().toISOString();

            // Save to Firestore
            const newConversation: Omit<Conversation, 'id' | 'timestamp'> = {
                userId: user.uid,
                topic: updatedConversation.topic, // This is the Question
                userResponse: userMessage.content, // This is the Answer
                synthesizedAlgorithm: finalSolution, // This is the Algorithm
                timestamp: serverTimestamp(),
            };

            const docRef = await addDoc(collection(firestore, "conversations"), newConversation);
            
            const solutionForLocalStorage: AlgorithmicSolution = {
                id: creationId,
                problemId: finalSolution.problemId,
                title: finalSolution.title,
                timestamp: new Date().toLocaleString(),
                synthesizedAlgorithm: finalSolution,
                sourceHistory: { topic: updatedConversation.topic, messages: [{role: 'bot', content: updatedConversation.messages[0].content}, {role: 'user', content: userMessage.content}] },
            }
            saveToLocalStorage(solutionForLocalStorage);


        } catch (error) {
            console.error('Failed to synthesize from conversation:', error);
            const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
            
            // Revert the optimistic UI update on failure
            setActiveConversation(prev => {
                if (prev) {
                    // This creates a new array without the last message
                    const revertedMessages = prev.messages.slice(0, -1);
                    return { ...prev, messages: revertedMessages };
                }
                return null;
            });

            alert(`Synthesis Failed: ${errorMessage}\n\nPlease try your response again.`);
        } finally {
            setIsSendingMessage(false);
        }
    };
    
    const getSpinnerButtonContent = () => {
        if (isStartingConversation || isUserLoading) {
            return "Starting...";
        }
        return spinningContent.topic;
    };

  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>MS Pilot: Deconstructing Complexity</h1>
        
        <div className="brutalist-grid brutalist-grid-2-col">
          <div>
            <div className="card">
              <h3>Co-Creation: Synthesize from Ambiguity</h3>
              <p>
                This is an inductive process. Start with a vague problem. Provide a single, intuitive response. The AI will synthesize an entirely new algorithm from these two disparate, unknown points. This is about creative discovery.
              </p>
              <div style={{ padding: '2rem 0', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                  <button
                      onClick={handleSpinClick}
                      disabled={isStartingConversation || isSendingMessage || isProposing || isUserLoading || isSpinning}
                      style={{
                          height: '180px',
                          width: '180px',
                          borderRadius: '50%',
                          fontSize: isSpinning ? '1em': '1.2em',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          textAlign: 'center',
                          padding: '1em',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          lineHeight: '1.2'
                      }}
                  >
                     {getSpinnerButtonContent()}
                  </button>
              </div>
            </div>

            {activeConversation && !synthesizedSolution && (
              <div className="card" style={{ marginTop: '1.5rem', backgroundColor: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid hsl(var(--primary-foreground))', paddingBottom: '0.5rem'}}>
                    <h3>Topic: {activeConversation.topic}</h3>
                  </div>
                  <div style={{ height: '300px', overflowY: 'auto', border: '2px solid hsl(var(--primary-foreground))', borderRadius: 'var(--radius)', padding: '0.5rem', marginBottom: '1rem', marginTop: '1rem', backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}>
                      {activeConversation.messages.map((msg, index) => (
                          <div key={index} style={{ marginBottom: '1rem', clear: 'both', overflow: 'auto' }}>
                              <div style={{
                                  padding: '0.5rem 1rem',
                                  border: '2px solid hsl(var(--border))',
                                  borderRadius: 'var(--radius)',
                                  backgroundColor: msg.role === 'user' ? 'hsl(var(--primary))' : 'hsl(var(--card))',
                                  color: msg.role === 'user' ? 'hsl(var(--primary-foreground))' : 'hsl(var(--card-foreground))',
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
                                  border: '2px solid hsl(var(--border))',
                                  borderRadius: 'var(--radius)',
                                  backgroundColor: 'hsl(var(--muted))',
                                  float: 'left',
                                  maxWidth: '80%',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '0.5rem'
                              }}>
                                  <div className="spinner" style={{position: 'relative', width: '20px', height: '20px'}}></div>
                                  Synthesizing...
                              </div>
                          </div>
                      )}
                      <div ref={messagesEndRef} />
                  </div>
                  <form onSubmit={handleSendMessage} style={{display: 'flex', gap: '0.5rem', border: 'none', boxShadow: 'none', padding: 0}}>
                      <textarea
                          placeholder={isSendingMessage ? "Synthesizing your response..." : "Type your single, intuitive response here..."}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          style={{ flex: 1, backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
                          disabled={isSendingMessage || activeConversation.messages.some(m => m.role === 'user')}
                      />
                      <button type="submit" style={{width: 'auto'}} disabled={isSendingMessage || activeConversation.messages.some(m => m.role === 'user')}>
                        {isSendingMessage ? "..." : 'Send'}
                      </button>
                  </form>
              </div>
            )}
          </div>

          <div className="card">
              <h3>Led Creation: Propose from Definition</h3>
              <p>This is a deductive process. Clearly define your problem. The AI will analyze it and propose a step-by-step mathematical summation to solve it. This is about structured deconstruction.</p>
              
              <form onSubmit={handleProposeSummation} style={{border: 'none', padding: 0, boxShadow: 'none', marginTop: '1.5rem'}}>
                <div style={{marginBottom: '1rem'}}>
                    <label>Problem Name</label>
                    <input 
                        type="text" 
                        name="algorithmTitle" 
                        placeholder="e.g., Predicting Blackjack Outcomes" 
                        value={humanLedTitle}
                        onChange={(e) => setHumanLedTitle(e.target.value)}
                        disabled={isUserLoading}
                    />
                </div>
                 <div style={{marginBottom: '1rem'}}>
                    <label>What problem are you trying to solve?</label>
                    <textarea 
                        name="algorithmDescription" 
                        placeholder="e.g., 'Analyze card counting strategies to determine the optimal moment to increase a bet based on deck composition.'" 
                        value={humanLedDescription}
                        onChange={(e) => setHumanLedDescription(e.target.value)}
                        disabled={isUserLoading}
                    />
                </div>
                <button type="submit" disabled={isProposing || isSendingMessage || isUserLoading} style={{width: '100%'}}>
                    {isProposing ? "Proposing..." : 'Propose Summation'}
                </button>
              </form>
          </div>
        </div>
          
        {synthesizedSolution && (
            <div className="card" style={{ margin: '2rem 0', backgroundColor: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}>
                <h2>Algorithm Created Successfully!</h2>
                <h3>#{synthesizedSolution.problemId}: {synthesizedSolution.title}</h3>
                <p>{synthesizedSolution.description}</p>
                <hr style={{borderColor: 'hsl(var(--primary-foreground))'}} />
                <h3>Mathematical Summation</h3>
                {synthesizedSolution.summation.map((step, index) => {
                    const coreAlgo = CORE_ALGORITHMS.find(a => a.title.includes(step.title) || step.title.includes(a.title));
                    return (
                        <div key={index} className="card" style={{margin: '1rem 0', backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))'}}>
                            <h4><Link href={coreAlgo?.href || '/dashboard'} style={{color: 'hsl(var(--foreground))'}}>{step.title}</Link></h4>
                            <p>{step.description}</p>
                            <code>{step.formula}</code>
                        </div>
                    )
                })}
            </div>
        )}

        <div style={{marginTop: '3rem'}}>
            <h2>How to Use MS Pilot</h2>
            <p>Each tool is a step in the process of algorithmic reasoning. Explore them to deconstruct problems and synthesize solutions.</p>
            <div className="brutalist-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem'}}>
                {CORE_ALGORITHMS.map(algo => (
                    <div key={algo.title} className="card">
                        <h3>
                            <Link href={algo.href}>{algo.title}</Link>
                        </h3>
                        <p>{algo.description}</p>
                    </div>
                ))}
            </div>
        </div>
      </main>
    </div>
  );
}
