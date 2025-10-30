
import { Shirt } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-center gap-2 text-foreground transition-colors hover:text-primary",
        className
      )}
    >
      <Shirt className="h-6 w-6" />
      <span className="text-xl font-bold tracking-tight font-headline">
        Vasthrahut
      </span>
    </Link>
  );
}
