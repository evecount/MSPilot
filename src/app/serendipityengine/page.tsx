
'use client';

import { useState, useEffect } from 'react';
import { AppSidebar } from "@/components/AppSidebar";
import type { AlgorithmicSolution } from '@/lib/types';
import { useUser, useFirestore } from '@/firebase/provider';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';

export default function SerendipityEnginePage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const [solutions, setSolutions] = useState<AlgorithmicSolution[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isUserLoading || !firestore || !user) {
      if (!isUserLoading) {
        setIsLoading(false);
      }
      return;
    }

    setIsLoading(true);

    const conversationsRef = collection(firestore, 'conversations');
    const q = query(
      conversationsRef,
      where('userId', '==', user.uid),
      orderBy('timestamp', 'desc')
    );

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const userSolutions: AlgorithmicSolution[] = [];
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          // Ensure timestamp is a usable string or number
          let timestampStr = '';
          if (data.timestamp && typeof data.timestamp.toDate === 'function') {
            timestampStr = data.timestamp.toDate().toLocaleString();
          } else if (data.timestamp) {
            timestampStr = new Date(data.timestamp).toLocaleString();
          }
          
          userSolutions.push({
            id: doc.id,
            problemId: data.synthesizedAlgorithm.problemId,
            title: data.synthesizedAlgorithm.title,
            timestamp: timestampStr,
            synthesizedAlgorithm: data.synthesizedAlgorithm,
            sourceHistory: { topic: data.topic, messages: [{role: 'bot', content: ''}, {role: 'user', content: data.userResponse}] },
          });
        });
        setSolutions(userSolutions);
        setIsLoading(false);
      },
      (error) => {
        console.error("Error fetching solutions:", error);
        setIsLoading(false);
        alert("Failed to load your synthesized algorithms.");
      }
    );

    return () => unsubscribe();
  }, [user, firestore, isUserLoading]);

  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Serendipity Engine: Algorithm Archive</h1>
        <p>
          This is an archive of all algorithms you have synthesized through the co-creation process on the dashboard. Each entry represents a unique insight captured from the dialogue between your intuition and AI analysis.
        </p>

        {isLoading ? (
          <div className="card">
            <p>Loading your algorithm archive...</p>
          </div>
        ) : solutions.length > 0 ? (
          <div>
            {solutions.map((solution) => (
              <div key={solution.id} className="card" style={{ margin: '1.5rem 0' }}>
                <h3>#{solution.problemId}: {solution.synthesizedAlgorithm.title}</h3>
                <p><em>Synthesized on: {solution.timestamp}</em></p>
                <p>{solution.synthesizedAlgorithm.description}</p>
                <hr />
                <h4>Source Insight</h4>
                <div className="card" style={{backgroundColor: 'hsl(var(--background))'}}>
                    <p><strong>Question:</strong> {solution.sourceHistory.topic}</p>
                    <p><strong>Your Answer:</strong> {solution.sourceHistory.messages.find(m => m.role === 'user')?.content}</p>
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
          <div className="card">
            <h2>No algorithms have been synthesized yet.</h2>
            <p>
              Go to the <a href="/dashboard">Dashboard</a> to start the co-creation process. Engage with the spinner or the form to synthesize your first algorithm.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
