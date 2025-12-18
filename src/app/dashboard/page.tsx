
'use client';

import Link from 'next/link'
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Loader2 } from 'lucide-react'
import { spontaneousConversation, type SpontaneousConversationOutput } from '@/ai/flows/spontaneous-conversation';
import { AppSidebar } from '@/components/AppSidebar';
import { proposeSummation, type ProposeSummationOutput } from '@/ai/flows/propose-summation';
import { serendipityEngine, type SerendipityEngineOutput } from '@/ai/flows/serendipity-engine';
import spinnerContent from '@/lib/spinner-content.json';
import { useUser, useFirestore } from '@/firebase/provider';
import { collection, addDoc, query, where, getDocs, orderBy } from 'firebase/firestore';
import type { Conversation, SynthesizedAlgorithm } from '@/lib/types';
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

    const [conversationHistory, setConversationHistory] = useState<Conversation[]>([]);
    const [isHistoryOpen, setIsHistoryOpen] = useState(false);
    const [isHistoryLoading, setIsHistoryLoading] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(() => {
        scrollToBottom()
    }, [activeConversation?.messages, isSendingMessage]);
    
    // Fetch history from Firestore when user is available
    const fetchHistory = useCallback(async () => {
        if (!user || !firestore) return;
        setIsHistoryLoading(true);
        try {
            const q = query(
                collection(firestore, "conversations"), 
                where("userId", "==", user.uid),
                orderBy("timestamp", "desc")
            );
            const querySnapshot = await getDocs(q);
            const history: Conversation[] = [];
            querySnapshot.forEach((doc) => {
                history.push({ id: doc.id, ...doc.data() } as Conversation);
            });
            setConversationHistory(history);
        } catch (error) {
            console.error("Failed to fetch conversation history:", error);
            alert("Could not load your history. Please try again later.");
        } finally {
            setIsHistoryLoading(false);
        }
    }, [user, firestore]);
    
    useEffect(() => {
        if (user && !isUserLoading && firestore) {
            fetchHistory();
        }
    }, [user, isUserLoading, firestore, fetchHistory]);

    const handleProposeSummation = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!humanLedTitle || !humanLedDescription) {
            alert('Please fill out the problem name and description first.');
            return;
        }
        if (!user || !firestore) {
            alert("You must be logged in to create an algorithm.");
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

            const newConversation: Omit<Conversation, 'id'> = {
                userId: user.uid,
                topic: `Human-led: ${humanLedTitle}`,
                userResponse: humanLedDescription,
                timestamp: new Date().toISOString(),
                synthesizedAlgorithm: finalSolution
            };

            const docRef = await addDoc(collection(firestore, "conversations"), newConversation);
            setConversationHistory(prev => [{...newConversation, id: docRef.id}, ...prev]);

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
            alert("You must be logged in to synthesize an algorithm.");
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
            const historyPayload = {
                topic: updatedConversation.topic,
                messages: updatedConversation.messages,
            };

            const result: SerendipityEngineOutput = await serendipityEngine({
              history: JSON.stringify(historyPayload),
            });

            const problemId = Date.now();
            const finalSolution: SynthesizedAlgorithm = { ...result, problemId };
            setSynthesizedSolution(finalSolution);
            setActiveConversation(null); 

            // Save to Firestore
            const newConversation: Omit<Conversation, 'id'> = {
                userId: user.uid,
                topic: updatedConversation.topic, // This is the Question
                userResponse: userMessage.content, // This is the Answer
                timestamp: new Date().toISOString(),
                synthesizedAlgorithm: finalSolution // This is the Algorithm
            };

            const docRef = await addDoc(collection(firestore, "conversations"), newConversation);
            setConversationHistory(prev => [{...newConversation, id: docRef.id}, ...prev]);

        } catch (error) {
            console.error('Failed to synthesize from conversation:', error);
            const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
            
            setActiveConversation(prev => {
                if (prev) {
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

    const loadConversationFromHistory = (conversation: Conversation) => {
        setSynthesizedSolution(conversation.synthesizedAlgorithm);
        setActiveConversation(null);
        setIsHistoryOpen(false);
    };
    
    const getSpinnerButtonContent = () => {
        if (isStartingConversation || isUserLoading) {
            return <Loader2 className="animate-spin" />;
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
                  <div>
                    <button onClick={() => setIsHistoryOpen(true)} disabled={isHistoryLoading || conversationHistory.length === 0}>
                        {isHistoryLoading ? 'Loading...' : `View History (${conversationHistory.length})`}
                    </button>
                   </div>
              </div>
            </div>

            {isHistoryOpen && (
                <div className="card" style={{ marginTop: '1.5rem'}}>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                        <h3>Conversation History</h3>
                        <button onClick={() => setIsHistoryOpen(false)}>Close</button>
                    </div>
                     {conversationHistory.map(conv => (
                        <div key={conv.id} className="card" style={{margin: '0.5rem 0', cursor: 'pointer'}} onClick={() => loadConversationFromHistory(conv)}>
                            <p style={{fontWeight: 'bold', margin: 0}}>{conv.topic}</p>
                            <p style={{fontSize: '0.8em', margin: 0}}>Saved on: {new Date(conv.timestamp).toLocaleString()}</p>
                        </div>
                     ))}
                </div>
            )}

            {activeConversation && !synthesizedSolution && (
              <div className="card" style={{ marginTop: '1.5rem', backgroundColor: '#000', color: '#fff' }}>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '0.5rem'}}>
                    <h3>Topic: {activeConversation.topic}</h3>
                  </div>
                  <p>Let's explore this idea together to find and solve a problem.</p>
                  <div style={{ height: '400px', overflowY: 'auto', border: '1px solid hsl(var(--foreground))', borderRadius: 'var(--radius)', padding: '0.5rem', marginBottom: '1rem', backgroundColor: '#000', color: '#fff' }}>
                      {activeConversation.messages.map((msg, index) => (
                          <div key={index} style={{ marginBottom: '1rem', clear: 'both', overflow: 'auto' }}>
                              <div style={{
                                  padding: '0.5rem 1rem',
                                  border: '1px solid hsl(var(--border))',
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
                                  border: '1px solid #444',
                                  borderRadius: 'var(--radius)',
                                  backgroundColor: '#111',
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
                  <form onSubmit={handleSendMessage} style={{border: 'none', boxShadow: 'none', padding: 0}}>
                      <input
                          type="text"
                          placeholder={isSendingMessage ? "Synthesizing your response..." : "Type your response..."}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          style={{ flex: 1, backgroundColor: '#fff', color: '#000' }}
                          disabled={isSendingMessage || activeConversation.messages.some(m => m.role === 'user')}
                      />
                      <button type="submit" style={{marginTop: '0.5rem', width: '100%'}} disabled={isSendingMessage || activeConversation.messages.some(m => m.role === 'user')}>
                        {isSendingMessage ? <Loader2 className="animate-spin" /> : 'Send & Synthesize'}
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
                    {isProposing ? <><Loader2 className="animate-spin" /> Proposing...</> : 'Propose Summation'}
                </button>
              </form>
          </div>
        </div>
          
        {synthesizedSolution && (
            <div className="card" style={{ margin: '2rem 0', backgroundColor: 'hsl(var(--primary) / 0.2)' }}>
                <h2>Algorithm Created Successfully!</h2>
                <h3>Problem #{synthesizedSolution.problemId}: {synthesizedSolution.title}</h3>
                <p>{synthesizedSolution.description}</p>
                <hr />
                <h3>Mathematical Summation</h3>
                {synthesizedSolution.summation.map((step, index) => {
                    return (
                        <div key={index} className="card" style={{margin: '1rem 0'}}>
                            <h4>{step.title}</h4>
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
  )
}
