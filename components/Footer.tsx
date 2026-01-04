import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-secondary-50 border-t border-secondary-200">
            <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">

                {/* Branding */}
                <div>
                    <p className="text-xl font-bold tracking-tight text-secondary-900 mb-2">
                        Flowdesk
                    </p>
                    <p className="text-secondary-600 text-sm max-w-xs leading-relaxed">
                        Une plateforme SaaS conçue pour aider les équipes à mieux
                        organiser et suivre leurs projets.
                    </p>
                </div>

                {/* Navigation */}
                <div>
                    <p className="font-bold text-secondary-900 mb-4">Navigation</p>
                    <ul className="space-y-2 text-sm text-secondary-600">
                        <li>
                            <Link href="/product" className="hover:text-primary-600 transition-colors">
                                Produit
                            </Link>
                        </li>
                        <li>
                            <Link href="/about" className="hover:text-primary-600 transition-colors">
                                À propos
                            </Link>
                        </li>
                        <li>
                            <Link href="/contact" className="hover:text-primary-600 transition-colors">
                                Contact
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Légal */}
                <div>
                    <p className="font-bold text-secondary-900 mb-4">Informations</p>
                    <ul className="space-y-2 text-sm text-secondary-600">
                        <li>
                            <Link href="/legal" className="hover:text-primary-600 transition-colors">Mentions légales</Link>
                        </li>
                        <li>
                            <Link href="/privacy" className="hover:text-primary-600 transition-colors">Politique de confidentialité</Link>
                        </li>
                    </ul>
                </div>

            </div>

            {/* Bottom */}
            <div className="border-t border-gray-200">
                <div className="max-w-7xl mx-auto px-6 py-6 text-sm text-gray-500 flex justify-between items-center">
                    <span>
                        © {new Date().getFullYear()} Flowdesk. Tous droits réservés.
                    </span>
                    <span>
                        Projet portfolio – démonstration
                    </span>
                </div>
            </div>
        </footer>
    );
}
