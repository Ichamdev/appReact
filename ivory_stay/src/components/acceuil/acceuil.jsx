import { useState } from 'react';
export default function Acceuil() {

    const [ville, setVille] = useState('');
    const [type, setType] = useState('Bureaux');
    const [budget, setBudget] = useState(5000);
    console.log(ville, type, budget);
    return (
        <section className="relative mt-8 h-[90vh] flex items-center justify-center text-center text-white overflow-hidden bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600">
            {/* subtle decorative overlay - keep behind content */}
            <div className="absolute inset-0 opacity-30 pointer-events-none bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-indigo-600 via-violet-600 to-purple-700" />

            <div className="relative z-10 max-w-4xl px-6">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4">
                    Votre Résidence de Rêve
                    <br />
                    en Côte d'Ivoire
                </h1>

                <p className="text-base sm:text-lg text-white/90 mb-8">
                    Découvrez des appartements meublés d'exception à Abidjan, Grand-Bassam et
                    partout en Côte d'Ivoire
                </p>

                <div className="flex items-center justify-center">
                    <button className="bg-gradient-to-r from-orange-500 to-orange-400 text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 transform transition">
                        Explorer Maintenant
                    </button>
                </div>

                {/* Search bar card */}
                <div className="mt-12">
                    <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-4 flex flex-col sm:flex-row items-center gap-3 max-w-4xl mx-auto">
                        <input aria-label="ville" value={ville} onChange={(e) => setVille(e.target.value)} className="flex-1 min-w-0 border border-gray-200 rounded-md px-4 py-3 text-gray-700 placeholder-gray-400" placeholder="Ville ou quartier" />

                        <select aria-label="type" value={type} onChange={(e) => { console.log(e.target.value); setType(e.target.value); }} className="w-48 border border-gray-200 rounded-md px-4 py-3 bg-white text-gray-700">
                            <option>Bureaux</option>
                            <option>Appartement</option>
                            <option>Maison</option>
                        </select>

                        <input type="number" aria-label="budget" value={budget} onChange={(e) => setBudget(e.target.value)} className="w-48 border border-gray-200 rounded-md px-4 py-3 text-gray-700 placeholder-gray-400" placeholder="Budget max" />

                        <button className="bg-orange-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-orange-600 transition">
                            Rechercher
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}