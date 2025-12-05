export interface Medication {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  expirationDate: string;
  imageUrl: string;
  imageHint: string;
}

export type User = {
  name: string;
  email: string;
  avatarUrl?: string;
};
