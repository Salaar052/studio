'use client';

import Image from 'next/image';
import type { Product } from '@/app/data';
import {
  Card,
  CardContent,
  CardFooter,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className="group">
      <Card className="flex h-full flex-col overflow-hidden rounded-lg border-none shadow-none transition-shadow duration-300 ease-in-out hover:shadow-xl">
        <CardContent className="relative p-0">
          <div className="aspect-[6/7] w-full overflow-hidden">
            <Image
              src={product.image.imageUrl}
              alt={product.image.description}
              width={600}
              height={700}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={product.image.imageHint}
            />
          </div>
          <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
            <Button
              size="icon"
              variant="outline"
              className="rounded-full"
              asChild
            >
              <div
                onClick={(e) => {
                  e.preventDefault();
                  alert('Added to cart!');
                }}
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="sr-only">Add to Cart</span>
              </div>
            </Button>
          </div>
        </CardContent>
        <CardFooter className="flex flex-1 flex-col items-start gap-2 p-4">
          <CardTitle className="font-headline text-lg font-medium">
            {product.title}
          </CardTitle>
          <p className="font-semibold text-primary">{`Rs ${product.price}`}</p>
        </CardFooter>
      </Card>
    </Link>
  );
}
