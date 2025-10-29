import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] text-center px-4">
        <h1 className="text-8xl md:text-9xl font-black text-primary/20">404</h1>
        <h2 className="text-3xl md:text-4xl font-bold mt-4">Page Not Found</h2>
        <p className="mt-4 max-w-md text-muted-foreground">
            Oops! The page you are looking for does not exist. It might have been moved or deleted.
        </p>
        <Button asChild className="mt-8">
            <Link href="/">Go Back Home</Link>
        </Button>
    </div>
  )
}
