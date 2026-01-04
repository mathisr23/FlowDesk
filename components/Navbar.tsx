// components/Navbar.tsx
import Link from "next/link";

export default function Navbar() {
    return (
        <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur z-50">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <Link href="/" className="text-xl font-bold tracking-tight text-secondary-900">
                    Flowdesk
                </Link>

                <nav className="hidden md:flex gap-8 text-sm font-medium text-secondary-600">
                    <Link href="/product" className="hover:text-primary-600 transition-colors">
                        Produit
                    </Link>
                    <Link href="/about" className="hover:text-primary-600 transition-colors">
                        À propos
                    </Link>
                    <Link href="/contact" className="hover:text-primary-600 transition-colors">
                        Contact
                    </Link>
                </nav>
            </div>
        </header>
    );
}
