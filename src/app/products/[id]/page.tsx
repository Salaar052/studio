
import { products } from '@/app/data';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Heart } from 'lucide-react';

export default function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:px-6 md:py-12">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          <div className="aspect-square w-full">
            <Image
              src={product.image.imageUrl}
              alt={product.image.description}
              width={800}
              height={800}
              className="w-full h-full object-cover rounded-lg shadow-lg"
              data-ai-hint={product.image.imageHint}
            />
          </div>
          <div className="flex flex-col justify-center">
            <h1 className="font-headline text-3xl md:text-4xl lg:text-5xl font-bold text-primary">
              {product.title}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              {product.description}
            </p>
            <p className="mt-6 text-3xl font-bold text-primary">{`Rs ${product.price}`}</p>
            <div className="mt-8 flex items-center gap-4">
              <Button size="lg" className="flex-grow">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
              <Button size="lg" variant="outline">
                <Heart className="h-5 w-5" />
                <span className="sr-only">Add to Wishlist</span>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
