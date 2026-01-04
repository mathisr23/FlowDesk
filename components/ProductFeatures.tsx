import { DashboardPreview } from "./DashboardPreview";

export function ProductFeatures() {
    return (
        <section className="bg-white py-24">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                <div>
                    <h2 className="text-3xl font-bold mb-6 text-slate-900">
                        Des fonctionnalités adaptées aux équipes
                    </h2>

                    <ul className="space-y-6">
                        <Feature
                            title="Gestion de projets"
                            text="Créez, planifiez et priorisez vos projets facilement."
                        />
                        <Feature
                            title="Collaboration d’équipe"
                            text="Travaillez ensemble et partagez les informations clés."
                        />
                        <Feature
                            title="Reporting & suivi"
                            text="Analysez l’avancement et optimisez votre organisation."
                        />
                    </ul>
                </div>

                <div className="relative">
                    <div className="transform md:scale-105 transition-transform duration-500">
                        <DashboardPreview />
                    </div>
                </div>
            </div>
        </section>
    );
}

function Feature({
    title,
    text,
}: {
    title: string;
    text: string;
}) {
    return (
        <li>
            <h4 className="font-bold text-slate-900">{title}</h4>
            <p className="text-slate-600 text-sm mt-1">{text}</p>
        </li>
    );
}
