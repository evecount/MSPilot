
import { AppSidebar } from "@/components/AppSidebar";
import { promises as fs } from 'fs';
import path from 'path';
import type { AlgorithmicSolution } from '@/lib/types';

async function getSolutions(): Promise<AlgorithmicSolution[]> {
    const filePath = path.join(process.cwd(), 'src', 'lib', 'algorithmic-solutions.json');
    try {
        await fs.access(filePath);
        const data = await fs.readFile(filePath, 'utf-8');
        if (!data) {
            return [];
        }
        // The data in the file is an array of conversations, which we will map.
        // For this page, we only need the synthesizedAlgorithm part and some metadata.
        const conversations = JSON.parse(data);
        return conversations.map((conv: any) => ({
            id: conv.id,
            problemId: conv.synthesizedAlgorithm.problemId,
            title: conv.synthesizedAlgorithm.title,
            timestamp: conv.timestamp,
            synthesizedAlgorithm: conv.synthesizedAlgorithm,
            sourceHistory: conv.sourceHistory,
        }));
    } catch (error) {
        // If the file doesn't exist or is empty, return an empty array.
        return [];
    }
}


export default async function SerendipityEnginePage() {
  const solutions = await getSolutions();

  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Serendipity Engine: Algorithm Archive</h1>
        <p>
          This is an archive of all algorithms synthesized through the co-creation process on the dashboard. Each entry represents a unique insight captured from the dialogue between human intuition and AI analysis.
        </p>

        {solutions.length > 0 ? (
          <div>
            {solutions.map((solution) => (
              <div key={solution.id} className="card" style={{ margin: '1.5rem 0' }}>
                <h3>#{solution.problemId}: {solution.synthesizedAlgorithm.title}</h3>
                <p><em>Synthesized on: {new Date(solution.timestamp).toLocaleString()}</em></p>
                <p>{solution.synthesizedAlgorithm.description}</p>
                <hr />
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
