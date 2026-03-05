import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function Navbar() {
    return (
        <header className="glass sticky top-0 z-50 px-6 py-4 flex items-center justify-between border-b-0 border-white/5 rounded-b-2xl mx-4 mt-2">
            <div className="flex items-center gap-2">
                <Link href="/">
                    <span className="font-heading font-bold text-xl tracking-tight text-glow">
                        Student<span className="text-primary">OS</span>
                    </span>
                </Link>
            </div>
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
                <Link href="/search" className="hover:text-foreground transition-colors">Find Housing</Link>
                <Link href="/roommates" className="hover:text-foreground transition-colors">Roommates</Link>
                <Link href="/reviews" className="hover:text-foreground transition-colors">Reviews</Link>
            </nav>
            <div className="flex items-center gap-4">
                <Link href="/portal">
                    <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                        Leasing Office
                    </Button>
                </Link>
                <Link href="/login">
                    <Button className="rounded-full px-6">Sign In</Button>
                </Link>
            </div>
        </header>
    )
}
