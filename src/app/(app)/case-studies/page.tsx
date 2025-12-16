
'use client';

import React from 'react';
import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Home, Truck, Users, TrendingUp, DollarSign, BrainCircuit, GitCompare, Blend, Sparkles, HelpCircle, Ruler, Sigma } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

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
        ],
        summation: [
            {
                icon: <BrainCircuit className="h-5 w-5 text-primary mt-1 flex-shrink-0" />,
                title: "Semantic Decomposition",
                description: "Deconstruct the user's vague desire ('fun weekend') into its core semantic and emotional vectors.",
                formula: "f('fun weekend') -> { u, v }"
            },
            {
                icon: <GitCompare className="h-5 w-5 text-primary mt-1 flex-shrink-0" />,
                title: "Relational Comparison",
                description: "Measure the cosine similarity between the user's intent vectors and the vectors of listings/activities to find the closest matches.",
                formula: "cos(u, v_listing)"
            },
            {
                icon: <Blend className="h-5 w-5 text-primary mt-1 flex-shrink-0" />,
                title: "Creative Synthesis",
                description: "Blend the vectors of the top-matched listings and user preferences into a novel, cohesive itinerary vector.",
                formula: "blend(c_listing, c_preference) -> c_itinerary"
            },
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
        ],
        summation: [
            {
                icon: <Ruler className="h-5 w-5 text-primary mt-1 flex-shrink-0" />,
                title: "Scalar Interaction",
                description: "Use Dimensional Analysis to group delivery points (c₁...cₙ) into geographically dense clusters based on their vector proximity.",
                formula: "Σ(c₁...cₙ) -> Cluster"
            },
            {
                icon: <GitCompare className="h-5 w-5 text-primary mt-1 flex-shrink-0" />,
                title: "Relational Comparison",
                description: "Within each cluster, use Comparative Analysis to find the shortest path connecting all points by minimizing the total distance.",
                formula: "minimize Σ ||pᵢ₊₁ - pᵢ||"
            },
            {
                icon: <Sparkles className="h-5 w-5 text-primary mt-1 flex-shrink-0" />,
                title: "Adaptive Anticipation",
                description: "Project future traffic patterns and potential delays based on real-time data, allowing for predictive re-routing.",
                formula: "ƒ(V_traffic) -> V_future"
            },
            {
                icon: <Blend className="h-5 w-5 text-primary mt-1 flex-shrink-0" />,
                title: "Creative Synthesis",
                description: "Synthesize all data—clusters, paths, and predictions—into a single, optimized master schedule for the entire fleet.",
                formula: "blend(clusters, paths, ƒ(V)) -> Schedule"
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
        ],
        summation: [
             {
                icon: <Ruler className="h-5 w-5 text-primary mt-1 flex-shrink-0" />,
                title: "Concept Definition",
                description: "Define the 'ideal customer' as a multi-dimensional vector (u) based on purchase history and demographic data.",
                formula: "Customer -> u in Rⁿ"
            },
            {
                icon: <GitCompare className="h-5 w-5 text-primary mt-1 flex-shrink-0" />,
                title: "Relational Measurement",
                description: "Define a potential location by the vector of its local demographic (v) and score it by measuring the cosine similarity to the ideal customer.",
                formula: "cos(u, v_location)"
            },
            {
                icon: <Sparkles className="h-5 w-5 text-primary mt-1 flex-shrink-0" />,
                title: "Intent Projection",
                description: "Predict the location's future success (V_n+1) by analyzing the trajectory of its demographic and economic trends over time (V₁...Vₙ).",
                formula: "ƒ(V₁...Vₙ) -> Vₙ₊₁"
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
        ],
        summation: [
            {
                icon: <Ruler className="h-5 w-5 text-primary mt-1 flex-shrink-0" />,
                title: "Concept Definition Over Time",
                description: "Represent a neighborhood not as a static point, but as a series of vectors (V₁, V₂) over time, capturing its semantic evolution.",
                formula: "Neighborhood -> {V₁, V₂}"
            },
            {
                icon: <Sparkles className="h-5 w-5 text-primary mt-1 flex-shrink-0" />,
                title: "Intent Projection (Velocity)",
                description: "Calculate the neighborhood's 'gentrification velocity' (Δv) by subtracting its past vector from its present vector.",
                formula: "Δv = V₂ - V₁"
            },
            {
                icon: <GitCompare className="h-5 w-5 text-primary mt-1 flex-shrink-0" />,
                title: "Relational Comparison",
                description: "Compare the velocity vector (Δv) of the target neighborhood against the known velocity vectors of previously gentrified areas to find a match.",
                formula: "cos(Δv_target, Δv_known)"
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
        ],
        summation: [
            {
                icon: <Ruler className="h-5 w-5 text-primary mt-1 flex-shrink-0" />,
                title: "Concept Definition",
                description: "Define a portfolio as a vector of quantities (P) and the market as a vector of prices (V).",
                formula: "Portfolio -> P, Market -> V"
            },
            {
                icon: <GitCompare className="h-5 w-5 text-primary mt-1 flex-shrink-0" />,
                title: "Relational Measurement (Value)",
                description: "The total value of the portfolio is the dot product of the two vectors, projecting your assets onto the market.",
                formula: "Value = P ⋅ V"
            },
            {
                icon: <Sparkles className="h-5 w-5 text-primary mt-1 flex-shrink-0" />,
                title: "Intent Projection (Risk)",
                description: "Anticipate risk by running the dot product against a potential future price vector to simulate a future outcome.",
                formula: "Future Value = P ⋅ V_future"
            }
        ]
    }
];

const toolIcons: { [key: string]: React.ReactNode } = {
    "Contextual Understanding": <BrainCircuit className="h-4 w-4" />,
    "Comparative Analysis": <GitCompare className="h-4 w-4" />,
    "Creative Synthesis": <Blend className="h-4 w-4" />,
    "Adaptive Anticipation": <Sparkles className="h-4 w-4" />,
    "Emergent Inquiry": <HelpCircle className="h-4 w-4" />,
    "Dimensional Analysis": <Ruler className="h-4 w-4" />
};

export default function CaseStudiesPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Case Studies" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="mx-auto grid w-full max-w-4xl gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-headline">Case Studies</h1>
            <p className="text-muted-foreground">
              Explore how the core algorithms of MS Pilot can be combined to deconstruct and solve complex, real-world business problems.
            </p>
          </div>

          <Card>
            <CardContent className="p-4 md:p-6">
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
                            <div className="grid lg:grid-cols-5 gap-8">
                                <div className="lg:col-span-3">
                                    <Card className="bg-muted/30 h-full">
                                        <CardHeader>
                                            <div className="flex items-center gap-4">
                                                <div className="bg-primary/10 text-primary p-3 rounded-full">
                                                    {brief.icon}
                                                </div>
                                                <div>
                                                    <CardTitle className="font-headline">{brief.company}: {brief.name}</CardTitle>
                                                    <CardDescription>{brief.problem}</CardDescription>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="space-y-6">
                                            {brief.steps.map((step) => (
                                                <div key={step.step} className="flex items-start gap-4">
                                                    <div className="flex flex-col items-center">
                                                        <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground font-bold text-sm">
                                                            {step.step}
                                                        </div>
                                                        {step.step < brief.steps.length && <div className="w-px h-16 bg-border mt-2"></div>}
                                                    </div>
                                                    <div className="flex-1 space-y-2">
                                                        <h4 className="font-semibold text-foreground">{step.title}</h4>
                                                        <p className="text-sm text-muted-foreground">{step.description}</p>
                                                        <div className="flex flex-wrap gap-2">
                                                            {step.tools.map((tool) => (
                                                                <Link href={`/${tool.toLowerCase().replace(/ /g, '-')}`} key={tool}>
                                                                    <Button variant="outline" size="sm" className="flex items-center gap-2">
                                                                        {toolIcons[tool]}
                                                                        {tool}
                                                                    </Button>
                                                                </Link>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </CardContent>
                                    </Card>
                                </div>
                                <div className="lg:col-span-2">
                                     <Card className="h-full">
                                        <CardHeader>
                                            <CardTitle className="font-headline flex items-center gap-2">
                                                <Sigma className="h-5 w-5"/>
                                                Mathematical Summation
                                            </CardTitle>
                                            <CardDescription>The core logic of the solution.</CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            {brief.summation.map((sum) => (
                                                 <div key={sum.title} className="flex items-start gap-3">
                                                    {sum.icon}
                                                    <div>
                                                      <h4 className="font-medium">{sum.title}</h4>
                                                      <p className="text-muted-foreground text-sm">{sum.description}</p>
                                                      <p className="font-mono text-xs text-primary/80 mt-1">{sum.formula}</p>
                                                    </div>
                                                 </div>
                                            ))}
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>
                        </TabsContent>
                    ))}
                </Tabs>
            </CardContent>
           </Card>
        </div>
      </main>
    </div>
  );
}

    