export default function AboutPage() {
    return (
        <section className="bg-white text-slate-900">
            <div className="max-w-4xl mx-auto px-6 py-24">

                <span className="text-sm font-semibold text-primary-600 tracking-wide uppercase">
                    À propos
                </span>

                <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-8 text-slate-900">
                    À propos de Flowdesk
                </h1>

                <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                    <p>
                        Flowdesk est un projet SaaS B2B fictif conçu pour illustrer
                        la création d’une plateforme moderne de gestion de projets.
                    </p>

                    <p>
                        L’objectif de ce projet est de démontrer des compétences en
                        développement front-end et full-stack, à travers une application
                        réaliste, structurée et orientée produit.
                    </p>

                    <p>
                        Le projet met l’accent sur la clarté de l’interface, la
                        structuration des pages, la gestion des interactions utilisateur
                        et l’intégration d’API simples.
                    </p>

                    <p>
                        Technologies utilisées : Next.js, React, Tailwind CSS et API Routes.
                    </p>
                </div>
            </div>
        </section>
    );
}
