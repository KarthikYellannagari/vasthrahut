
'use client';

import 'regenerator-runtime/runtime';
import { useState, useEffect, useTransition } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/lib/products';
import type { Product } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Search, Loader2, Mic, MicOff } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { searchProducts } from '@/ai/flows/search';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { Card } from './ui/card';

interface SearchDialogProps {
  onSelectResult: () => void;
}

export function SearchDialog({ onSelectResult }: SearchDialogProps) {
  const [query, setQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [isPending, startTransition] = useTransition();
  const [isFocused, setIsFocused] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const {
    transcript,
    listening,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      setQuery(transcript);
    }
  }, [transcript]);

  useEffect(() => {
    const performSearch = () => {
        if (query.length > 2) {
            startTransition(async () => {
                const result = await searchProducts(query);
                const foundProducts = result.productIds
                .map((id) => products.find((p) => p.id === id))
                .filter((p): p is Product => p !== undefined);
                setFilteredProducts(foundProducts);
            });
        } else {
            setFilteredProducts([]);
        }
    };
    
    const handler = setTimeout(() => {
        performSearch();
    }, 300);

    return () => {
        clearTimeout(handler);
    };
}, [query]);

  const handleListen = () => {
    if (listening) {
      SpeechRecognition.stopListening();
    } else {
      SpeechRecognition.startListening({ continuous: false });
    }
  };

  const showResults = isFocused && query.length > 0;

  return (
    <div className="relative w-full max-w-lg mx-auto">
        <form className="relative flex items-center search-bar-gradient-bg rounded-full shadow-md" onSubmit={(e) => e.preventDefault()}>
            <Search className="absolute left-4 h-5 w-5 text-muted-foreground pointer-events-none"/>
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 200)}
              placeholder="Describe what you’re looking for…"
              className="w-full border-0 focus-visible:ring-0 focus-visible:ring-offset-0 h-11 text-base bg-transparent rounded-full pl-12 pr-20 search-bar-glow"
            />
            {isPending ? (
                <Loader2 className="absolute right-12 h-4 w-4 text-muted-foreground animate-spin" />
            ) : (
                isClient && browserSupportsSpeechRecognition && (
                <Button variant="ghost" size="icon" type="button" onClick={handleListen} className={cn("absolute right-10 h-8 w-8 rounded-full", listening && "text-destructive animate-pulse")}>
                    {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </Button>
                )
            )}
            <Button type="submit" size="icon" className="absolute right-1 h-9 w-9 rounded-full">
                <Search className="h-4 w-4"/>
            </Button>
        </form>
      
      {showResults && (
        <Card className="absolute top-full mt-2 w-full z-50 shadow-2xl">
            <ScrollArea className="max-h-[60vh]">
                <div className='p-2'>
                    {filteredProducts.length > 0 ? (
                    <div className="grid gap-1">
                        <h3 className="text-sm font-semibold text-muted-foreground px-2 py-1">
                            {`Showing ${filteredProducts.length} results for "${query}"`}
                        </h3>
                        {filteredProducts.map((product) => (
                        <Link
                            key={product.id}
                            href={`/product/${product.id}`}
                            className="flex items-center gap-4 p-2 rounded-lg hover:bg-accent"
                            onClick={onSelectResult}
                        >
                            <Image
                            src={product.images[0].url}
                            alt={product.name}
                            width={60}
                            height={80}
                            className="aspect-[3/4] rounded-md object-cover"
                            />
                            <div className="flex-1">
                            <p className="font-semibold">{product.name}</p>
                            <p className="text-sm text-muted-foreground">${product.price.toFixed(2)}</p>
                            </div>
                        </Link>
                        ))}
                    </div>
                    ) : (
                    !isPending && query.length > 2 &&
                    <div className="text-center py-8">
                        <p className="text-muted-foreground">No products found for &quot;{query}&quot;.</p>
                    </div>
                    )}
                </div>
            </ScrollArea>
        </Card>
      )}

      {isFocused && query.length === 0 && (
        <Card className="absolute top-full mt-2 w-full z-50 shadow-2xl">
            <div className="text-center py-8">
                <p className="text-muted-foreground">Ask for styles, colors, occasions, and more.</p>
            </div>
        </Card>
      )}
    </div>
  );
}
