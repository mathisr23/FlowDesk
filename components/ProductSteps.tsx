export function ProductSteps() {
    return (
        <section className="bg-secondary-50 py-24">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-3xl font-bold mb-16 text-secondary-900">
                    Comment fonctionne Flowdesk
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <Step
                        number="01"
                        title="Créez vos projets"
                        text="Organisez vos projets, tâches et équipes en quelques clics."
                    />
                    <Step
                        number="02"
                        title="Collaborez facilement"
                        text="Partagez les informations et échangez en temps réel."
                    />
                    <Step
                        number="03"
                        title="Suivez l’avancement"
                        text="Visualisez les progrès et identifiez les priorités."
                    />
                </div>
            </div>
        </section>
    );
}

function Step({
    number,
    title,
    text,
}: {
    number: string;
    title: string;
    text: string;
}) {
    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-secondary-100 h-full flex flex-col items-start">
            <span className="text-primary-600 font-bold text-sm tracking-widest block mb-4">
                {number}
            </span>
            <h3 className="text-xl font-bold mb-3 text-secondary-900">
                {title}
            </h3>
            <p className="text-secondary-600 leading-relaxed">
                {text}
            </p>
        </div>
    );
}
