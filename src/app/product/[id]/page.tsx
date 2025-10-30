
'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import { products } from '@/lib/products';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Star, Truck, ShieldCheck, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useCart } from '@/context/cart-context';
import { cn } from '@/lib/utils';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

function ProductReviews({ product }: { product: Product }) {
  if (!product.reviews || product.reviews.length === 0) {
    return (
      <div className="py-8 text-center text-muted-foreground">
        No reviews yet.
      </div>
    );
  }

  const averageRating =
    product.reviews.reduce((acc, review) => acc + review.rating, 0) /
    product.reviews.length;

  return (
    <div className="py-8">
      <h2 className="text-2xl font-bold mb-4">
        Reviews ({product.reviews.length})
      </h2>
      <div className="flex items-center gap-2 mb-6">
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={cn(
                'h-4 w-4',
                i < Math.floor(averageRating)
                  ? 'text-yellow-400 fill-yellow-400'
                  : 'text-gray-300'
              )}
            />
          ))}
        </div>
        <span className="font-medium">
          {averageRating.toFixed(1)} out of 5
        </span>
      </div>
      <div className="space-y-6">
        {product.reviews.map((review) => (
          <div key={review.id} className="border-b pb-6">
            <div className="flex items-center mb-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'h-4 w-4',
                      i < review.rating
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-300'
                    )}
                  />
                ))}
              </div>
              <h3 className="ml-2 font-semibold">{review.title}</h3>
            </div>
            <p className="text-muted-foreground text-sm mb-2">
              By {review.author} on {new Date(review.date).toLocaleDateString()}
            </p>
            <p className="text-sm">{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.id as string;
  
  const product = useMemo(() => products.find((p) => p.id === productId), [productId]);

  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product?.sizes[0]
  );
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product?.colors[0]
  );
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const [isInWishlist, setIsInWishlist] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const { addToCart } = useCart();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Pre-load the audio on the client-side
    audioRef.current = new Audio('https://actions.google.com/sounds/v1/cartoon/magic_chime.ogg');
  }, []);

  if (!product) {
    notFound();
  }

  const mainImage = product.images[currentImageIndex]?.url;

  const playSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0; // Rewind to the start
      audioRef.current.play().catch(error => {
        // Autoplay can be blocked by the browser, so we log the error silently
        console.error("Audio playback failed:", error);
      });
    }
  };


  const handleAddToCart = () => {
    if (product && selectedSize && selectedColor) {
      addToCart(product, selectedSize, selectedColor);
    }
  };

  const handleToggleWishlist = () => {
    if (!isInWishlist) {
      setIsAnimating(true);
      playSound();
      setTimeout(() => setIsAnimating(false), 600); // Duration of the animation
    }
    setIsInWishlist(!isInWishlist);
  };
  
  const handleNextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % product.images.length);
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + product.images.length) % product.images.length);
  };

  const categoryName =
    product.category.charAt(0).toUpperCase() + product.category.slice(1);

  return (
    <div className="container py-8 md:py-12">
      <Breadcrumb className="mb-8">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href={`/shop/${product.category}`}>
              {categoryName}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{product.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <div className="grid grid-cols-1 gap-4">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl shadow-lg group">
            <Image
              src={mainImage || product.images[0].url}
              alt={product.name}
              fill
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              priority
            />
             <div className="absolute inset-0 flex items-center justify-between px-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Button size="icon" variant="ghost" className="bg-background/50 hover:bg-background/80 rounded-full h-8 w-8" onClick={handlePrevImage}>
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" className="bg-background/50 hover:bg-background/80 rounded-full h-8 w-8" onClick={handleNextImage}>
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((image, index) => (
              <button
                key={index}
                className={cn(
                  'aspect-square w-full overflow-hidden rounded-lg border-2',
                  currentImageIndex === index
                    ? 'border-primary'
                    : 'border-transparent'
                )}
                onClick={() => setCurrentImageIndex(index)}
              >
                <Image
                  src={image.url}
                  alt={`${product.name} thumbnail ${index + 1}`}
                  width={200}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            {product.name}
          </h1>
          <div className="flex items-center gap-2 mt-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    'h-4 w-4',
                    i < Math.floor(product.rating)
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-gray-300'
                  )}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              ({product.rating.toFixed(1)} from {product.reviews?.length || 0}{' '}
              reviews)
            </span>
          </div>

          <p className="text-3xl font-bold my-4">${product.price.toFixed(2)}</p>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold mb-2">Select Color</h3>
              <RadioGroup
                value={selectedColor}
                onValueChange={setSelectedColor}
                className="flex gap-2"
              >
                {product.colors.map((color) => (
                  <RadioGroupItem
                    key={color}
                    value={color}
                    id={`color-${color}`}
                    className="sr-only"
                  />
                ))}
                {product.colors.map((color) => (
                  <Label
                    key={color}
                    htmlFor={`color-${color}`}
                    className={cn(
                      'cursor-pointer rounded-full h-8 w-8 border-2 flex items-center justify-center',
                      selectedColor === color
                        ? 'border-primary'
                        : 'border-muted'
                    )}
                    style={{ backgroundColor: color.split('/')[0].toLowerCase() }}
                  />
                ))}
              </RadioGroup>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-2">Select Size</h3>
              <RadioGroup
                value={selectedSize}
                onValueChange={setSelectedSize}
                className="flex flex-wrap gap-2"
              >
                {product.sizes.map((size) => (
                  <div key={size}>
                    <RadioGroupItem
                      value={size}
                      id={`size-${size}`}
                      className="sr-only"
                    />
                    <Label
                      htmlFor={`size-${size}`}
                      className={cn(
                        'flex items-center justify-center rounded-md border px-4 py-2 text-sm font-medium cursor-pointer',
                        selectedSize === size
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'hover:bg-accent'
                      )}
                    >
                      {size}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </div>

          <div className="flex gap-2 mt-8">
            <Button
              size="lg"
              className="flex-1"
              onClick={handleAddToCart}
              disabled={!selectedSize || !selectedColor}
            >
              Add to Cart
            </Button>
            <div className="relative">
              <Button variant="outline" size="icon" onClick={handleToggleWishlist}>
                <Heart className={cn("h-4 w-4", isInWishlist && "fill-destructive text-destructive")} />
              </Button>
              {isAnimating && (
                <Heart className="h-4 w-4 text-destructive fill-destructive absolute top-0 left-0 animate-fly-away" />
              )}
            </div>
          </div>

          <div className="mt-8 space-y-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4" />
              <span>Free shipping on orders over $50</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" />
              <span>30-day return policy</span>
            </div>
          </div>

          <div className="mt-8">
            <Accordion type="single" collapsible defaultValue="description">
              <AccordionItem value="description">
                <AccordionTrigger>Description</AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground">
                    {product.description}
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="details">
                <AccordionTrigger>Product Details</AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc pl-5 text-muted-foreground space-y-1">
                    <li>
                      <strong>Fabric:</strong> {product.fabric}
                    </li>
                    <li>
                      <strong>Category:</strong> {categoryName}
                    </li>
                    <li>
                      <strong>Tags:</strong> {product.tags.join(', ')}
                    </li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
      <div className="mt-12">
        <ProductReviews product={product} />
      </div>
    </div>
  );
}
