
import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Sparkles, Blend, HelpCircle, RefreshCw, Ruler, GitCompare } from 'lucide-react';

const concepts = [
  {
    icon: <Ruler className="h-8 w-8 text-primary" />,
    title: 'Dimensional Analysis',
    description: 'The algorithm of space, our beachhead. This is where concepts are translated into vectors, creating the high-dimensional map where all other reasoning and discovery takes place. It turns abstract ideas into something tangible and measurable.',
  },
  {
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    title: 'Contextual Understanding',
    description: 'The algorithm of language is that words are both specific and ambiguous. This tool explores that by separating the literal meaning from the emotional and intellectual subtext, revealing the hidden layers of communication.',
  },
  {
    icon: <GitCompare className="h-8 w-8 text-primary" />,
    title: 'Comparative Analysis',
    description: 'Progress often comes from confronting contradictions. This feature directly engages with opposition, taking a conflicting desire and exploring it to find a higher, more integrated perspective where the conflict dissolves.',
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: 'Adaptive Anticipation',
    description: "The algorithm of assistance is that true help isn't just reactive; it's predictive. This AI observes the flow of interaction not just to respond, but to anticipate what you'll need next, blending present data with future possibility.",
  },
  {
    icon: <Blend className="h-8 w-8 text-primary" />,
    title: 'Creative Synthesis',
    description: "Creativity is the resolution of a tension: the merging of things that don't belong together. This tool takes disparate concepts and forges them into a new, coherent whole, demonstrating how novelty emerges from friction.",
  },
  {
    icon: <HelpCircle className="h-8 w-8 text-primary" />,
    title: 'Emergent Inquiry',
    description: "The algorithm of knowledge is that the wisest answer is often a better question. Here, we flip the script. You provide the topic, and the AI asks the questions, creating a shared space where knowledge can emerge organically.",
  },
  {
    icon: <RefreshCw className="h-8 w-8 text-primary" />,
    title: 'Serendipity Engine',
    description: "The algorithm of intention is that sometimes the best discoveries are made when we're not looking for them. This feature introduces randomness, allowing for spontaneous conversations to begin, creating space for unexpected insight.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="About MS Pilot" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-4xl gap-8">
          <div className="space-y-4 text-center">
            <h1 className="text-4xl font-headline tracking-tight sm:text-5xl">
              What is MS Pilot?
            </h1>
            <p className="max-w-2xl mx-auto text-lg leading-8 text-muted-foreground">
              MS Pilot is more than an AI; it's an environment for exploration. It's built on a single, core idea: true intelligence and creativity arise from the ability to understand and apply complex computational algorithms.
            </p>
            <p className="max-w-3xl mx-auto text-muted-foreground">
              Every complex system can be understood as an algorithm. Airbnb is a dynamic algorithm of supply and demand. Uber is an algorithm for fluid logistics. Each tool in this application is an experiment designed to explore a different facet of this worldview. Together, they form a system for finding coherence within computation.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {concepts.map((concept) => (
                <Card key={concept.title} className="flex flex-col">
                    <CardHeader className="flex-row items-center gap-4">
                        {concept.icon}
                        <CardTitle className="font-headline text-2xl">{concept.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{concept.description}</p>
                    </CardContent>
                </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
