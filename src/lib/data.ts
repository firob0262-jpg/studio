import type { Medication } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const getImage = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    if (!image) {
        return {
            imageUrl: "https://picsum.photos/seed/placeholder/400/300",
            imageHint: "placeholder image"
        }
    }
    return {
        imageUrl: image.imageUrl,
        imageHint: image.imageHint
    };
}

export const medications: Medication[] = [
  {
    id: 'med-1',
    name: 'Paracétamol 500mg',
    description: 'Analgésique et antipyrétique pour soulager la douleur et la fièvre.',
    price: 2.99,
    stock: 150,
    expirationDate: '2025-12-31',
    ...getImage('medication-1')
  },
  {
    id: 'med-2',
    name: 'Ibuprofène 400mg',
    description: 'Anti-inflammatoire non stéroïdien (AINS) utilisé pour traiter la douleur, la fièvre et l\'inflammation.',
    price: 4.50,
    stock: 80,
    expirationDate: '2026-06-30',
    ...getImage('medication-4')
  },
  {
    id: 'med-3',
    name: 'Sirop TouxSèche',
    description: 'Calme les toux sèches et les irritations de la gorge.',
    price: 7.25,
    stock: 45,
    expirationDate: '2025-08-01',
    ...getImage('medication-2')
  },
  {
    id: 'med-4',
    name: 'Crème Hydrocortisone',
    description: 'Pour le traitement des irritations cutanées, des éruptions et des démangeaisons.',
    price: 5.99,
    stock: 60,
    expirationDate: '2024-11-30',
    ...getImage('medication-3')
  },
  {
    id: 'med-5',
    name: 'Multivitamines A-Z',
    description: 'Complément alimentaire complet pour soutenir la santé générale.',
    price: 12.00,
    stock: 120,
    expirationDate: '2026-01-15',
    ...getImage('medication-5')
  },
  {
    id: 'med-6',
    name: 'Antihistaminique XYZ',
    description: 'Soulage les symptômes d\'allergies comme les éternuements et le nez qui coule.',
    price: 8.75,
    stock: 75,
    expirationDate: '2025-05-20',
    ...getImage('medication-1')
  },
  {
    id: 'med-7',
    name: 'Ventoline 100µg',
    description: 'Inhalateur pour soulager les crises d\'asthme et la bronchite.',
    price: 15.50,
    stock: 30,
    expirationDate: '2025-09-01',
    ...getImage('medication-6')
  },
  {
    id: 'med-8',
    name: 'Aspirine 100mg',
    description: 'Utilisé pour la prévention des maladies cardiovasculaires.',
    price: 3.49,
    stock: 200,
    expirationDate: '2026-10-01',
    ...getImage('medication-4')
  },
];
