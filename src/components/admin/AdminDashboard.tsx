'use client';

import { useState, useEffect } from 'react';
import type { Medication } from '@/lib/types';
import { medications as initialMedications } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import MedicationTable from './MedicationTable';
import AddMedicationDialog from './AddMedicationDialog';

export default function AdminDashboard() {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingMedication, setEditingMedication] = useState<Medication | null>(null);

  useEffect(() => {
    // In a real app, you would fetch from Firestore
    setMedications(initialMedications);
  }, []);

  const handleSaveMedication = (medication: Medication) => {
    // In a real app, this would be an API call to Firestore
    if (editingMedication) {
      setMedications(meds => meds.map(m => m.id === medication.id ? medication : m));
    } else {
      setMedications(meds => [{ ...medication, id: `med-${Date.now()}` }, ...meds]);
    }
  };

  const handleDeleteMedication = (id: string) => {
    // In a real app, this would be an API call to Firestore
    setMedications(meds => meds.filter(m => m.id !== id));
  };
  
  const handleOpenEditDialog = (medication: Medication) => {
    setEditingMedication(medication);
    setIsDialogOpen(true);
  };
  
  const handleOpenAddDialog = () => {
    setEditingMedication(null);
    setIsDialogOpen(true);
  };

  return (
    <div className="container mx-auto px-4 py-8 md:px-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Gestion des Médicaments</h1>
        <Button onClick={handleOpenAddDialog}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Ajouter un médicament
        </Button>
      </div>
      <MedicationTable
        medications={medications}
        onEdit={handleOpenEditDialog}
        onDelete={handleDeleteMedication}
      />
      <AddMedicationDialog
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        onSave={handleSaveMedication}
        medicationToEdit={editingMedication}
      />
    </div>
  );
}
