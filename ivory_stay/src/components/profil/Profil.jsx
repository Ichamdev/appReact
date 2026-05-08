import axios from "axios";
import { useState, useEffect, use } from "react";

export default function Profil() {
    const [nom, setNom] = useState('');
    const [prenom, setPrenom] = useState('');
    const [recto_card, setRectoCard] = useState(null);
    const [verso_card, setVersoCard] = useState(null);
    const [photo_profil, setPhotoProfil] = useState(null);




    async function handleSubmit(e) {
        e.preventDefault();
        const formData = new FormData();
        formData.append('nom', nom);
        formData.append('prenom', prenom);
        formData.append('recto_card', recto_card);
        formData.append('verso_card', verso_card);
        formData.append('photo_profil', photo_profil);
        formData.append('user', JSON.parse(localStorage.getItem('username')));
        await fetch("http://127.0.0.1:8000/auth/profil/", {
            method: 'POST',
            body: formData
        })
            .then(reponse => reponse.json())
            .then(data => console.log(data))

    }

    return (
        <div className="min-h-screen bg-linear-to-br from-indigo-50 to-white py-12">
            <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8 border-t-4 border-indigo-600">
                <h1 className="text-2xl md:text-3xl font-extrabold text-indigo-900 mb-6">Complétez votre profil</h1>

                <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-sm font-medium text-indigo-800 mb-2">Nom</label>
                        <input
                            type="text"
                            name="nom"
                            value={nom}
                            onChange={(e) => setNom(e.target.value)}
                            className="w-full px-4 py-3 border border-indigo-100 rounded-md bg-indigo-50/50 text-indigo-900 placeholder-indigo-400 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-300 transition"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-indigo-800 mb-2">Prénom</label>
                        <input
                            type="text"
                            name="prenom"
                            value={prenom}
                            onChange={(e) => setPrenom(e.target.value)}
                            className="w-full px-4 py-3 border border-indigo-100 rounded-md bg-indigo-50/50 text-indigo-900 placeholder-indigo-400 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-300 transition"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-indigo-800 mb-2">Recto de la carte</label>
                        <input
                            type="file"
                            onChange={(e) => setRectoCard(e.target.files[0])}
                            className="block w-full text-sm text-indigo-700 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-100 file:text-indigo-800"
                        />
                        <p className="text-xs text-indigo-600 mt-1">Format accepté: JPG, PNG. Taille max: 5MB.</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-indigo-800 mb-2">Verso de la carte</label>
                        <input
                            type="file"
                            onChange={(e) => setVersoCard(e.target.files[0])}
                            className="block w-full text-sm text-indigo-700 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-100 file:text-indigo-800"
                        />
                        <p className="text-xs text-indigo-600 mt-1">Veuillez fournir un scan lisible du verso.</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-indigo-800 mb-2">Photo de profil</label>
                        <input
                            type="file"
                            onChange={(e) => setPhotoProfil(e.target.files[0])}
                            className="block w-full text-sm text-indigo-700 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-100 file:text-indigo-800"
                        />
                        <p className="text-xs text-indigo-600 mt-1">Photo portrait recommandée (format carré).</p>
                    </div>

                    <button
                        type="submit"
                        className="mt-3 w-full bg-indigo-600 text-white py-3 rounded-md font-semibold hover:bg-indigo-700 transition"
                    >
                        Soumettre
                    </button>
                </form>
            </div>
        </div>
    );

}