
'use client';

import 'regenerator-runtime/runtime';
import { useState, useEffect, useTransition } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/lib/products';
import type { Product } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Search, Loader2, Mic, MicOff } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { searchProducts } from '@/ai/flows/search';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';

interface SearchDialogProps {
  onSelectResult: () => void;
}

export function SearchDialog({ onSelectResult }: SearchDialogProps) {
  const [query, setQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [isPending, startTransition] = useTransition();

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
    
    // Debounce search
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

  return (
    <DialogContent className="p-0 sm:max-w-2xl">
      <DialogHeader className="sr-only">
        <DialogTitle>Search Products</DialogTitle>
        <DialogDescription>
          Search for products, brands, and more. Results will appear as you type.
        </DialogDescription>
      </DialogHeader>
      <div className="flex items-center px-4 border-b">
        <Search className="h-4 w-4 text-muted-foreground"/>
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., 'a dress for a summer party'"
          className="w-full border-0 focus-visible:ring-0 focus-visible:ring-offset-0 h-12 text-base"
        />
        {browserSupportsSpeechRecognition && (
          <Button variant="ghost" size="icon" onClick={handleListen} className={cn(listening && "text-destructive")}>
            {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          </Button>
        )}
        {isPending && <Loader2 className="h-4 w-4 text-muted-foreground animate-spin" />}
      </div>
      
      {query.length > 0 && (
        <ScrollArea className="max-h-[60vh]">
            <div className='p-4'>
                {filteredProducts.length > 0 ? (
                <div className="grid gap-4">
                    <h3 className="text-sm font-semibold text-muted-foreground px-2">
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
                <div className="text-center py-12">
                    <p className="text-muted-foreground">No products found for &quot;{query}&quot;.</p>
                </div>
                )}
            </div>
        </ScrollArea>
      )}

      {query.length === 0 && (
        <div className="text-center py-12">
             <p className="text-muted-foreground">Ask for styles, colors, occasions, and more.</p>
        </div>
      )}
    </DialogContent>
  );
}
