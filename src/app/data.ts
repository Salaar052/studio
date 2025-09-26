import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { PlaceHolderImages } from '@/lib/placeholder-images';

function getImage(id: string): ImagePlaceholder {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    // In a real app, you'd want more robust error handling
    return {
      id: 'not-found',
      imageUrl: 'https://picsum.photos/seed/error/600/700',
      description: 'Image not found',
      imageHint: 'error placeholder',
    };
  }
  return image;
}

export type Product = {
  id: string;
  title: string;
  price: string;
  image: ImagePlaceholder;
};

export const products: Product[] = [
  {
    id: '1',
    title: 'Elegant Oak Chair',
    price: '$180.00',
    image: getImage('product-1'),
  },
  {
    id: '2',
    title: 'Plush Velvet Sofa',
    price: '$750.00',
    image: getImage('product-2'),
  },
  {
    id: '3',
    title: 'Carrara Marble Table',
    price: '$1200.00',
    image: getImage('product-3'),
  },
  {
    id: '4',
    title: 'Minimalist Bookshelf',
    price: '$320.00',
    image: getImage('product-4'),
  },
  {
    id: '5',
    title: 'Arc Floor Lamp',
    price: '$250.00',
    image: getImage('product-5'),
  },
  {
    id: '6',
    title: 'Mahogany King Bed',
    price: '$1500.00',
    image: getImage('product-6'),
  },
  {
    id: '7',
    title: 'Modern Executive Desk',
    price: '$600.00',
    image: getImage('product-7'),
  },
  {
    id: '8',
    title: 'Rustic Dining Set',
    price: '$950.00',
    image: getImage('product-8'),
  },
];

export const carouselImages: ImagePlaceholder[] = [
  getImage('carousel-1'),
  getImage('carousel-2'),
  getImage('carousel-3'),
];
