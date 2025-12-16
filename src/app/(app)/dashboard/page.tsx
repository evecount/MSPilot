
'use client';

import Link from 'next/link'
import React from 'react';
import { ArrowRight, BrainCircuit, Sparkles, Binary, Blend, HelpCircle, RefreshCw, Wand2, Ruler } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AppHeader } from '@/components/app-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'

const features = [
  {
    icon: <BrainCircuit className="h-6 w-6 text-primary" />,
    title: 'Contextual Understanding',
    description: 'The algorithm of meaning: Language is both specific and ambiguous. A word is a point, but its meaning is a landscape.',
    architecture: 'Semantic Decomposition: The AI models text as a matrix of vectors (u, v), decomposing it into its literal components and subtext to construct a multi-layered model of meaning.',
    func: 'f(x) -> { u, v }',
    href: '/contextual-understanding',
  },
  {
    icon: <Binary className="h-6 w-6 text-primary" />,
    title: 'Comparative Analysis',
    description: 'The algorithm of opposition: Two opposing ideas are not a conflict to be won, but a tension to be held and transcended.',
    architecture: 'Dialectical Synthesis: The AI models opposing ideas as vectors (u, v) and measures the conceptual tension using cosine similarity. It then generates a synthesis vector that resolves the initial conflict.',
    func: 'cos(u, v)',
    href: '/comparative-analysis',
  },
  {
    icon: <Sparkles className="h-6 w-6 text-primary" />,
    title: 'Adaptive Anticipation',
    description: 'The algorithm of assistance: The most effective help is not just responsive, but predictive. It answers the question you haven’t yet asked.',
    architecture: 'Vector Trajectory Analysis: By analyzing the conversational history as a trajectory in semantic space, the AI projects the most probable future vectors to anticipate needs and questions.',
    func: 'ƒ(Vn) -> Vn+1',
    href: '/adaptive-anticipation',
  },
  {
    icon: <Blend className="h-6 w-6 text-primary" />,
    title: 'Creative Synthesis',
    description: 'The algorithm of novelty: True creation is not making something from nothing, but seeing the hidden connection between existing things.',
    architecture: 'Conceptual Blending: The AI maps the properties of multiple, disparate concepts onto a new, unified conceptual space, generating a novel entity that inherits traits from all parents.',
    func: 'blend(c1, c2)',
    href: '/creative-synthesis',
  },
  {
    icon: <HelpCircle className="h-6 w-6 text-primary" />,
    title: 'Emergent Inquiry',
    description: 'The algorithm of knowledge: The wisest answer is often a better question. Knowledge is not a possession, but an emergent property of curiosity.',
    architecture: 'Recursive Question Generation: The AI analyzes a topic to identify its core entities and their relationships, then generates questions that probe ambiguities and gaps in the knowledge graph.',
    func: 'topic -> [q1, q2...]',
    href: '/emergent-inquiry',
  },
  {
    icon: <RefreshCw className="h-6 w-6 text-primary" />,
    title: 'Serendipity Engine',
    description: 'The algorithm of intention: The most profound discoveries are often made when we are not looking for anything in particular.',
    architecture: 'Constrained Randomness: The AI initiates a conversation from a randomly selected (but curated) topic, providing a structured starting point for unstructured, serendipitous exploration.',
    func: 'rand(topics)',
    href: '/serendipity-engine',
  },
  {
    icon: <Ruler className="h-6 w-6 text-primary" />,
    title: 'Dimensional Analysis',
    description: 'The algorithm of space: Every word, concept, or idea can be mapped to a point in a high-dimensional space. The distance and direction between these points define their relationships.',
    architecture: 'Vector Embedding & Projection: The AI embeds text into a high-dimensional vector space (R^n) and allows for the exploration of these embeddings, revealing semantic proximity and conceptual relationships.',
    func: 'x -> Rⁿ',
    href: '/dimensional-analysis',
  }
];

const algorithmSteps = [
    {
      step: 1,
      title: "Understand the User's Need",
      problem: "A user submits a vague query: 'I want to go somewhere fun for a weekend.' How do we turn this into actionable parameters?",
      solution: "We must understand the user's true intent by analyzing the emotional and semantic content of their request.",
      tools: ["Contextual Understanding", "Emergent Inquiry"]
    },
    {
      step: 2,
      title: "Match Listings to Intent",
      problem: "We have thousands of listings, from 'rustic cabin in the woods' to 'modern downtown loft.' How do we find the best matches for a user who wants 'fun'?",
      solution: "By measuring the semantic distance between the user's intent and the listing descriptions, we can find the closest conceptual matches, not just keyword matches.",
      tools: ["Comparative Analysis", "Dimensional Analysis"]
    },
    {
      step: 3,
      title: "Generate a Creative Itinerary",
      problem: "The user is staying in a 'modern downtown loft' and likes 'jazz music' and 'spicy food.' How do we create a compelling, personalized weekend plan?",
      solution: "We synthesize these disparate concepts—'loft,' 'jazz,' 'spicy food'—into a novel and creative itinerary that feels handcrafted.",
      tools: ["Creative Synthesis"]
    },
    {
      step: 4,
      title: "Anticipate Future Needs",
      problem: "The user has booked their trip. How do we continue to provide value and make their experience seamless?",
      solution: "By analyzing their booking and itinerary, we can anticipate their next needs: 'You might need a dinner reservation near the jazz club,' or 'Here's the weather forecast for your trip.'",
      tools: ["Adaptive Anticipation"]
    }
  ];

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Dashboard" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="relative isolate overflow-hidden rounded-lg border bg-background">
           <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#22404_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
          <div className="p-8 md:p-16">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-headline tracking-tight sm:text-6xl">
                Deconstructing Complexity
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Complex systems are built from simple algorithms. A travel booking site isn't magic; it's a series of logical steps. Below is a project brief to design such a site. See how MLPilot's tools can be composed to build the solution.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
            {algorithmSteps.map((step, index) => (
                <Card key={step.step} className="overflow-hidden">
                    <div className="p-6">
                        <p className="text-sm font-semibold text-primary">STEP {step.step}</p>
                        <h3 className="mt-2 text-2xl font-headline">{step.title}</h3>
                        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <h4 className="font-semibold">The Problem</h4>
                                <p className="text-muted-foreground mt-1">{step.problem}</p>
                            </div>
                            <div>
                                <h4 className="font-semibold">The Algorithmic Solution</h4>
                                <p className="text-muted-foreground mt-1">{step.solution}</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-muted/50 px-6 py-4">
                        <h4 className="text-sm font-semibold mb-2">Tools for This Step:</h4>
                        <div className="flex flex-wrap gap-2">
                            {step.tools.map(toolName => {
                                const tool = features.find(f => f.title === toolName);
                                if (!tool) return null;
                                return (
                                    <Link key={tool.title} href={tool.href}>
                                        <div className="flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs hover:bg-accent">
                                            {React.cloneElement(tool.icon, { className: 'h-4 w-4 text-primary'})}
                                            <span className="font-medium">{tool.title}</span>
                                        </div>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                </Card>
            ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Build Your Own Algorithm</CardTitle>
            <CardDescription>You've seen how the tools work together. Now, it's your turn. Describe an algorithm you want to create.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <Textarea 
                placeholder="I want to build an algorithm that takes a user's journal entry and generates a piece of abstract poetry based on the emotions it detects..."
                className="min-h-[100px]"
              />
              <Button>
                <Wand2 className="mr-2 h-4 w-4" />
                Start Building
              </Button>
            </form>
          </CardContent>
        </Card>

      </main>
    </div>
  )
}
