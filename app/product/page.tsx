// app/product/page.tsx
import { ProductSteps } from "@/components/ProductSteps";
import { ProductFeatures } from "@/components/ProductFeatures";
import CTA from "@/components/CTA";

export default function ProductPage() {
    return (
        <>
            <section className="bg-white">
                <div className="max-w-7xl mx-auto px-6 py-24">
                    <span className="text-sm font-semibold text-primary-600 tracking-wide uppercase">
                        Le produit
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-slate-900">
                        Une plateforme pensée pour gérer vos projets de A à Z
                    </h1>
                    <p className="text-slate-600 text-lg max-w-2xl leading-relaxed">
                        Flowdesk centralise les projets, facilite la collaboration et offre
                        une visibilité claire sur l’avancement des équipes.
                    </p>
                </div>
            </section>

            <ProductSteps />
            <ProductFeatures />
            <CTA />
        </>
    );
}
