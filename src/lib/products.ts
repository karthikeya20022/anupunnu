import type { Product } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImageUrl = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  return image ? image.imageUrl : 'https://picsum.photos/seed/error/400/400';
};

export const products: Product[] = [
  {
    id: 'rice-1kg',
    name: 'Sona Masoori Rice',
    price: 60,
    category: 'Rice',
    imageUrl: getImageUrl('rice-product'),
    description: 'Premium quality Sona Masoori rice, perfect for daily meals. 1kg pack.',
  },
  {
    id: 'rice-5kg',
    name: 'Basmati Rice',
    price: 550,
    category: 'Rice',
    imageUrl: getImageUrl('rice-product'),
    description: 'Aromatic long-grain Basmati rice for special occasions. 5kg pack.',
  },
  {
    id: 'atta-1kg',
    name: 'Aashirvaad Atta',
    price: 55,
    category: 'Atta',
    imageUrl: getImageUrl('atta-product'),
    description: '100% whole wheat atta, perfect for soft rotis. 1kg pack.',
  },
  {
    id: 'atta-5kg',
    name: 'Pillsbury Chakki Fresh Atta',
    price: 260,
    category: 'Atta',
    imageUrl: getImageUrl('atta-product'),
    description: 'Freshly milled whole wheat atta for your family. 5kg pack.',
  },
  {
    id: 'dal-toor-1kg',
    name: 'Toor Dal',
    price: 150,
    category: 'Dals',
    imageUrl: getImageUrl('dal-product'),
    description: 'High-protein Toor Dal, an essential in Indian kitchens. 1kg pack.',
  },
  {
    id: 'dal-moong-500g',
    name: 'Moong Dal',
    price: 80,
    category: 'Dals',
    imageUrl: getImageUrl('dal-product'),
    description: 'Easy to digest and nutritious Moong Dal. 500g pack.',
  },
  {
    id: 'oil-sunflower-1l',
    name: 'Sunflower Oil',
    price: 130,
    category: 'Oils',
    imageUrl: getImageUrl('oil-product'),
    description: 'Refined sunflower oil, light and healthy for everyday cooking. 1 litre pouch.',
  },
  {
    id: 'oil-groundnut-1l',
    name: 'Groundnut Oil',
    price: 180,
    category: 'Oils',
    imageUrl: getImageUrl('oil-product'),
    description: 'Pure groundnut oil with a nutty aroma, great for deep frying. 1 litre pouch.',
  },
  {
    id: 'spices-turmeric-100g',
    name: 'Turmeric Powder',
    price: 30,
    category: 'Spices',
    imageUrl: getImageUrl('spices-product'),
    description: 'Pure and aromatic turmeric powder with high curcumin content. 100g pack.',
  },
  {
    id: 'spices-chilli-100g',
    name: 'Red Chilli Powder',
    price: 45,
    category: 'Spices',
    imageUrl: getImageUrl('spices-product'),
    description: 'Spicy and flavorful red chilli powder to liven up your dishes. 100g pack.',
  },
  {
    id: 'snacks-chips-1',
    name: 'Classic Salted Chips',
    price: 20,
    category: 'Snacks',
    imageUrl: getImageUrl('snacks-product'),
    description: 'Crispy potato chips with a classic salted flavor. Perfect for any time.',
  },
  {
    id: 'snacks-biscuits-1',
    name: 'Marie Gold Biscuits',
    price: 30,
    category: 'Snacks',
    imageUrl: getImageUrl('snacks-product'),
    description: 'Light and crispy tea-time biscuits. 250g pack.',
  },
  {
    id: 'daily-soap-1',
    name: 'Cinthol Soap',
    price: 35,
    category: 'Daily Needs',
    imageUrl: getImageUrl('daily-needs-product'),
    description: 'Refreshing bathing soap with a lime fragrance.',
  },
  {
    id: 'daily-toothpaste-1',
    name: 'Colgate MaxFresh',
    price: 99,
    category: 'Daily Needs',
    imageUrl: getImageUrl('daily-needs-product'),
    description: 'Cooling crystals for an intensely fresh breath. 150g tube.',
  },
];

export const categories = ['All', 'Rice', 'Atta', 'Dals', 'Oils', 'Spices', 'Snacks', 'Daily Needs'] as const;
