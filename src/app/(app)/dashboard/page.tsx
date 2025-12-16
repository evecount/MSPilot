
'use client';

import Link from 'next/link'
import { ArrowRight, BrainCircuit, Sparkles, Binary, Blend, HelpCircle, RefreshCw, Wand2, Ruler } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AppHeader } from '@/components/app-header'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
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
                Coherence Within Algorithms
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Every complex system can be understood as an algorithm. Airbnb, for example, is not just a platform; it's a dynamic algorithm of supply and demand. Uber is an algorithm for fluid logistics. At their core, they are all built on beautiful math. The tools below are designed to help you see, understand, and build these kinds of algorithms.
              </p>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Build Your Own Algorithm</CardTitle>
            <CardDescription>You now have the tools. Describe an algorithm you want to create, and we can build it together.</CardDescription>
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

        <div className="overflow-x-auto">
          <Table className="border">
            <TableHeader>
              <TableRow>
                <TableHead className="w-[200px]">Tool</TableHead>
                <TableHead>Core Principle</TableHead>
                <TableHead>Cognitive Architecture (The "Math")</TableHead>
                <TableHead className="text-right">Function</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {features.map((feature) => (
                <TableRow key={feature.title} className="cursor-pointer hover:bg-muted/50" onClick={() => window.location.href = feature.href}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      {feature.icon}
                      <span className="font-medium font-headline">{feature.title}</span>
                    </div>
                  </TableCell>
                  <TableCell className="max-w-xs text-muted-foreground">{feature.description}</TableCell>
                  <TableCell className="max-w-xs text-muted-foreground">{feature.architecture}</TableCell>
                  <TableCell className="text-right">
                    <span className="font-mono text-primary">{feature.func}</span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>
    </div>
  )
}
