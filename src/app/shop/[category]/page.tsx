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
import { notFound, useParams } from 'next/navigation';
import { products } from '@/lib/products';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useState, useMemo } from 'react';
import { cn } from '@/lib/utils';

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

export default function CategoryPage() {
  const params = useParams();
  const category = params.category as string;
  const validCategories = ['men', 'women', 'kids', 'featured'];
  
  const [isLoading, setIsLoading] = useState(true);

  const filteredProducts = useMemo(() => {
    if (category === 'all') {
      return products;
    }
    return products.filter((p) => p.category === category);
  }, [category]);


  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
        setIsLoading(false);
    }, 500); 

    return () => clearTimeout(timer);
  }, [category]);


  if (!validCategories.includes(category) && !isLoading) {
    notFound();
  }

  const categoryName = category.charAt(0).toUpperCase() + category.slice(1);

  const isMenCategory = category === 'men';

  return (
    <div className={cn("container py-8", isMenCategory && "bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-blue-900/50 dark:via-purple-900/50 dark:to-pink-900/50 rounded-3xl my-4")}>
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
