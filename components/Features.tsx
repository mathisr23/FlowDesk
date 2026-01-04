export default function Features() {
    return (
        <section className="bg-white text-slate-900 py-24">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="max-w-2xl mb-16">
                    <span className="text-sm font-semibold text-primary-600 tracking-wide uppercase">
                        Fonctionnalités
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2 text-slate-900">
                        Tout ce dont vos équipes ont besoin
                    </h2>
                    <p className="text-slate-600 mt-4 text-lg">
                        Flowdesk fournit les outils essentiels pour organiser, collaborer
                        et suivre vos projets efficacement.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <FeatureCard
                        title="Gestion centralisée"
                        description="Regroupez tous vos projets, tâches et documents dans un espace unique."
                    />
                    <FeatureCard
                        title="Collaboration en temps réel"
                        description="Facilitez les échanges entre équipes grâce à des outils de collaboration intégrés."
                    />
                    <FeatureCard
                        title="Suivi & reporting"
                        description="Visualisez l’avancement des projets et prenez de meilleures décisions."
                    />
                </div>

            </div>
        </section>
    );
}



function FeatureCard({
    title,
    description,
}: {
    title: string;
    description: string;
}) {
    return (
        <div className="border border-slate-200 rounded-xl p-8 hover:border-primary-300 hover:shadow-lg transition duration-300">
            <h3 className="text-lg font-bold mb-3 text-slate-900">{title}</h3>
            <p className="text-slate-600 leading-relaxed">{description}</p>
        </div>
    );
}
