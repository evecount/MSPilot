
'use client';

import Link from 'next/link'
import React from 'react';
import { ArrowRight, BrainCircuit, Sparkles, Binary, Blend, HelpCircle, RefreshCw, Wand2, Ruler, Truck, Users, TrendingUp, Home, DollarSign, BookText, Minus, Maximize, GitCompare, Replace, Sigma } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AppHeader } from '@/components/app-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const features = [
  {
    icon: <BrainCircuit className="h-6 w-6 text-primary" />,
    title: 'Contextual Understanding',
    href: '/contextual-understanding',
  },
  {
    icon: <Binary className="h-6 w-6 text-primary" />,
    title: 'Comparative Analysis',
    href: '/comparative-analysis',
  },
  {
    icon: <Sparkles className="h-6 w-6 text-primary" />,
    title: 'Adaptive Anticipation',
    href: '/adaptive-anticipation',
  },
  {
    icon: <Blend className="h-6 w-6 text-primary" />,
    title: 'Creative Synthesis',
    href: '/creative-synthesis',
  },
  {
    icon: <HelpCircle className="h-6 w-6 text-primary" />,
    title: 'Emergent Inquiry',
    href: '/emergent-inquiry',
  },
  {
    icon: <RefreshCw className="h-6 w-6 text-primary" />,
    title: 'Serendipity Engine',
    href: '/serendipity-engine',
  },
  {
    icon: <Ruler className="h-6 w-6 text-primary" />,
    title: 'Dimensional Analysis',
    href: '/dimensional-analysis',
  }
];

const briefs = [
    {
        id: "travel",
        name: "Travel",
        company: "Airbnb",
        problem: "How can we create a personalized booking experience that matches a user's vague desires with specific, relevant listings and activities?",
        icon: <Home className="h-5 w-5" />,
        steps: [
            {
              step: 1,
              title: "Understand the User's Need",
              description: "Turn a vague query like 'somewhere fun for a weekend' into actionable parameters by analyzing its semantic and emotional content.",
              tools: ["Contextual Understanding", "Emergent Inquiry"]
            },
            {
              step: 2,
              title: "Match Listings to Intent",
              description: "Find the best matches by measuring the semantic distance between user intent and listing descriptions, going beyond simple keywords.",
              tools: ["Comparative Analysis", "Dimensional Analysis"]
            },
            {
              step: 3,
              title: "Generate a Creative Itinerary",
              description: "Synthesize disparate user preferences—like 'modern loft,' 'jazz music,' and 'spicy food'—into a compelling, personalized weekend plan.",
              tools: ["Creative Synthesis"]
            },
            {
              step: 4,
              title: "Anticipate Future Needs",
              description: "After booking, analyze the itinerary to predict and suggest next steps, like dinner reservations or weather forecasts, creating a seamless experience.",
              tools: ["Adaptive Anticipation"]
            }
        ]
    },
    {
        id: "logistics",
        name: "Logistics",
        company: "DHL / Tingkat",
        problem: "How can we design the most efficient delivery routes to minimize travel distance and time while ensuring timely delivery for all customers?",
        icon: <Truck className="h-5 w-5" />,
        steps: [
            {
                step: 1,
                title: "Cluster Delivery Points",
                description: "Group addresses into geographically dense clusters to create logical service zones.",
                tools: ["Dimensional Analysis"]
            },
            {
                step: 2,
                title: "Determine Optimal Path",
                description: "Within each cluster, calculate the shortest possible route that connects all delivery points (the 'Traveling Salesman Problem').",
                tools: ["Comparative Analysis"]
            },
            {
                step: 3,
                title: "Adapt to Real-Time Conditions",
                description: "Monitor live traffic data and predict potential delays, dynamically re-routing drivers as needed.",
                tools: ["Adaptive Anticipation"]
            },
            {
                step: 4,
                title: "Generate Smart Schedules",
                description: "Synthesize driver availability, route calculations, and delivery windows into an optimized master schedule for the entire fleet.",
                tools: ["Creative Synthesis"]
            }
        ]
    },
    {
        id: "retail",
        name: "Retail",
        company: "Starbucks",
        problem: "Where should we open new stores to maximize foot traffic and attract our target customer demographic?",
        icon: <Users className="h-5 w-5" />,
        steps: [
            {
                step: 1,
                title: "Define the 'Ideal Customer'",
                description: "Analyze existing customer data to build a rich profile of the target demographic, going beyond simple age and income.",
                tools: ["Contextual Understanding", "Dimensional Analysis"]
            },
            {
                step: 2,
                title: "Score Potential Locations",
                description: "Compare the demographic data of potential new neighborhoods against the 'ideal customer' profile to generate a similarity score.",
                tools: ["Comparative Analysis"]
            },
            {
                step: 3,
                title: "Ask 'What If?'",
                description: "Use inquiry to explore edge cases and potential risks. What if a competitor opens nearby? What is the impact of a new subway station?",
                tools: ["Emergent Inquiry"]
            },
            {
                step: 4,
                title: "Predict Success",
                description: "Synthesize location scores, inquiry results, and historical store performance data to forecast the potential success of a new location.",
                tools: ["Creative Synthesis", "Adaptive Anticipation"]
            }
        ]
    },
    {
        id: "real-estate",
        name: "Real Estate",
        company: "McDonald's",
        problem: "How can we identify undervalued neighborhoods that are poised for gentrification and growth to make strategic real estate investments?",
        icon: <TrendingUp className="h-5 w-5" />,
        steps: [
            {
                step: 1,
                title: "Identify Gentrification Indicators",
                description: "Analyze news, social media, and city planning documents to understand the linguistic markers and events that signal a neighborhood is changing.",
                tools: ["Contextual Understanding", "Emergent Inquiry"]
            },
            {
                step: 2,
                title: "Measure Semantic Change Over Time",
                description: "Track how the description of a neighborhood changes over months or years. Does 'up-and-coming' become 'vibrant'? Does 'quiet' become 'lively'?",
                tools: ["Dimensional Analysis"]
            },
            {
                step: 3,
                title:"Compare Neighborhood Trajectories",
                description: "Analyze the vector trajectory of a target neighborhood against the known trajectories of previously gentrified areas to find a match.",
                tools: ["Comparative Analysis"]
            },
            {
                step: 4,
                title: "Forecast Growth Potential",
                description: "Based on the strength of the trajectory match and the velocity of semantic change, predict the future growth and investment potential.",
                tools: ["Adaptive Anticipation"]
            }
        ]
    },
    {
        id: "finance",
        name: "Finance",
        company: "Bridgewater",
        problem: "How can we evaluate the risk and return of an investment portfolio by understanding its elemental components?",
        icon: <DollarSign className="h-5 w-5" />,
        steps: [
            {
                step: 1,
                title: "Define Portfolio & Market Vectors",
                description: "Represent a portfolio as a vector of asset quantities (P) and the market as a vector of asset prices (V).",
                tools: ["Dimensional Analysis"]
            },
            {
                step: 2,
                title: "Calculate Total Value (Dot Product)",
                description: "Calculate the total portfolio value by taking the dot product of the portfolio vector and the price vector (P · V). This projects your holdings onto market prices.",
                tools: ["Comparative Analysis"]
            },
            {
                step: 3,
                title: "Model Future Scenarios",
                description: "Generate potential future market price vectors (V_future) based on different economic conditions (e.g., high inflation, recession).",
                tools: ["Creative Synthesis"]
            },
            {
                step: 4,
                title: "Anticipate Risk & Opportunity",
                description: "Run dot products against future scenarios (P · V_future) to forecast potential gains or losses and identify which assets contribute most to volatility.",
                tools: ["Adaptive Anticipation"]
            }
        ]
    }
]

