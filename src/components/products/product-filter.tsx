'use client';

import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import { Filter } from 'lucide-react';
import { products } from '@/lib/products';

export interface Filters {
  category: string;
  priceRange: [number, number];
}

interface ProductFilterProps {
  onApplyFilters: (filters: Filters) => void;
}

const maxPrice = Math.max(...products.map(p => p.price));

export function ProductFilter({ onApplyFilters }: ProductFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [category, setCategory] = useState('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, maxPrice]);

  const handleApply = () => {
    onApplyFilters({ category, priceRange });
    setIsOpen(false);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          Filter
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[350px] sm:w-[400px]">
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
        </SheetHeader>
        <div className="py-8 space-y-8">
          <div>
            <Label className="text-lg font-semibold mb-4 block">Category</Label>
            <RadioGroup value={category} onValueChange={setCategory} className="space-y-2">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="all" id="cat-all" />
                <Label htmlFor="cat-all">All</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="men" id="cat-men" />
                <Label htmlFor="cat-men">Men</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="women" id="cat-women" />
                <Label htmlFor="cat-women">Women</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="kids" id="cat-kids" />
                <Label htmlFor="cat-kids">Kids</Label>
              </div>
            </RadioGroup>
          </div>

          <div>
            <Label htmlFor="price-range" className="text-lg font-semibold mb-4 block">
              Price Range
            </Label>
            <Slider
              id="price-range"
              min={0}
              max={maxPrice}
              step={100}
              value={priceRange}
              onValueChange={(value) => setPriceRange(value as [number, number])}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-muted-foreground mt-2">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </div>
        </div>
        <SheetFooter>
          <Button onClick={handleApply} className="w-full">Apply Filters</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
