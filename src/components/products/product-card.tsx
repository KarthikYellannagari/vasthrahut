import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Star, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";
import { useCart } from "@/context/cart-context";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const initialUrl = product.images?.[0]?.url || "https://picsum.photos/seed/placeholder/800/1200";
  const imageHint = product.images?.[0]?.hint || "product image";
  
  const [imageUrl, setImageUrl] = useState(initialUrl);
  const fallbackImageUrl = "https://picsum.photos/seed/fallback/800/1200";

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[0], product.colors[0]);
  };

  return (
    <Card className="overflow-hidden transition-all duration-500 group/card h-full flex flex-col rounded-2xl bg-white/80 dark:bg-black/50 backdrop-blur-sm shadow-sm hover:shadow-xl hover:!scale-105 [transform-style:preserve-3d] hover:[transform:rotateY(10deg)_rotateX(5deg)]">
      <Link href={`/product/${product.id}`} className="group block">
        <div className="overflow-hidden aspect-[3/4] relative">
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
            style={{ willChange: "transform" }}
            data-ai-hint={imageHint}
            onError={() => {
              setImageUrl(fallbackImageUrl);
            }}
          />
          <div className="absolute top-0 right-0 m-2">
             <Button
                variant="default"
                size="icon"
                onClick={handleAddToCart}
                className="rounded-full h-10 w-10 bg-primary/80 text-primary-foreground backdrop-blur-sm opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 hover:bg-primary"
                aria-label="Add to cart"
              >
                <ShoppingCart className="h-5 w-5" />
              </Button>
          </div>
        </div>
      </Link>
      <CardContent className="p-4 flex-grow flex flex-col [transform:translateZ(40px)]">
        <div className="flex-grow">
          <h3 className="font-semibold text-lg leading-tight truncate">{product.name}</h3>
          <p className="text-sm text-muted-foreground capitalize">{product.fabric}</p>
        </div>
        <div className="flex justify-between items-end mt-4">
          <div className="px-3 py-1 bg-gradient-to-r from-primary to-secondary text-white rounded-full text-lg font-bold shadow-lg">
            ${product.price.toFixed(2)}
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400"/>
            <span className="text-sm font-medium text-muted-foreground">{product.rating.toFixed(1)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
