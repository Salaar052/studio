import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { HeroCarousel } from '@/components/hero-carousel';
import { ProductCard } from '@/components/product-card';
import { products } from '@/app/data';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <HeroCarousel />
        <section className="container mx-auto px-4 py-16 sm:py-24 md:px-6">
          <div className="mb-12 flex items-center justify-between">
            <h2 className="text-3xl font-bold font-headline text-primary md:text-4xl">
              Featured Products
            </h2>
            <Button variant="link" asChild>
              <Link href="/products">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
