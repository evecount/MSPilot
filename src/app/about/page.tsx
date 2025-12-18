
import { AppSidebar } from "@/components/AppSidebar";

const concepts = [
  {
    title: 'Dimensional Analysis',
    description: 'The algorithm of space, our beachhead. This is where concepts are translated into vectors, creating the high-dimensional map where all other reasoning and discovery takes place. It turns abstract ideas into something tangible and measurable.',
  },
  {
    title: 'Contextual Understanding',
    description: 'The algorithm of language is that words are both specific and ambiguous. This tool explores that by separating the literal meaning from the emotional and intellectual subtext, revealing the hidden layers of communication.',
  },
  {
    title: 'Comparative Analysis',
    description: 'Progress often comes from confronting contradictions. This feature directly engages with opposition, taking a conflicting desire and exploring it to find a higher, more integrated perspective where the conflict dissolves.',
  },
  {
    title: 'Adaptive Anticipation',
    description: "The algorithm of assistance is that true help isn't just reactive; it's predictive. This AI observes the flow of interaction not just to respond, but to anticipate what you'll need next, blending present data with future possibility.",
  },
  {
    title: 'Creative Synthesis',
    description: "Creativity is the resolution of a tension: the merging of things that don't belong together. This tool takes disparate concepts and forges them into a new, coherent whole, demonstrating how novelty emerges from friction.",
  },
  {
    title: 'Paradoxical Inquiry',
    description: "The algorithm of knowledge is that the wisest answer is often a better question. Here, we flip the script. You provide the topic, and the AI asks the questions, creating a shared space where knowledge can emerge organically.",
  },
  {
    title: 'Serendipity Engine',
    description: "The algorithm of intention is that sometimes the best discoveries are made when we're not looking for them. This feature introduces randomness, allowing for spontaneous conversations to begin, creating space for unexpected insight.",
  },
];

export default function AboutPage() {
  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>About MS Pilot</h1>
        <div>
            <h2>What is MS Pilot?</h2>
            <p>
              MS Pilot is more than an AI; it's an environment for exploration. It's built on a single, core idea: true intelligence and creativity arise from the ability to understand and apply complex computational algorithms.
            </p>
            <p>
              Every complex system can be understood as an algorithm. Airbnb is a dynamic algorithm of supply and demand. Uber is an algorithm for fluid logistics. Each tool in this application is an experiment designed to explore a different facet of this worldview. Together, they form a system for finding coherence within computation.
            </p>
        </div>

        <div>
            {concepts.map((concept) => (
                <div key={concept.title} style={{ border: '2px solid #000', padding: '1rem', marginBottom: '1rem' }}>
                    <h3>{concept.title}</h3>
                    <p>{concept.description}</p>
                </div>
            ))}
        </div>
      </main>
    </div>
  );
}

    