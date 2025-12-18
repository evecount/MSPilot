
'use client';
import { useState, useEffect } from "react";
import { AppSidebar } from "@/components/AppSidebar";
import { logicalReasoning, type LogicalReasoningInput, type LogicalReasoningOutput } from "@/ai/flows/logical-reasoning";

type HistoryItem = {
  id: string;
  input: LogicalReasoningInput;
  output: LogicalReasoningOutput;
  timestamp: string;
};

export default function LogicalReasoningPage() {
  const [context, setContext] = useState('The traffic light is red.');
  const [rules, setRules] = useState<string[]>(['IF the traffic light is red THEN stop the car.', 'IF the traffic light is green THEN proceed with caution.']);
  const [newRule, setNewRule] = useState('');
  const [result, setResult] = useState<LogicalReasoningOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const storedHistory = localStorage.getItem("logicalReasoningHistory");
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
  }, []);

  const saveToHistory = (input: LogicalReasoningInput, output: LogicalReasoningOutput) => {
    const newHistoryItem: HistoryItem = {
      id: new Date().toISOString(),
      input,
      output,
      timestamp: new Date().toLocaleString(),
    };
    const updatedHistory = [newHistoryItem, ...history];
    setHistory(updatedHistory);
    localStorage.setItem("logicalReasoningHistory", JSON.stringify(updatedHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("logicalReasoningHistory");
    alert("History Cleared");
  };

  const addRule = () => {
    if (newRule.trim() && !rules.includes(newRule.trim())) {
      setRules([...rules, newRule.trim()]);
      setNewRule('');
    }
  };

  const removeRule = (index: number) => {
    setRules(rules.filter((_, i) => i !== index));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!context || rules.length === 0) {
      alert("Please provide a context and at least one rule.");
      return;
    }
    
    setIsLoading(true);
    setResult(null);
    const input = { context, rules };
    try {
      const output = await logicalReasoning(input);
      setResult(output);
      saveToHistory(input, output);
    } catch (error) {
      console.error(error);
      alert("An error occurred. Failed to get analysis. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Logical Reasoning</h1>
        <p>
         Explore rule-based symbolic deduction. Define a context and a set of rules, and let the AI determine the logical outcome.
        </p>
         <div className="card" style={{ margin: '1rem 0' }}>
            <p><strong>Core Principle:</strong> The algorithm of symbolic deduction: What is decided is the what regardless of other whats available, based on what has been defined as what. Logic is not truth; it's validity within a chosen perspective (a vector plane).</p>
            <p><strong>Cognitive Architecture:</strong> A conclusion is reached by applying a set of rules (a defined perspective) to a given state. <code>IF p (in this context) THEN q</code></p>
        </div>
        <div className="brutalist-grid brutalist-grid-2-col">
          <div className="card">
              <form onSubmit={onSubmit} style={{border: 'none', padding: 0, boxShadow: 'none'}}>
                  <h3>Logic Engine</h3>
                  
                  <div style={{ margin: '1rem 0' }}>
                    <label htmlFor="context">Context</label>
                    <textarea
                        id="context"
                        placeholder="e.g., 'The user's password is less than 8 characters.'"
                        style={{width: '100%', minHeight: '80px'}}
                        value={context}
                        onChange={(e) => setContext(e.target.value)}
                    />
                  </div>
                  
                  <div style={{ margin: '1rem 0' }}>
                    <label>Rules (Your Perspective / Vector Plane)</label>
                    {rules.map((rule, index) => (
                      <div key={index} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <input type="text" value={rule} readOnly style={{flexGrow: 1, backgroundColor: 'hsl(var(--muted))'}} />
                        <button type="button" onClick={() => removeRule(index)}>X</button>
                      </div>
                    ))}
                     <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <input 
                            placeholder="e.g., 'IF password is weak THEN show error message'" 
                            value={newRule}
                            onChange={(e) => setNewRule(e.target.value)}
                            style={{flexGrow: 1}}
                        />
                        <button type="button" onClick={addRule}>+</button>
                    </div>
                  </div>

                  <button type="submit" disabled={isLoading} style={{width: '100%'}}>
                    {isLoading ? "Reasoning..." : "Apply Logic"}
                  </button>
              </form>
            
              {result && (
                <div style={{marginTop: '2rem', borderTop: '2px solid hsl(var(--border))', paddingTop: '1rem'}}>
                  <h3>Conclusion</h3>
                  <div className="card" style={{backgroundColor: 'hsl(var(--background))'}}>
                    <p><strong>Conclusion:</strong> {result.conclusion}</p>
                    {result.appliedRule && <p><strong>Applied Rule:</strong> {result.appliedRule}</p>}
                    <hr/>
                    <p><strong>Reasoning:</strong> {result.reasoning}</p>
                  </div>
                </div>
              )}
               {history.length > 0 && (
                <div style={{marginTop: '2rem', borderTop: '2px solid hsl(var(--border))', paddingTop: '1rem'}}>
                  <h3>History</h3>
                  <button onClick={clearHistory}>Clear History</button>
                  <div style={{maxHeight: '400px', overflowY: 'auto'}}>
                    {history.map((item) => (
                      <details key={item.id} style={{borderBottom: '2px solid hsl(var(--border))', padding: '0.5rem 0'}}>
                        <summary>Reasoning on "{item.input.context.substring(0, 30)}..." ({item.timestamp})</summary>
                        <div style={{paddingLeft: '1rem'}}>
                           <h4>Context</h4>
                           <p>{item.input.context}</p>
                           <h4>Rules</h4>
                           <ul>{item.input.rules.map((r, i) => <li key={i}>{r}</li>)}</ul>
                           <hr/>
                           <h4>Conclusion</h4>
                           <p>{item.output.conclusion}</p>
                           <h4>Reasoning</h4>
                           <p>{item.output.reasoning}</p>
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              )}
          </div>
          <div className="card">
              <h3>Mathematical Summation</h3>
              <p>The core logic of symbolic deduction.</p>
              <div>
                  <h4>State & Rule Definition</h4>
                  <p>The current situation is defined as a state (p), and the rules are defined as a series of conditional statements that represent a specific perspective or 'vector plane'.</p>
                  <code>State -> p, Rules -> [IF p₁ THEN q₁, IF p₂ THEN q₂]</code>
              </div>
               <div>
                  <h4>Rule Application</h4>
                  <p>The engine evaluates if the current state (p) satisfies the condition of any rule within the defined perspective. If a match is found (p matches pᵢ), the corresponding consequence (qᵢ) is executed or returned as the conclusion.</p>
                  <code>IF p == pᵢ THEN qᵢ</code>
              </div>
          </div>
        </div>
      </main>
    </div>
  );
}
