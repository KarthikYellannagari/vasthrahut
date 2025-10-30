
'use client';

import { useCart } from '@/context/cart-context';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Trash2, Plus, Minus, ShoppingCart } from 'lucide-react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

export default function CartPage() {
  const {
    cartItems,
    cartTotal,
    updateQuantity,
    removeFromCart,
    cartCount,
  } = useCart();

  return (
    <div className="container py-8 md:py-12">
      <Breadcrumb className="mb-8">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Shopping Cart</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      {cartItems.length === 0 ? (
        <div className="text-center py-24">
          <ShoppingCart className="mx-auto h-20 w-20 text-muted-foreground" />
          <h1 className="mt-4 text-3xl font-bold tracking-tight">Your cart is empty</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Looks like you haven't added anything to your cart yet.
          </p>
          <Button asChild className="mt-6">
            <Link href="/shop/featured">Start Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          <div className="lg:col-span-2">
            <h1 className="text-3xl font-bold tracking-tight mb-6">Your Cart ({cartCount} items)</h1>
            <Card className="bg-card/80">
              <CardContent className="p-0">
                <ul className="divide-y divide-border">
                  {cartItems.map((item) => (
                    <li key={item.id} className="flex items-center p-4 sm:p-6">
                      <Image
                        src={item.product.images[0].url}
                        alt={item.product.name}
                        width={120}
                        height={160}
                        className="aspect-[3/4] w-24 sm:w-32 rounded-lg object-cover"
                      />
                      <div className="ml-4 sm:ml-6 flex-1">
                        <div className="flex justify-between">
                          <div>
                            <h3 className="font-semibold text-base sm:text-lg">
                              <Link href={`/product/${item.product.id}`}>{item.product.name}</Link>
                            </h3>
                            <p className="text-sm text-muted-foreground mt-1">
                              {item.size} / {item.color}
                            </p>
                            <p className="text-sm font-semibold sm:hidden mt-2">${item.product.price.toFixed(2)}</p>
                          </div>
                          <p className="text-lg font-bold hidden sm:block">${(item.product.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center border rounded-md">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center text-sm">{item.quantity}</span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-muted-foreground hover:text-destructive"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold tracking-tight mb-6">Order Summary</h2>
            <Card className="bg-card/80 sticky top-24">
              <CardContent className="p-6 grid gap-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-medium">Free</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="grid gap-2">
                    <label htmlFor="coupon" className="text-sm font-medium">Apply Coupon</label>
                    <div className="flex gap-2">
                        <Input id="coupon" placeholder="Enter coupon code" />
                        <Button variant="outline">Apply</Button>
                    </div>
                </div>
                <Button size="lg" className="w-full mt-4" asChild>
                  <Link href="/checkout">Proceed to Checkout</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
