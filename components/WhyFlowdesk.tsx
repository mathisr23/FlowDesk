export default function WhyFlowdesk() {
    return (
        <section className="bg-secondary-50 py-24">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                {/* Texte */}
                <div>
                    <span className="text-sm font-semibold text-primary-600 tracking-wide uppercase">
                        Pourquoi Flowdesk
                    </span>

                    <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6 text-secondary-900">
                        Un outil pensé pour les équipes modernes
                    </h2>

                    <p className="text-secondary-600 mb-8 max-w-xl text-lg">
                        Les équipes perdent du temps à jongler entre plusieurs outils.
                        Flowdesk simplifie la gestion de projet et améliore la collaboration.
                    </p>

                    <ul className="space-y-6">
                        <li className="flex gap-4">
                            <span className="text-primary-600 font-bold bg-primary-50 rounded-full w-6 h-6 flex items-center justify-center text-sm">✓</span>
                            <div>
                                <h4 className="font-semibold text-secondary-900">
                                    Un espace centralisé
                                </h4>
                                <p className="text-secondary-600 text-sm mt-1">
                                    Tous vos projets et informations réunis au même endroit.
                                </p>
                            </div>
                        </li>

                        <li className="flex gap-4">
                            <span className="text-primary-600 font-bold bg-primary-50 rounded-full w-6 h-6 flex items-center justify-center text-sm">✓</span>
                            <div>
                                <h4 className="font-semibold text-secondary-900">
                                    Une vision claire
                                </h4>
                                <p className="text-secondary-600 text-sm mt-1">
                                    Suivez l’avancement des projets en temps réel.
                                </p>
                            </div>
                        </li>

                        <li className="flex gap-4">
                            <span className="text-primary-600 font-bold bg-primary-50 rounded-full w-6 h-6 flex items-center justify-center text-sm">✓</span>
                            <div>
                                <h4 className="font-semibold text-secondary-900">
                                    Une meilleure collaboration
                                </h4>
                                <p className="text-secondary-600 text-sm mt-1">
                                    Facilitez les échanges entre toutes les équipes.
                                </p>
                            </div>
                        </li>
                    </ul>
                </div>

                <div className="relative group">
                    <div className="absolute -inset-2 bg-gradient-to-tr from-secondary-200 to-primary-200 rounded-2xl blur-lg opacity-40" />

                    <div className="relative rounded-xl bg-white border border-secondary-200 p-6 shadow-xl">
                        <div className="flex items-center justify-between mb-6 border-b border-secondary-100 pb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center text-primary-600">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-secondary-900">Lancement Marketing</h3>
                                    <p className="text-xs text-secondary-500">Mise à jour il y a 2m</p>
                                </div>
                            </div>
                            <div className="flex -space-x-2">
                                <div className="w-6 h-6 rounded-full bg-blue-400 border-2 border-white" />
                                <div className="w-6 h-6 rounded-full bg-emerald-400 border-2 border-white" />
                                <div className="w-6 h-6 rounded-full bg-amber-400 border-2 border-white" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-secondary-50 p-3 rounded-lg border border-secondary-100/50">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-xs font-semibold text-secondary-600 uppercase tracking-wider">À faire</span>
                                    <span className="bg-secondary-200 text-secondary-700 text-[10px] font-bold px-1.5 py-0.5 rounded">3</span>
                                </div>
                                <div className="space-y-2">
                                    <div className="bg-white p-3 rounded shadow-sm border border-secondary-100 cursor-pointer hover:border-primary-300 transition group/card">
                                        <div className="h-2 w-8 rounded-full bg-amber-100 mb-2" />
                                        <p className="text-xs font-medium text-secondary-800 mb-1 group-hover/card:text-primary-700 transition">Brief créatif</p>
                                    </div>
                                    <div className="bg-white p-3 rounded shadow-sm border border-secondary-100 cursor-pointer hover:border-primary-300 transition group/card">
                                        <div className="h-2 w-8 rounded-full bg-red-100 mb-2" />
                                        <p className="text-xs font-medium text-secondary-800 mb-1 group-hover/card:text-primary-700 transition">Budget Q4</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-secondary-50 p-3 rounded-lg border border-secondary-100/50">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">En cours</span>
                                    <span className="bg-primary-100 text-primary-700 text-[10px] font-bold px-1.5 py-0.5 rounded">2</span>
                                </div>
                                <div className="space-y-2">
                                    <div className="bg-white p-3 rounded shadow-sm border border-l-2 border-l-primary-500 border-y border-r border-secondary-100">
                                        <div className="h-2 w-8 rounded-full bg-emerald-100 mb-2" />
                                        <p className="text-xs font-medium text-secondary-800 mb-2">Landing Page</p>
                                        <div className="w-full bg-secondary-100 rounded-full h-1">
                                            <div className="bg-primary-500 h-1 rounded-full w-2/3" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
