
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
import { Card, CardContent } from '@/components/ui/card';

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-us');
  return (
    <div className="relative overflow-hidden story-mode-bg text-white">
      <div className="container py-16 md:py-24 relative z-10">
        <Breadcrumb className="mb-8">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/" className="text-white/80 hover:text-white">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-white">About Us</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
             <Card className="bg-background/10 backdrop-blur-lg border-white/20 p-8">
                <CardContent className="p-0">
                  <h1 className="text-4xl font-bold tracking-tight mb-4 text-white">
                    Our Story
                  </h1>
                  <p className="text-lg text-white/90 mb-6">
                    Vasthrahut is a modern online fashion destination bringing style, comfort, and quality under one roof. We believe fashion should be for everyone — from everyday essentials to festive looks, all crafted to fit your personality.
                  </p>
                  <p className="text-lg text-white/90">
                    Our journey began with a simple idea: to make trendy, high-quality clothing accessible and affordable. We are passionate about curating collections that empower you to express your unique style, no matter the occasion.
                  </p>
                </CardContent>
             </Card>
          </div>
          <div className="order-1 md:order-2 rounded-2xl overflow-hidden shadow-lg border-4 border-white/20">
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
