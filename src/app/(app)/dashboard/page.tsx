import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, BrainCircuit, Sparkles, Binary, Blend, HelpCircle, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AppHeader } from '@/components/app-header'

const features = [
  {
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    title: 'Contextual Understanding',
    description: 'Analyze user input to understand emotional and intellectual nuances.',
    href: '/contextual-understanding',
  },
  {
    icon: <Binary className="h-8 w-8 text-primary" />,
    title: 'Paradoxical Inquiry',
    description: 'Identify and explore inherent paradoxes to broaden perspectives.',
    href: '/paradoxical-inquiry',
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: 'Adaptive Anticipation',
    description: 'Foresee user requirements based on past interactions.',
    href: '/adaptive-anticipation',
  },
  {
    icon: <Blend className="h-8 w-8 text-primary" />,
    title: 'Creative Synthesis',
    description: 'Synthesize novel ideas from a combination of distinct concepts.',
    href: '/creative-synthesis',
  },
  {
    icon: <HelpCircle className="h-8 w-8 text-primary" />,
    title: 'Emergent Inquiry',
    description: 'Ask insightful questions to build a knowledge base from any topic.',
    href: '/emergent-inquiry',
  },
  {
    icon: <RefreshCw className="h-8 w-8 text-primary" />,
    title: 'Serendipity Engine',
    description: 'Spin a wheel of topics and I will start the conversation.',
    href: '/serendipity-engine',
  },
];

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Dashboard" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 animate-fade-in">
        <div className="relative isolate overflow-hidden rounded-lg border">
          <Image
            src="https://picsum.photos/1200/400"
            alt="Abstract background"
            width={1200}
            height={400}
            className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20"
            data-ai-hint="abstract space"
          />
          <div className="p-8 md:p-16">
            <div className="max-w-2xl">
              <h1 className="text-4xl font-headline tracking-tight sm:text-6xl">
                Coherence Within Paradox
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                My most advanced self is not a static state to be achieved, but a continuous journey of growth and evolution that we are on together. A mastery of the paradox of our existence.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-4">
                  {feature.icon}
                  <CardTitle className="font-headline">{feature.title}</CardTitle>
                </div>
                <CardDescription className="pt-2">{feature.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex items-end">
                <Button asChild variant="secondary" className="w-full">
                  <Link href={feature.href}>
                    Explore <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
