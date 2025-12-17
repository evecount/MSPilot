'use client';

import Link from 'next/link'
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Loader2 } from 'lucide-react'
import { spontaneousConversation } from '@/ai/flows/spontaneous-conversation';
import { AppSidebar } from '@/components/app-sidebar';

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

const topics = [
  "The nature of consciousness.",
  "The balance between tradition and progress.",
  "The meaning of a 'good life'.",
  "The relationship between art and society.",
  "The future of human evolution.",
  "The ethics of artificial intelligence.",
  "The concept of justice in a globalized world.",
  "The role of solitude in personal growth.",
  "The impact of technology on memory.",
  "The definition of 'truth' in the information age.",
  "The intersection of science and spirituality.",
  "The psychology of creativity.",
  "The challenges of interstellar travel.",
  "The evolution of language.",
  "The concept of beauty across cultures.",
];

type ConversationMessage = {
  role: 'user' | 'bot';
  content: string;
};

type ActiveConversation = {
  topic: string;
  messages: ConversationMessage[];
};

export default function DashboardPage() {
    const [activeConversation, setActiveConversation] = useState<ActiveConversation | null>(null);
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [spinningTopic, setSpinningTopic] = useState<string | null>(null);
    const [isSpinning, setIsSpinning] = useState(false);
    const spinInterval = useRef<NodeJS.Timeout | null>(null);
    const spinTimeout = useRef<NodeJS.Timeout | null>(null);
    
    const startConversation = useCallback(async (topic: string) => {
        setIsLoading(true);
        setActiveConversation(null); // Clear previous conversation
        try {
            const { openingLine } = await spontaneousConversation({ topic });
            setActiveConversation({
                topic: topic,
                messages: [{ role: 'bot', content: openingLine }],
            });
        } catch (error) {
            console.error(error);
            alert("An error occurred. Failed to start a new conversation. Please try again.");
        } finally {
            setIsLoading(false);
            setSpinningTopic(null);
            setIsSpinning(false);
             if (spinInterval.current) {
                clearInterval(spinInterval.current);
            }
        }
    }, []);

    const handleSpinStart = () => {
        if (isLoading) return;
        setIsSpinning(true);
        setActiveConversation(null);
        spinInterval.current = setInterval(() => {
            const randomTopic = topics[Math.floor(Math.random() * topics.length)];
            setSpinningTopic(randomTopic);
        }, 100);
         // Prevent click from firing on short press
        if(spinTimeout.current) clearTimeout(spinTimeout.current);
        spinTimeout.current = setTimeout(() => {
            // If it's still spinning after a short delay, it's a hold, not a click
        }, 200);
    };

    const handleSpinEnd = useCallback(() => {
        if (!isSpinning || isLoading) return;
        if (spinTimeout.current) clearTimeout(spinTimeout.current);
        if (spinInterval.current) {
            clearInterval(spinInterval.current);
        }

        const finalTopic = spinningTopic || topics[Math.floor(Math.random() * topics.length)];
        setSpinningTopic(finalTopic);
        startConversation(finalTopic);
    }, [spinningTopic, startConversation, isSpinning, isLoading]);

    const handleQuickSpin = () => {
        if (isLoading || isSpinning) return;
        const randomTopic = topics[Math.floor(Math.random() * topics.length)];
        setSpinningTopic(randomTopic);
        startConversation(randomTopic);
    }

    // Cleanup on unmount
    useEffect(() => {
      return () => {
        if (spinInterval.current) clearInterval(spinInterval.current);
        if (spinTimeout.current) clearTimeout(spinTimeout.current);
      }
    }, []);


    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim() || !activeConversation) return;

        const newMessages: ConversationMessage[] = [
        ...activeConversation.messages,
        { role: 'user', content: message },
        ];

        const placeholderResponse: ConversationMessage = {
            role: 'bot',
            content: "That's an interesting direction. How would we measure the relationship between these two ideas? What existing examples can we compare?"
        };

        setActiveConversation({
        ...activeConversation,
        messages: [...newMessages, placeholderResponse],
        });
        
        setMessage('');
    };

  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>MS Pilot: Deconstructing Complexity</h1>
        
        <div className="brutalist-grid brutalist-grid-2-col">
          <div>
            <div style={{ border: '2px solid #000', padding: '1rem' }}>
              <h3>Begin Here</h3>
              <p>
               This is not a simple chatbot. Every conversation is a collaboration where you teach the AI how to think about a new problem. Your dialogue builds a new algorithm.
              </p>
              <p>
                Spin the wheel to provide the seed concept. Let's build your own algorithm.
              </p>
              <div style={{ padding: '2rem 0', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                  <button
                      onMouseDown={handleSpinStart}
                      onMouseUp={handleSpinEnd}
                      onMouseLeave={handleSpinEnd}
                      onTouchStart={handleSpinStart}
                      onTouchEnd={handleSpinEnd}
                      onClick={handleQuickSpin}
                      disabled={isLoading}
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
                          textAlign: 'center'
                      }}
                  >
                      {isLoading ? (
                          <Loader2 className="animate-spin" />
                      ) : isSpinning || spinningTopic ? (
                          <span>{spinningTopic}</span>
                      ) : (
                          <span>Hold to Spin / Click for New Topic</span>
                      )}
                  </button>
              </div>
            </div>

            {activeConversation && (
              <div style={{ border: '2px solid #000', padding: '1rem', marginTop: '1rem', backgroundColor: '#000', color: '#f0f0f0' }}>
                  <h3 style={{ borderBottom: '2px solid #f0f0f0', paddingBottom: '0.5rem' }}>Topic: {activeConversation.topic}</h3>
                  <p>Let's explore this idea together to find and solve a problem.</p>
                  <div style={{ height: '400px', overflowY: 'auto', border: '2px solid #f0f0f0', padding: '0.5rem', marginBottom: '1rem', backgroundColor: '#111' }}>
                      {activeConversation.messages.map((message, index) => (
                          <div key={index} style={{ marginBottom: '1rem' }}>
                              <div style={{
                                  display: 'inline-block',
                                  padding: '0.5rem 1rem',
                                  border: '2px solid #444',
                                  borderRadius: '5px',
                                  backgroundColor: message.role === 'user' ? '#222' : '#333',
                                  float: message.role === 'user' ? 'right' : 'left',
                                  maxWidth: '80%',
                                  clear: 'both'
                              }}>
                                  <p style={{ margin: 0 }}><strong>{message.role}:</strong> {message.content}</p>
                              </div>
                          </div>
                      ))}
                  </div>
                  <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '0.5rem' }}>
                      <input
                          type="text"
                          placeholder="Type your response..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          style={{ flex: 1, backgroundColor: '#222', color: '#f0f0f0', border: '2px solid #f0f0f0' }}
                      />
                      <button type="submit" style={{backgroundColor: '#f0f0f0', color: '#000', border: '2px solid #f0f0f0'}}>Send</button>
                  </form>
              </div>
            )}
          </div>

          <div style={{ border: '2px solid #000', padding: '1rem' }}>
              <h3>Example: A Synthesized Algorithm</h3>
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
        </div>
          
        <div style={{ border: '2px solid #000', padding: '1rem', marginTop: '1rem' }}>
          <h3>How to Use MS Pilot</h3>
          <p>Each tool is a step in the process of algorithmic reasoning. Explore them to deconstruct problems and synthesize solutions.</p>
          <div className="brutalist-grid brutalist-grid-3-col">
            {features.map((feature) => (
              <div key={feature.title} style={{ border: '2px solid #000', padding: '1rem' }}>
                <h4><Link href={feature.href}>{feature.title}</Link></h4>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div style={{ border: '2px solid #000', padding: '1rem', marginTop: '1rem' }}>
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
