
import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Star, ShoppingCart, Check } from "lucide-react";
import { useState, useEffect, useRef, useMemo } from "react";
import { Button } from "../ui/button";
import { useCart } from "@/context/cart-context";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, cartItems } = useCart();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const fallbackImageUrl = "https://picsum.photos/seed/fallback/800/1200";

  const isAdded = useMemo(() => 
    cartItems.some(item => item.product.id === product.id),
    [cartItems, product.id]
  );

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAdded) {
      addToCart(product, product.sizes[0], product.colors[0]);
    }
  };
  
  useEffect(() => {
    if (isHovering && product.images.length > 1) {
      intervalRef.current = setInterval(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % product.images.length);
      }, 800);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      setCurrentImageIndex(0);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isHovering, product.images.length]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const { left, top, width, height } = cardRef.current.getBoundingClientRect();
      const x = e.clientX - left - width / 2;
      const y = e.clientY - top - height / 2;
      const rotateX = (-y / height) * 10;
      const rotateY = (x / width) * 10;
      cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    }
    setIsHovering(false);
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const currentImage = product.images[currentImageIndex] || product.images[0];
  const initialUrl = currentImage?.url || "https://picsum.photos/seed/placeholder/800/1200";
  const imageHint = currentImage?.hint || "product image";

  return (
    <Card 
      ref={cardRef}
      className="overflow-hidden transition-all duration-200 group/card h-full flex flex-col rounded-2xl bg-white/80 dark:bg-black/50 backdrop-blur-sm shadow-sm hover:shadow-2xl [transform-style:preserve-3d]"
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <Link href={`/product/${product.id}`} className="group block">
        <div className="overflow-hidden aspect-[3/4] relative [transform:translateZ(20px)]">
          <Image
            key={currentImageIndex} 
            src={initialUrl}
            alt={product.name}
            fill
            className="object-cover w-full h-full transition-all duration-500 ease-in-out"
            style={{ willChange: "transform" }}
            data-ai-hint={imageHint}
            onError={(e) => {
              (e.target as HTMLImageElement).src = fallbackImageUrl;
            }}
          />
          <div className="absolute top-0 right-0 m-2">
             <Button
                variant={isAdded ? "secondary" : "default"}
                size="icon"
                onClick={handleAddToCart}
                className="rounded-full h-8 w-8 bg-primary/80 text-primary-foreground backdrop-blur-sm opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 hover:bg-primary"
                aria-label={isAdded ? "Added to cart" : "Add to cart"}
                disabled={isAdded}
              >
                {isAdded ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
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
