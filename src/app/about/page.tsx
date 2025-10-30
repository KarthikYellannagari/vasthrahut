
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Shirt } from 'lucide-react';

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-us');
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-yellow-50/50 via-transparent to-gray-100/50 dark:from-gray-900/50 dark:to-gray-950/50">
      <div className="absolute inset-0 flex items-center justify-center -z-10">
        <Shirt className="h-[40rem] w-[40rem] text-gray-200/50 dark:text-gray-800/20 opacity-30" strokeWidth={0.5} />
      </div>
      <div className="container py-8 md:py-12 relative z-10">
        <Breadcrumb className="mb-8">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>About Us</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h1 className="text-4xl font-bold tracking-tight mb-4">
              Our Story
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              Vasthrahut is a modern online fashion destination bringing style, comfort, and quality under one roof. We believe fashion should be for everyone — from everyday essentials to festive looks, all crafted to fit your personality.
            </p>
            <p className="text-lg text-muted-foreground">
              Our journey began with a simple idea: to make trendy, high-quality clothing accessible and affordable. We are passionate about curating collections that empower you to express your unique style, no matter the occasion.
            </p>
          </div>
          <div className="order-1 md:order-2 rounded-2xl overflow-hidden shadow-lg">
            <Image
              src={
                aboutImage?.imageUrl ||
                'https://picsum.photos/seed/about-us/1200/800'
              }
              alt="Vasthrahut Team"
              width={1200}
              height={800}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              data-ai-hint={aboutImage?.imageHint || 'team collaboration'}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
