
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
import { useMemo, useState } from 'react';
import { cn } from '@/lib/utils';
import { Product } from '@/lib/types';
import { ProductFilter, Filters } from '@/components/products/product-filter';

function ProductGridSkeleton() {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {[...Array(10)].map((_, i) => (
                <div key={i} className="space-y-2">
                    <Skeleton className="aspect-[3/4] w-full rounded-2xl" />
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-1/4" />
                </div>
            ))}
        </div>
    )
}

export default function CategoryPage() {
  const params = useParams();
  const initialCategory = params.category as string;
  const validCategories = ['men', 'women', 'kids', 'featured', 'all'];

  const [filters, setFilters] = useState<Filters>({
    category: validCategories.includes(initialCategory) ? initialCategory : 'all',
    priceRange: [0, Math.max(...products.map(p => p.price))]
  });

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
        const categoryMatch = filters.category === 'all' || product.category === filters.category;
        const priceMatch = product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1];
        return categoryMatch && priceMatch;
    });
  }, [filters]);


  if (!validCategories.includes(initialCategory)) {
    notFound();
  }

  const handleApplyFilters = (newFilters: Filters) => {
    setFilters(newFilters);
  };

  const categoryName = filters.category.charAt(0).toUpperCase() + filters.category.slice(1);

  return (
    <div className="container py-8">
       <div className="relative z-10">
        <Breadcrumb className="mb-8">
            <BreadcrumbList>
            <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
                <BreadcrumbLink href="/shop/all">Shop</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
                <BreadcrumbPage>{categoryName}</BreadcrumbPage>
            </BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>

        <div className="flex justify-between items-center mb-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight mb-2">{categoryName} Collection</h1>
                <p className="text-muted-foreground">
                    Explore our curated collection of apparel.
                </p>
            </div>
            <ProductFilter onApplyFilters={handleApplyFilters} />
        </div>

        {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
                ))}
            </div>
        ) : (
            <div className="text-center py-16">
                <h2 className="text-2xl font-semibold">No Products Found</h2>
                <p className="mt-2">
                    Try adjusting your filters to find what you&apos;re looking for.
                </p>
            </div>
        )}
       </div>
    </div>
  );
}
