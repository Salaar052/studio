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
  description: string;
  category: string;
};

// In a real application, this data would likely be fetched from an API.
// Example API endpoint: /api/products
export const products: Product[] = [
  {
    id: '1',
    title: 'Elegant Oak Chair',
    price: '18,000',
    image: getImage('product-1'),
    description:
      'A timeless piece, this oak chair combines classic design with modern ergonomics for ultimate comfort and style. Perfect for any room.',
    category: 'Chairs',
  },
  {
    id: '2',
    title: 'Plush Velvet Sofa',
    price: '75,000',
    image: getImage('product-2'),
    description:
      'Indulge in luxury with our plush velvet sofa. Its rich texture and deep cushioning offer unparalleled comfort, making it the centerpiece of your living room.',
    category: 'Sofas',
  },
  {
    id: '3',
    title: 'Carrara Marble Table',
    price: '120,000',
    image: getImage('product-3'),
    description:
      'Elevate your dining experience with this stunning Carrara marble table. Its elegant veining and polished surface bring a touch of sophistication to any meal.',
    category: 'Tables',
  },
  {
    id: '4',
    title: 'Minimalist Bookshelf',
    price: '32,000',
    image: getImage('product-4'),
    description:
      'Organize your space with this sleek, minimalist bookshelf. Its clean lines and simple design provide ample storage without overwhelming the room.',
    category: 'Storage',
  },
  {
    id: '5',
    title: 'Arc Floor Lamp',
    price: '25,000',
    image: getImage('product-5'),
    description:
      'Illuminate your home with the stylish Arc Floor Lamp. Its graceful curve and modern design provide both functional lighting and a sculptural element.',
    category: 'Lighting',
  },
  {
    id: '6',
    title: 'Mahogany King Bed',
    price: '150,000',
    image: getImage('product-6'),
    description:
      'Sleep in splendor with our Mahogany King Bed. The rich wood and stately design create a warm, inviting atmosphere for a restful night.',
    category: 'Beds',
  },
  {
    id: '7',
    title: 'Modern Executive Desk',
    price: '60,000',
    image: getImage('product-7'),
    description:
      'Work in style with this modern executive desk. Featuring a spacious work surface and integrated storage, it combines functionality with a sharp, contemporary look.',
    category: 'Tables',
  },
  {
    id: '8',
    title: 'Rustic Dining Set',
    price: '95,000',
    image: getImage('product-8'),
    description:
      'Gather your family around this charming rustic dining set. Crafted from solid wood, its warm finish and sturdy construction are perfect for daily meals and special occasions.',
    category: 'Dining',
  },
];

export const carouselImages: ImagePlaceholder[] = [
  getImage('carousel-1'),
  getImage('carousel-2'),
  getImage('carousel-3'),
];

export const navLinks = [
  { href: '/?category=Sofas', label: 'Sofas' },
  { href: '/?category=Beds', label: 'Beds' },
  { href: '/?category=Chairs', label: 'Chairs' },
  { href: '/?category=Tables', label: 'Tables' },
  { href: '/?category=Dining', label: 'Dining' },
  { href: '/?category=Storage', label: 'Storage' },
  { href: '/?category=Lighting', label: 'Lighting' },
];
