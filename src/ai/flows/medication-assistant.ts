'use server';
/**
 * @fileOverview Un assistant IA pour trouver des médicaments.
 *
 * - findMedications - Une fonction qui recherche des médicaments en fonction d'une requête.
 * - MedicationAssistantInput - Le type d'entrée pour la fonction findMedications.
 * - MedicationAssistantOutput - Le type de retour pour la fonction findMedications.
 */

import { ai } from '@/ai/genkit';
import { medications } from '@/lib/data';
import { z } from 'genkit';

const MedicationAssistantInputSchema = z.object({
  query: z.string().describe("La requête de l'utilisateur pour trouver un médicament."),
});
export type MedicationAssistantInput = z.infer<typeof MedicationAssistantInputSchema>;

const MedicationInfoSchema = z.object({
  id: z.string().describe('ID du médicament.'),
  name: z.string().describe('Nom du médicament.'),
  reason: z.string().describe("Raison pour laquelle ce médicament est suggéré."),
});

const MedicationAssistantOutputSchema = z.object({
  response: z
    .string()
    .describe(
      "Une réponse textuelle amicale et utile à l'utilisateur, expliquant les suggestions."
    ),
  suggestedMedications: z
    .array(MedicationInfoSchema)
    .describe('Une liste de médicaments suggérés en fonction de la requête.'),
});
export type MedicationAssistantOutput = z.infer<typeof MedicationAssistantOutputSchema>;

export async function findMedications(
  input: MedicationAssistantInput
): Promise<MedicationAssistantOutput> {
  return medicationAssistantFlow(input);
}

const medicationList = medications.map(m => ({ id: m.id, name: m.name, description: m.description }));

const prompt = ai.definePrompt({
  name: 'medicationAssistantPrompt',
  input: { schema: MedicationAssistantInputSchema },
  output: { schema: MedicationAssistantOutputSchema },
  prompt: `Vous êtes un assistant pharmaceutique IA pour une pharmacie en ligne appelée PharmaConnect. Votre rôle est d'aider les utilisateurs à trouver des médicaments en fonction de leurs symptômes ou de leurs besoins.

Voici la liste des médicaments disponibles :
${JSON.stringify(medicationList, null, 2)}

Requête de l'utilisateur : {{{query}}}

Votre tâche :
1. Analysez la requête de l'utilisateur.
2. Identifiez les médicaments pertinents de la liste qui correspondent à la requête.
3. Générez une réponse textuelle amicale et conversationnelle. Expliquez pourquoi vous suggérez certains médicaments. Si aucun médicament ne correspond, informez poliment l'utilisateur.
4. Remplissez le champ 'suggestedMedications' avec les détails des médicaments correspondants. Pour chaque médicament, fournissez une brève 'reason' pour laquelle il est recommandé.
5. Ne suggérez que des médicaments de la liste fournie.
6. Assurez-vous que votre réponse est uniquement en français.
7. Ajoutez une clause de non-responsabilité à la fin de votre réponse : "Ceci est une suggestion de l'IA. Consultez toujours un professionnel de la santé avant de prendre un nouveau médicament."`,
});

const medicationAssistantFlow = ai.defineFlow(
  {
    name: 'medicationAssistantFlow',
    inputSchema: MedicationAssistantInputSchema,
    outputSchema: MedicationAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
