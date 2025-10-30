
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
import { useMemo } from 'react';
import { cn } from '@/lib/utils';
import { Product } from '@/lib/types';

function ProductGridSkeleton() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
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
  const category = params.category as string;
  const validCategories = ['men', 'women', 'kids', 'featured', 'all'];

  const filteredProducts = useMemo(() => {
    if (category === 'all') {
      return products;
    }
    return products.filter((p) => p.category === category);
  }, [category]);


  if (!validCategories.includes(category)) {
    notFound();
  }

  const categoryName = category.charAt(0).toUpperCase() + category.slice(1);

  const isMenCategory = category === 'men';
  const isWomenCategory = category === 'women';
  const isKidsCategory = category === 'kids';

  return (
    <div className={cn("relative container py-8 transition-all duration-300 overflow-hidden", 
      isMenCategory && "bg-gradient-to-br from-black via-blue-900/50 to-black dark:from-black dark:via-blue-950/70 dark:to-black rounded-3xl my-4",
      isWomenCategory && "bg-gradient-to-br from-rose-100 via-violet-200 to-amber-50 dark:from-rose-900/50 dark:via-violet-900/50 dark:to-amber-900/50 rounded-3xl my-4 bg-[length:200%_200%] animate-gradient-flow",
      isKidsCategory && "bg-gradient-to-br from-sky-200 via-yellow-100 to-sky-200 dark:from-sky-900/50 dark:via-yellow-900/50 dark:to-sky-900/50 rounded-3xl my-4 kids-bg-animate"
    )}>
       <div className="relative z-10">
        <Breadcrumb className="mb-8">
            <BreadcrumbList>
            <BreadcrumbItem>
                <BreadcrumbLink href="/" className={cn(isMenCategory && "text-white/60 hover:text-white", isWomenCategory && "text-foreground/60 hover:text-foreground")}>Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className={cn(isMenCategory && "text-white/60", isWomenCategory && "text-foreground/60")} />
            <BreadcrumbItem>
                <BreadcrumbLink href="/shop/featured" className={cn(isMenCategory && "text-white/60 hover:text-white", isWomenCategory && "text-foreground/60 hover:text-foreground")}>Shop</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className={cn(isMenCategory && "text-white/60", isWomenCategory && "text-foreground/60")} />
            <BreadcrumbItem>
                <BreadcrumbPage className={cn(isMenCategory && "text-white", isWomenCategory && "text-foreground")}>{categoryName}</BreadcrumbPage>
            </BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>
        
        <h1 className={cn("text-3xl font-bold tracking-tight mb-2", isMenCategory && "text-white animate-text-glow", isWomenCategory && "text-foreground", isKidsCategory && "text-foreground")}>{categoryName} Collection</h1>
        <p className={cn("text-muted-foreground mb-8", isMenCategory && "text-white/80", isWomenCategory && "text-foreground/80")}>
            Explore our curated collection of apparel for {categoryName.toLowerCase()}.
        </p>

        {/* TODO: Add filtering and sorting UI here */}
        
        {filteredProducts.length > 0 ? (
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
       </div>
    </div>
  );
}