const observations = [
    { name: "Difference (Vector Subtraction)", icon: <Minus /> },
    { name: "Correlation (Vector Projection)", icon: <Maximize /> },
    { name: "Relation/Comparison (Dot Product/Cosine Similarity)", icon: <GitCompare /> },
    { name: "Negation (Inverse Vector)", icon: <Replace /> },
    { name: "Scalar Interaction (Ratio/Degree/Severity)", icon: <Sigma /> },
]

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Dashboard" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="relative isolate overflow-hidden rounded-lg border bg-background">
           <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#22404_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
          <div className="p-8 md:p-12">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-headline tracking-tight sm:text-6xl">
                Deconstructing Complexity
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Iconic companies can be seen as complex systems built from simple algorithms. Below are project briefs for famous businesses. See how MS Pilot's tools can be composed to build their core logic.
              </p>
            </div>
          </div>
        </div>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">The Symptom of Observation</CardTitle>
                <CardDescription>Every decision made by the system is a symptom of an observation based on these vectors. This establishes the principle that the creation of algorithms is the selection of the correct geometric operation.</CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="space-y-2">
                    {observations.map((obs) => (
                        <li key={obs.name} className="flex items-center gap-2 text-sm">
                            {React.cloneElement(obs.icon, { className: 'h-4 w-4 text-primary'})}
                            <span>{obs.name}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>

        <Tabs defaultValue={briefs[0].id} className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 h-auto">
                {briefs.map((brief) => (
                    <TabsTrigger key={brief.id} value={brief.id} className="flex gap-2 items-center">
                        {brief.icon}
                        {brief.name}
                    </TabsTrigger>
                ))}
            </TabsList>
            {briefs.map((brief) => (
                <TabsContent key={brief.id} value={brief.id} className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl">Project Brief: {brief.company}</CardTitle>
                            <CardDescription>{brief.problem}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                             {brief.steps.map((step) => (
                                <Card key={step.step} className="overflow-hidden">
                                    <div className="p-6">
                                        <p className="text-sm font-semibold text-primary">STEP {step.step}</p>
                                        <h3 className="mt-1 text-xl font-headline">{step.title}</h3>
                                        <p className="text-muted-foreground mt-2">{step.description}</p>
                                    </div>
                                    <div className="bg-muted/50 px-6 py-3">
                                        <h4 className="text-xs font-semibold mb-2 text-muted-foreground">TOOLS FOR THIS STEP</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {step.tools.map(toolName => {
                                                const tool = features.find(f => f.title === toolName);
                                                if (!tool) return null;
                                                return (
                                                    <Link key={tool.title} href={tool.href}>
                                                        <div className="flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs hover:bg-accent">
                                                            {React.cloneElement(tool.icon, { className: 'h-3 w-3 text-primary'})}
                                                            <span className="font-medium">{tool.title}</span>
                                                        </div>
                                                    </Link>
                                                )
                                            })}
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </CardContent>
                    </Card>
                </TabsContent>
            ))}
        </Tabs>
        
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Read the White Paper</CardTitle>
                <CardDescription>Explore the core philosophy behind MS Pilot and the creation of algorithms through vector concepts.</CardDescription>
            </CardHeader>
            <CardContent>
                <Link href="/whitepaper">
                    <Button>
                        <BookText className="mr-2 h-4 w-4" />
                        Read Now
                    </Button>
                </Link>
            </CardContent>
        </Card>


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
