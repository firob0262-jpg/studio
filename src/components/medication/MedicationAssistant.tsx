'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  findMedications,
  type MedicationAssistantOutput,
} from '@/ai/flows/medication-assistant';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { LoaderCircle, Sparkles, Wand2 } from 'lucide-react';
import { Separator } from '../ui/separator';

export default function MedicationAssistant() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MedicationAssistantOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const assistantResult = await findMedications({ query });
      setResult(assistantResult);
    } catch (e) {
      console.error(e);
      setError("Une erreur est survenue lors de la communication avec l'assistant IA.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="mb-12 shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Wand2 className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Assistant IA PharmaConnect</h2>
        </div>
        <p className="text-muted-foreground mb-4">
          Décrivez vos symptômes ou ce que vous recherchez (par ex. "j'ai mal à la tête et de la fièvre") et laissez notre IA vous guider.
        </p>
        <div className="flex w-full items-center space-x-2">
          <Input
            type="text"
            placeholder="Ex: j'ai le nez qui coule et j'éternue..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="h-12 text-base"
          />
          <Button type="submit" onClick={handleSearch} disabled={loading} size="lg" className="h-12">
            {loading ? (
              <LoaderCircle className="h-5 w-5 animate-spin" />
            ) : (
              <>
                <Sparkles className="mr-2 h-5 w-5" />
                Demander
              </>
            )}
          </Button>
        </div>

        {error && (
            <Alert variant="destructive" className="mt-6">
                <AlertTitle>Erreur</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        {result && (
          <div className='mt-6'>
            <Separator className='mb-6' />
            <div className="prose prose-blue max-w-none dark:prose-invert">
                <p className="mb-6 whitespace-pre-wrap font-sans">{result.response}</p>
                {result.suggestedMedications && result.suggestedMedications.length > 0 && (
                    <>
                        <h4 className='font-bold'>Suggestions de médicaments :</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
                        {result.suggestedMedications.map((med) => (
                            <Link href={`#${med.id}`} key={med.id} className="block">
                                <Card className="hover:shadow-md hover:border-primary transition-all">
                                    <CardContent className="p-4">
                                        <p className="font-bold text-primary">{med.name}</p>
                                        <p className="text-sm text-muted-foreground mt-1">{med.reason}</p>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                        </div>
                    </>
                )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
