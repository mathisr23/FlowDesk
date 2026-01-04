// components/Hero.tsx
export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-white pt-16 pb-24 md:pt-32 md:pb-40">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                {/* Texte */}
                <div>
                    <span className="inline-block mb-4 text-sm font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-full border border-primary-100">
                        SaaS de gestion B2B
                    </span>

                    <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 text-secondary-900">
                        Centralisez vos projets. <br />
                        <span className="text-primary-600">
                            Accélérez la collaboration.
                        </span>
                    </h1>

                    <p className="text-secondary-600 text-lg mb-8 max-w-xl leading-relaxed">
                        Flowdesk aide les équipes à organiser leurs projets, suivre
                        l’avancement et collaborer efficacement depuis une seule plateforme.
                    </p>

                    <div className="flex gap-4">
                        <button className="bg-primary-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-primary-700 transition shadow-lg shadow-primary-500/20">
                            Demander une démo
                        </button>
                        <button className="px-6 py-3 rounded-md border border-secondary-200 text-secondary-700 hover:bg-secondary-50 transition font-medium">
                            Voir le produit
                        </button>
                    </div>
                </div>

                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />

                    <div className="relative aspect-[16/10] rounded-xl bg-white border border-secondary-200 shadow-2xl overflow-hidden flex flex-col">
                        <div className="h-8 bg-secondary-50 border-b border-secondary-100 flex items-center px-4 gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-400" />
                            <div className="w-3 h-3 rounded-full bg-amber-400" />
                            <div className="w-3 h-3 rounded-full bg-emerald-400" />
                        </div>

                        <div className="flex-1 flex overflow-hidden">
                            <div className="w-16 md:w-48 bg-secondary-50 border-r border-secondary-100 p-4 hidden md:flex flex-col gap-4">
                                <div className="h-6 w-3/4 bg-secondary-200 rounded animate-pulse" />
                                <div className="space-y-2 mt-4">
                                    <div className="h-4 w-full bg-secondary-200/50 rounded" />
                                    <div className="h-4 w-full bg-secondary-200/50 rounded" />
                                    <div className="h-4 w-5/6 bg-secondary-200/50 rounded" />
                                    <div className="h-4 w-4/6 bg-secondary-200/50 rounded" />
                                </div>
                            </div>

                            <div className="flex-1 p-6 bg-slate-50/50 space-y-6">
                                <div className="flex justify-between items-center">
                                    <div className="h-8 w-1/3 bg-secondary-200 rounded" />
                                    <div className="h-8 w-8 rounded-full bg-primary-100" />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-white p-4 rounded-lg border border-secondary-100 shadow-sm space-y-2">
                                        <div className="h-4 w-1/2 bg-secondary-100 rounded" />
                                        <div className="h-8 w-full bg-primary-50 rounded" />
                                    </div>
                                    <div className="bg-white p-4 rounded-lg border border-secondary-100 shadow-sm space-y-2">
                                        <div className="h-4 w-1/2 bg-secondary-100 rounded" />
                                        <div className="h-8 w-full bg-secondary-50 rounded" />
                                    </div>
                                </div>

                                <div className="bg-white p-4 rounded-lg border border-secondary-100 shadow-sm h-32 flex items-end justify-between px-4 pb-2 gap-2">
                                    <div className="w-full bg-primary-100 rounded-t-sm h-[40%]" />
                                    <div className="w-full bg-primary-200 rounded-t-sm h-[70%]" />
                                    <div className="w-full bg-primary-300 rounded-t-sm h-[50%]" />
                                    <div className="w-full bg-primary-400 rounded-t-sm h-[85%]" />
                                    <div className="w-full bg-primary-500 rounded-t-sm h-[60%]" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
