
import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Logo } from "../logo";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const socialLinks = [
  { icon: Facebook, href: "#", name: "Facebook", color: "text-[#1877F2]" },
  { icon: Instagram, href: "#", name: "Instagram", color: "text-[#E4405F]" },
  { icon: Twitter, href: "#", name: "Twitter", color: "text-[#1DA1F2]" },
  { icon: Youtube, href: "#", name: "YouTube", color: "text-[#FF0000]" },
];

const footerLinks = [
    { title: "Shop", links: [
        { label: "Men", href: "/shop/men" },
        { label: "Women", href: "/shop/women" },
        { label: "Kids", href: "/shop/kids" },
    ]},
    { title: "Company", links: [
        { label: "About Us", href: "/about" },
        { label: "Contact", href: "/contact" },
        { label: "Careers", href: "#" },
    ]},
    { title: "Support", links: [
        { label: "FAQs", href: "/faq" },
        { label: "Shipping & Returns", href: "/shipping-and-returns" },
        { label: "Privacy Policy", href: "/privacy-policy" },
    ]}
];

export default function Footer() {
  return (
    <footer className="bg-muted/40 border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col gap-4 lg:col-span-1">
                <Logo />
                <p className="text-sm text-muted-foreground">Modern fashion for everyone.</p>
                <div className="flex gap-1">
                    {socialLinks.map(({ icon: Icon, href, name, color }) => (
                        <Button key={name} variant="ghost" size="icon" asChild>
                            <a href={href} aria-label={name} target="_blank" rel="noopener noreferrer">
                                <Icon className={`h-5 w-5 ${color}`} />
                            </a>
                        </Button>
                    ))}
                </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:col-span-3">
                 {footerLinks.map((section) => (
                    <div key={section.title}>
                        <h3 className="font-semibold mb-4">{section.title}</h3>
                        <ul className="space-y-2">
                            {section.links.map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                 ))}
                 <div className="col-span-2 md:col-span-1">
                    <h3 className="font-semibold mb-4">Stay in the loop</h3>
                    <p className="text-sm text-muted-foreground mb-4">Get the latest on new arrivals, special offers, and more.</p>
                    <form className="flex gap-2">
                        <Input type="email" placeholder="Enter your email" className="bg-background"/>
                        <Button type="submit">Subscribe</Button>
                    </form>
                 </div>
            </div>
        </div>
        <div className="mt-8 border-t pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Vasthrahut. All Rights Reserved.</p>
            <p>Designed with ❤️ by an expert team.</p>
        </div>
      </div>
    </footer>
  );
}
