'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { handleGenerateTagline } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sparkles, Wand2 } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

const initialState = {
  data: null,
  error: null,
};

function GenerateButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <Sparkles className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Generate Tagline
        </>
      )}
    </Button>
  );
}

export default function TaglineGenerator() {
  const [state, formAction] = useFormState(handleGenerateTagline, initialState);
  const { pending } = useFormStatus();
  
  return (
    <section id="ai-tagline" className="py-20 sm:py-32 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-2xl">
            <form action={formAction}>
              <CardHeader className="text-center">
                <CardTitle className="text-4xl font-extrabold text-primary font-headline">AI Tagline Generator</CardTitle>
                <CardDescription className="text-lg mt-2">
                  Generate a fresh, relevant tagline for any company using AI. Updated quarterly with the latest market trends.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Company Name</Label>
                  <Input id="companyName" name="companyName" defaultValue="LogikSutra AI" />
                </div>
                <GenerateButton />
              </CardContent>
            </form>
            <CardFooter>
                <div className="w-full h-24 p-4 border-dashed border-2 rounded-lg flex items-center justify-center bg-background">
                  {pending ? (
                     <div className="space-y-2 w-full">
                       <Skeleton className="h-4 w-3/4" />
                       <Skeleton className="h-4 w-1/2" />
                     </div>
                  ) : state.error ? (
                    <p className="text-destructive text-center">{state.error}</p>
                  ) : state.data?.tagline ? (
                    <p className="text-xl font-semibold text-primary text-center">
                      &ldquo;{state.data.tagline}&rdquo;
                    </p>
                  ) : (
                    <p className="text-muted-foreground text-center">Your generated tagline will appear here.</p>
                  )}
                </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}
