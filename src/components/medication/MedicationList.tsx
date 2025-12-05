'use client';

import { useState, useEffect, useMemo } from 'react';
import type { Medication } from '@/lib/types';
import { medications as allMedications } from '@/lib/data';
import MedicationCard from './MedicationCard';
import MedicationSearch from './MedicationSearch';
import { Skeleton } from '@/components/ui/skeleton';

export default function MedicationList() {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setMedications(allMedications);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const filteredMedications = useMemo(() => {
    return medications.filter(med =>
      med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [medications, searchQuery]);

  return (
    <div>
      <MedicationSearch onSearchChange={setSearchQuery} />
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex flex-col space-y-3">
              <Skeleton className="h-[180px] w-full rounded-xl" />
              <div className="space-y-2 p-4">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
          {filteredMedications.map(med => (
            <MedicationCard key={med.id} medication={med} />
          ))}
        </div>
      )}
       { !loading && filteredMedications.length === 0 && (
          <div className="text-center py-16 text-muted-foreground col-span-full">
            <p className="text-lg">Aucun médicament ne correspond à votre recherche.</p>
          </div>
        )}
    </div>
  );
}
