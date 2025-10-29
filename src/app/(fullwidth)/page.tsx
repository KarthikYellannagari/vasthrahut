import { products } from "@/lib/products";
import { HeroSection } from "@/components/home/hero-section";
import { FeaturedProducts } from "@/components/home/featured-products";
import { AboutSummary } from "@/components/home/about-summary";
import { CategoryLinks } from "@/components/home/category-links";

export default function HomePage() {
  const featuredProducts = products.filter(p => p.category === 'featured');

  return (
    <>
      <HeroSection />
      <FeaturedProducts products={featuredProducts} />
      <CategoryLinks />
      <AboutSummary />
    </>
  );
}
