import Image from 'next/image';
import type { Product } from '@/app/data';
import {
  Card,
  CardContent,
  CardFooter,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const whatsappNumber = '920000000000'; // Using a placeholder number as requested
  const message = `Hello, I’m interested in this product: ${product.title}`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <Card className="flex flex-col overflow-hidden rounded-lg shadow-lg transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-xl">
      <CardContent className="p-0">
        <div className="aspect-[6/7] w-full overflow-hidden">
          <Image
            src={product.image.imageUrl}
            alt={product.image.description}
            width={600}
            height={700}
            className="h-full w-full object-cover"
            data-ai-hint={product.image.imageHint}
          />
        </div>
      </CardContent>
      <CardFooter className="flex flex-1 flex-col items-start gap-4 p-4">
        <div className="flex-1">
          <CardTitle className="font-headline text-lg">{product.title}</CardTitle>
          <p className="mt-2 text-base font-semibold text-primary">
            {product.price}
          </p>
        </div>
        <Button
          asChild
          className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
        >
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="mr-2 h-5 w-5" />
            Contact on WhatsApp
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
