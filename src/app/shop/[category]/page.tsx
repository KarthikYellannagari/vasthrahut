import { products } from "@/lib/products";
import { ProductCard } from "@/components/products/product-card";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { notFound } from "next/navigation";

type CategoryPageProps = {
  params: {
    category: string;
  };
};

export async function generateMetadata({ params }: CategoryPageProps) {
    const categoryName = params.category.charAt(0).toUpperCase() + params.category.slice(1);
    return {
        title: `${categoryName} Collection - Vasthrahut`,
        description: `Shop the latest ${categoryName} fashion at Vasthrahut.`,
    }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const { category } = params;
  const validCategories = ["men", "women", "kids", "featured"];

  if (!validCategories.includes(category)) {
    notFound();
  }

  const filteredProducts = products.filter(
    (product) => product.category === category || (category === 'featured' && product.category === 'featured')
  );
  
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
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-16">
            <h2 className="text-2xl font-semibold">No Products Found</h2>
            <p className="text-muted-foreground mt-2">
                There are currently no products in the {categoryName} collection.
            </p>
        </div>
      )}
    </div>
  );
}
