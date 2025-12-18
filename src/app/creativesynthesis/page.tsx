
'use client';
import { useState, useEffect } from "react";
import { AppSidebar } from "@/components/AppSidebar";
import { creativeSynthesis, type CreativeSynthesisInput, type CreativeSynthesisOutput } from "@/ai/flows/creative-synthesis";


type HistoryItem = {
  id: string;
  input: CreativeSynthesisInput;
  output: CreativeSynthesisOutput;
  timestamp: string;
  feedback?: {
    emoji: string | null;
    text: string;
  };
}

const feedbackEmojis = ["👍", "👎", "🤯", "🤔", "😂"];

export default function CreativeSynthesisPage() {
  const [concepts, setConcepts] = useState(['', '']);
  const [synthesisType, setSynthesisType] = useState<'idea' | 'artwork' | 'story'>('idea');
  const [result, setResult] = useState<CreativeSynthesisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [feedbackText, setFeedbackText] = useState("");

  useEffect(() => {
    const storedHistory = localStorage.getItem("creativeSynthesisHistory");
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
  }, []);

  const saveToHistory = (input: CreativeSynthesisInput, output: CreativeSynthesisOutput) => {
    const newHistoryItem: HistoryItem = {
      id: new Date().toISOString(),
      input,
      output,
      timestamp: new Date().toLocaleString(),
    };
    const updatedHistory = [newHistoryItem, ...history];
    setHistory(updatedHistory);
    localStorage.setItem("creativeSynthesisHistory", JSON.stringify(updatedHistory));
  };
  
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("creativeSynthesisHistory");
    alert("History Cleared");
  }

  const handleFeedback = (id: string, emoji: string | null, text: string) => {
    const updatedHistory = history.map(item => {
      if (item.id === id) {
        const isSameEmoji = item.feedback?.emoji === emoji;
        return { 
          ...item, 
          feedback: isSameEmoji && !text && !item.feedback?.text ? undefined : { 
            emoji: isSameEmoji && !text && !item.feedback?.text ? null : emoji, 
            text 
          } 
        };
      }
      return item;
    });
    setHistory(updatedHistory);
    localStorage.setItem("creativeSynthesisHistory", JSON.stringify(updatedHistory));
    alert("Feedback Submitted");
    setFeedbackText("");
  };

  const handleConceptChange = (index: number, value: string) => {
    const newConcepts = [...concepts];
    newConcepts[index] = value;
    setConcepts(newConcepts);
  };

  const addConcept = () => {
    setConcepts([...concepts, '']);
  };

  const removeConcept = (index: number) => {
    const newConcepts = concepts.filter((_, i) => i !== index);
    setConcepts(newConcepts);
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const filteredConcepts = concepts.filter(c => c.trim() !== '');
    if (filteredConcepts.length < 2) {
      alert("Please provide at least two concepts.");
      return;
    }
    
    setIsLoading(true);
    setResult(null);
    try {
      const input = { concepts: filteredConcepts, synthesisType };
      const output = await creativeSynthesis(input);
      setResult(output);
      saveToHistory(input, output);
    } catch (error) {
      console.error(error);
      alert("An error occurred. Failed to get synthesis. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Creative Synthesis</h1>
        <p>
          Combine distinct concepts to generate novel ideas, artwork, or stories. Witness the emergence of creativity.
        </p>
        <div className="card" style={{ margin: '1rem 0' }}>
            <p><strong>Core Principle:</strong> The algorithm of novelty: True creation is not making something from nothing, but seeing the hidden connection between existing things.</p>
            <p><strong>Cognitive Architecture:</strong> New ideas are formed by blending the vectors of existing concepts. <code>blend(c1, c2)</code></p>
        </div>
        <div className="brutalist-grid brutalist-grid-2-col">
          <div className="card">
            <form onSubmit={onSubmit} style={{border: 'none', padding: 0, boxShadow: 'none'}}>
              <h3>Synthesis Tool</h3>
              <p>Enter two or more concepts to generate a novel creation.</p>
              
              <div style={{margin: '1rem 0'}}>
                  <label>Concepts to Synthesize</label>
                  {concepts.map((concept, index) => (
                      <div key={index} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                          <input 
                              placeholder={`Concept ${index + 1}...`} 
                              value={concept}
                              onChange={(e) => handleConceptChange(index, e.target.value)}
                              style={{flexGrow: 1}}
                          />
                          {concepts.length > 2 && (
                              <button type="button" onClick={() => removeConcept(index)}>X</button>
                          )}
                      </div>
                  ))}
                  <button type="button" onClick={addConcept}>
                      + Add Concept
                  </button>
              </div>

              <div style={{margin: '1rem 0'}}>
                  <label>Synthesis Type</label>
                  <div style={{display: 'flex', gap: '1rem'}}>
                      <label>
                          <input type="radio" name="synthesisType" value="idea" checked={synthesisType === 'idea'} onChange={() => setSynthesisType('idea')} /> Idea
                      </label>
                      <label>
                          <input type="radio" name="synthesisType" value="artwork" checked={synthesisType === 'artwork'} onChange={() => setSynthesisType('artwork')} /> Artwork
                      </label>
                      <label>
                          <input type="radio" name="synthesisType" value="story" checked={synthesisType === 'story'} onChange={() => setSynthesisType('story')} /> Story
                      </label>
                  </div>
              </div>

              <button type="submit" disabled={isLoading} style={{width: '100%'}}>
                {isLoading ? "Synthesizing..." : "Synthesize"}
              </button>
            </form>

            {result && (
              <div style={{marginTop: '2rem', borderTop: '1px solid hsl(var(--border))', paddingTop: '1rem'}}>
                  <h3>{result.title}</h3>
                  <p>A synthesis of the provided concepts.</p>
                  <div>
                      <h4>Creative Synthesis</h4>
                      <pre style={{whiteSpace: 'pre-wrap'}}>{result.synthesis}</pre>
                  </div>
                  <div>
                      <h4>Explanation</h4>
                      <pre style={{whiteSpace: 'pre-wrap'}}>{result.explanation}</pre>
                  </div>
              </div>
            )}
            
            {history.length > 0 && (
                <div style={{marginTop: '2rem', borderTop: '1px solid hsl(var(--border))', paddingTop: '1rem'}}>
                  <h3>History</h3>
                  <button onClick={clearHistory}>Clear History</button>
                  <div style={{maxHeight: '400px', overflowY: 'auto'}}>
                    {history.map((item) => (
                      <details key={item.id} style={{borderBottom: '1px solid hsl(var(--border))', padding: '0.5rem 0'}}>
                        <summary>{item.output.title} ({item.timestamp})</summary>
                         <div style={{paddingLeft: '1rem'}}>
                              <h4>Concepts</h4>
                              <p>{item.input.concepts.join(', ')}</p>
                              <h4>Creative Synthesis ({item.input.synthesisType})</h4>
                              <pre style={{whiteSpace: 'pre-wrap'}}>{item.output.synthesis}</pre>
                              <h4>Explanation</h4>
                              <pre style={{whiteSpace: 'pre-wrap'}}>{item.output.explanation}</pre>
                              {item.feedback?.text && (
                              <div>
                                  <h4>Your Feedback</h4>
                                  <p>{item.feedback.text}</p>
                              </div>
                              )}
                              <div>
                                <p>Rate this response:</p>
                                {feedbackEmojis.map(emoji => (
                                    <button 
                                    key={emoji}
                                    onClick={() => handleFeedback(item.id, emoji, item.feedback?.text || "")}
                                    >
                                    {emoji}
                                    </button>
                                ))}
                                <textarea 
                                    placeholder="Provide additional details..."
                                    defaultValue={item.feedback?.text}
                                    onChange={(e) => setFeedbackText(e.target.value)}
                                />
                                <button onClick={() => handleFeedback(item.id, item.feedback?.emoji || null, feedbackText)}>
                                    Submit
                                </button>
                              </div>
                         </div>
                      </details>
                    ))}
                  </div>
                </div>
              )}
          </div>
          <div className="card">
              <h3>Mathematical Summation</h3>
              <p>The core logic of novelty generation.</p>
              <div>
                <h4>Concept Definition</h4>
                <p>Each input concept is defined as a vector (c₁, c₂, c₃...) in a high-dimensional space.</p>
                <code>Concept A -> c₁, Concept B -> c₂</code>
              </div>
                <div>
                <h4>Novelty Generation (Vector Blending)</h4>
                <p>A new concept vector (cₙ) is generated by performing a weighted average or other blending operation on the input vectors. This new vector represents a point in the semantic space that is a creative synthesis of the inputs.</p>
                <code>blend(c₁, c₂) -> cₙ</code>
              </div>
          </div>
        </div>
      </main>
    </div>
  );
}
