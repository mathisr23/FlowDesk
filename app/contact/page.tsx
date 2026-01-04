import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
    return (
        <section className="bg-white text-slate-900">
            <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-16">

                {/* Texte */}
                <div>
                    <span className="text-sm font-semibold text-primary-600 tracking-wide uppercase">
                        Contact
                    </span>

                    <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-slate-900">
                        Parlons de votre projet
                    </h1>

                    <p className="text-slate-600 max-w-md text-lg leading-relaxed">
                        Une question sur Flowdesk ou envie de découvrir la plateforme ?
                        Remplissez le formulaire et nous vous recontacterons rapidement.
                    </p>
                </div>

                {/* Formulaire */}
                <ContactForm />
            </div>
        </section>
    );
}
