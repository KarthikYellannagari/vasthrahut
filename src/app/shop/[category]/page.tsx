'use client';

import { ProductCard } from '@/components/products/product-card';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { notFound } from 'next/navigation';
import { products } from '@/lib/products';
import type { Product } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useState } from 'react';

type CategoryPageProps = {
  params: {
    category: string;
  };
};

function ProductGridSkeleton() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
                <div key={i} className="space-y-2">
                    <Skeleton className="aspect-[3/4] w-full rounded-2xl" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-5 w-1/4" />
                </div>
            ))}
        </div>
    )
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const { category } = params;
  const validCategories = ['men', 'women', 'kids', 'featured'];
  
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    // Simulate fetching data
    const timer = setTimeout(() => {
        const prods = products.filter((p) => p.category === category);
        setFilteredProducts(prods);
        setIsLoading(false);
    }, 500); // Simulate network delay

    return () => clearTimeout(timer);
  }, [category]);


  if (!validCategories.includes(category) && !isLoading) {
    notFound();
  }

  const categoryName = category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <div className="container py-8">
      <Breadcrumb className="mb-8">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/shop/featured">Shop</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{categoryName}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      
      <h1 className="text-4xl font-bold tracking-tight mb-2">{categoryName} Collection</h1>
      <p className="text-muted-foreground mb-8">
        Explore our curated collection of apparel for {categoryName.toLowerCase()}.
      </p>

      {/* TODO: Add filtering and sorting UI here */}
      
      {isLoading ? <ProductGridSkeleton /> : (
        <>
            {filteredProducts && filteredProducts.length > 0 ? (
                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16">
                    <h2 className="text-2xl font-semibold">No Products Found</h2>
                    <p className="text-muted-foreground mt-2">
                        There are currently no products in the {categoryName} collection.
                    </p>
                </div>
            )}
        </>
      )}
    </div>
  );
}
