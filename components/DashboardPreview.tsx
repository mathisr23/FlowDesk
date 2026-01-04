import React from "react";

export function DashboardPreview() {
    return (
        <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 w-full max-w-4xl mx-auto font-sans text-slate-800">
            <div className="flex items-center gap-1.5 mb-8">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400 opacity-60"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400 opacity-60"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 opacity-60"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-blue-50/40 p-5 rounded-2xl border border-blue-100/50">
                        <h4 className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-4">Gestion de Projets</h4>
                        <div className="space-y-3">
                            <div className="bg-white p-3 rounded-xl shadow-sm border border-blue-50 flex items-center gap-3">
                                <div className="w-4 h-4 rounded border-2 border-blue-200"></div>
                                <div className="w-20 h-2 bg-slate-100 rounded-full"></div>
                            </div>
                            <div className="bg-white p-3 rounded-xl shadow-sm border border-blue-50 flex items-center gap-3">
                                <div className="w-4 h-4 rounded-full bg-blue-400"></div>
                                <div className="w-24 h-2 bg-slate-100 rounded-full"></div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-emerald-50/40 p-5 rounded-2xl border border-emerald-100/50">
                        <h4 className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-4">Collaboration</h4>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="flex -space-x-2">
                                <div className="w-7 h-7 rounded-full bg-emerald-200 border-2 border-white"></div>
                                <div className="w-7 h-7 rounded-full bg-blue-200 border-2 border-white"></div>
                                <div className="w-7 h-7 rounded-full bg-amber-200 border-2 border-white"></div>
                            </div>
                            <div className="w-12 h-2 bg-emerald-100 rounded-full opacity-60"></div>
                        </div>
                        <div className="bg-white/80 p-3 rounded-xl text-[10px] text-slate-500 italic">
                            "Nouveau message de l'équipe..."
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-8">
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 h-full flex flex-col">
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Reporting & Suivi</h4>
                                <div className="w-32 h-3 bg-slate-200 rounded-full"></div>
                            </div>
                            <div className="bg-white px-3 py-1.5 rounded-lg shadow-sm border border-slate-200/50 text-[10px] font-bold text-slate-600">
                                Hebdomadaire
                            </div>
                        </div>

                        <div className="flex-1 flex items-end gap-3 min-h-[160px] pb-4 px-2">
                            <div className="w-full bg-blue-100 rounded-t-lg transition-all hover:bg-blue-200" style={{ height: '40%' }}></div>
                            <div className="w-full bg-blue-400 rounded-t-lg transition-all hover:bg-blue-500" style={{ height: '70%' }}></div>
                            <div className="w-full bg-emerald-300 rounded-t-lg transition-all hover:bg-emerald-400" style={{ height: '55%' }}></div>
                            <div className="w-full bg-amber-300 rounded-t-lg transition-all hover:bg-amber-400" style={{ height: '90%' }}></div>
                            <div className="w-full bg-emerald-400 rounded-t-lg transition-all hover:bg-emerald-500" style={{ height: '65%' }}></div>
                            <div className="w-full bg-blue-200 rounded-t-lg transition-all hover:bg-blue-300" style={{ height: '45%' }}></div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-6">
                            <div className="bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between">
                                <div className="w-12 h-2 bg-slate-100 rounded-full"></div>
                                <div className="text-sm font-bold text-emerald-500">84%</div>
                            </div>
                            <div className="bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between">
                                <div className="w-12 h-2 bg-slate-100 rounded-full"></div>
                                <div className="text-sm font-bold text-blue-500">+12</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
