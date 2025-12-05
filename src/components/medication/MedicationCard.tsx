'use client';

import Image from 'next/image';
import type { Medication } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingCart, CalendarDays, Archive } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface MedicationCardProps {
  medication: Medication;
}

export default function MedicationCard({ medication }: MedicationCardProps) {
  const isOutOfStock = medication.stock === 0;
  // Check if expiration date is within the next 3 months
  const isExpiringSoon = new Date(medication.expirationDate) < new Date(new Date().setMonth(new Date().getMonth() + 3));

  const handleAddToCart = () => {
    // In a real app, this would trigger a state update in a global cart context
    console.log(`Added ${medication.name} to cart.`);
  }

  return (
    <Card id={medication.id} className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 scroll-mt-24">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={medication.imageUrl}
            alt={medication.name}
            fill
            className="object-cover"
            data-ai-hint={medication.imageHint}
          />
        </div>
        <div className="p-4">
            <CardTitle className="text-lg leading-tight mb-2 h-12 line-clamp-2">{medication.name}</CardTitle>
            <div className="flex flex-wrap gap-2 h-6">
                {isOutOfStock && <Badge variant="destructive">En rupture</Badge>}
                {isExpiringSoon && !isOutOfStock && <Badge variant="secondary" className="bg-yellow-200 text-yellow-800 border-yellow-300">Expire bientôt</Badge>}
            </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4 pt-0">
        <p className="text-sm text-muted-foreground line-clamp-3">{medication.description}</p>
        <div className="mt-4 space-y-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
                <CalendarDays className="h-4 w-4"/>
                <span>Expire le: {new Date(medication.expirationDate).toLocaleDateString('fr-FR')}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
                <Archive className="h-4 w-4"/>
                <span>Stock: {medication.stock}</span>
            </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 flex justify-between items-center bg-secondary/30">
        <p className="text-xl font-bold text-primary">{medication.price.toFixed(2)} €</p>
        <Button onClick={handleAddToCart} disabled={isOutOfStock} className="bg-accent hover:bg-accent/80 text-accent-foreground">
          <ShoppingCart className="mr-2 h-4 w-4" />
          Ajouter
        </Button>
      </CardFooter>
    </Card>
  );
}
