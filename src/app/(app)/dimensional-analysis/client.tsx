
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Wand2, Link as LinkIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { dimensionalAnalysis, type DimensionalAnalysisOutput } from '@/ai/flows/dimensional-analysis';
import { Progress } from '@/components/ui/progress';

const formSchema = z.object({
  problemA: z.string().min(10, {
    message: 'Please enter at least 10 characters.',
  }),
  problemB: z.string().min(10, {
    message: 'Please enter at least 10 characters.',
  }),
});

export default function DimensionalAnalysisClient() {
  const [result, setResult] = useState<DimensionalAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      problemA: '',
      problemB: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const output = await dimensionalAnalysis(values);
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        title: 'An error occurred.',
        description: 'Failed to get analysis. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
       <Card>
            <CardHeader>
                <CardTitle>Entanglement Measurement</CardTitle>
                <CardDescription>Enter two seemingly different problems to reveal their shared algorithmic core.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="problemA"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Problem A</FormLabel>
                            <FormControl>
                            <Textarea
                                placeholder="e.g., 'Making a burger faster'"
                                className="min-h-[100px] resize-none"
                                {...field}
                            />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="problemB"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Problem B</FormLabel>
                            <FormControl>
                            <Textarea
                                placeholder="e.g., 'Improving car manufacturing efficiency'"
                                className="min-h-[100px] resize-none"
                                {...field}
                            />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    </div>
                    <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? (
                        <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Analyzing...
                        </>
                    ) : (
                        <>
                        <Wand2 className="mr-2 h-4 w-4" />
                        Measure Entanglement
                        </>
                    )}
                    </Button>
                </form>
                </Form>
            </CardContent>
        </Card>
      
        {result && (
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle className="font-headline">Analysis Result</CardTitle>
              <CardDescription>The underlying algorithmic connection between the two problems.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <div className="flex justify-between items-baseline">
                        <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2"><LinkIcon className="h-4 w-4" />Entanglement Score</h3>
                        <p className={`font-mono text-lg font-bold text-primary`}>
                            {result.entanglementScore.toFixed(4)}
                        </p>
                    </div>
                    <Progress value={result.entanglementScore * 100} />
                    <div className="flex justify-between items-baseline text-xs text-muted-foreground">
                        <span>Unrelated</span>
                        <span>Identical</span>
                    </div>
                </div>

              <div>
                <h3 className="font-semibold">Explanation of Entanglement</h3>
                <p className="text-muted-foreground whitespace-pre-wrap">{result.analysis}</p>
              </div>
            </CardContent>
          </Card>
        )}
    </div>
  );
}
