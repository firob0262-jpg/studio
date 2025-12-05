'use client';

import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

interface MedicationSearchProps {
  onSearchChange: (query: string) => void;
}

export default function MedicationSearch({ onSearchChange }: MedicationSearchProps) {
  return (
    <div className="relative max-w-xl mx-auto">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
      <Input
        type="search"
        placeholder="Rechercher un médicament..."
        className="w-full pl-12 py-3 h-12 text-base rounded-full shadow-sm"
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
}
