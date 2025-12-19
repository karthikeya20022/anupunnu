export type Product = {
  id: string;
  name: string;
  price: number;
  category: 'Rice' | 'Atta' | 'Dals' | 'Oils' | 'Spices' | 'Snacks' | 'Daily Needs';
  imageUrl: string;
  description: string;
};
