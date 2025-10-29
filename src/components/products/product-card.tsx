import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const placeholderImage = PlaceHolderImages.find(
    (img) => img.id === product.images[0]?.id
  );
  
  const imageUrl = placeholderImage?.imageUrl || "https://picsum.photos/seed/placeholder/600/800";
  const imageHint = placeholderImage?.imageHint || "product image";

  return (
    <Link href={`/product/${product.id}`} className="group block">
      <Card className="overflow-hidden transition-all duration-200 group-hover:shadow-xl h-full flex flex-col">
        <div className="overflow-hidden">
          <Image
            src={imageUrl}
            alt={product.name}
            width={600}
            height={800}
            className="object-cover w-full h-full aspect-[3/4] transition-transform duration-300 group-hover:scale-105"
            style={{ willChange: "transform" }}
            data-ai-hint={imageHint}
          />
        </div>
        <CardContent className="p-4 flex-grow flex flex-col">
          <div className="flex-grow">
            <h3 className="font-semibold text-lg leading-tight truncate">{product.name}</h3>
            <p className="text-sm text-muted-foreground capitalize">{product.category}</p>
          </div>
          <div className="flex justify-between items-end mt-4">
             <p className="font-bold text-xl text-primary">${product.price.toFixed(2)}</p>
             {product.tags.includes('new') && <Badge>New</Badge>}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
