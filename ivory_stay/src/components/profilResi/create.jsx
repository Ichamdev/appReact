import { useState, useEffect } from "react";
import Header from "../header/header";
import { useNavigate } from "react-router-dom";

function ResidenceForm() {
    const [formData, setFormData] = useState({
        address: "",
        description: "",
        price: "",
        telephone: "",
        image: null,
    });
    const [erreur, setErreur] = useState('')
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData({
            ...formData,
            [name]: files ? files[0] : value,
        });
    };

    // Create a preview URL for the selected image
    const [previewUrl, setPreviewUrl] = useState(null);

    useEffect(() => {
        if (formData.image) {
            const url = URL.createObjectURL(formData.image);
            setPreviewUrl(url);
            return () => URL.revokeObjectURL(url);
        } else {
            setPreviewUrl(null);
        }
    }, [formData.image]);


    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append("address", formData.address);
        data.append("description", formData.description);
        data.append("price", formData.price);
        data.append("telephone", formData.telephone);
        data.append("image", formData.image);
        data.append("user", JSON.parse(localStorage.getItem('username')));

        // Use relative path so Vite dev proxy can forward to backend in dev
        const response = await fetch('http://127.0.0.1:8000/resi/residences/', {
            method: "POST",
            body: data,
        });
        if (response.ok) {
            navigate('/');
        } else {
            setErreur("Votre compte n'est pas encore verifiez.Veuillez patientez...")
        }
    };

    return (
        <div >
            <Header />
            <h2 className="text-2xl font-bold text-indigo-900 mb-6">Ajouter une résidence</h2>

            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-md rounded-lg p-6 grid grid-cols-1 md:grid-cols-3 gap-6"
            >
                <div className="md:col-span-2 space-y-4">
                    <p className="text-2xl text-red-800 font-bold">{erreur} </p>
                    <label className="block">
                        <span className="text-sm font-medium text-indigo-700">Adresse</span>
                        <input
                            type="text"
                            name="address"
                            placeholder="Adresse"
                            onChange={handleChange}
                            required
                            className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-200"
                        />
                    </label>

                    <label className="block">
                        <span className="text-sm font-medium text-indigo-700">Description</span>
                        <textarea
                            name="description"
                            placeholder="Description"
                            onChange={handleChange}
                            required
                            rows={6}
                            className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-200"
                        ></textarea>
                    </label>

                    <div className="grid grid-cols-2 gap-4">
                        <label className="block">
                            <span className="text-sm font-medium text-indigo-700">Prix (par nuit)</span>
                            <input
                                type="number"
                                name="price"
                                step="0.01"
                                placeholder="Prix"
                                onChange={handleChange}
                                required
                                className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-200"
                            />
                        </label>

                        <label className="block">
                            <span className="text-sm font-medium text-indigo-700">Téléphone</span>
                            <input
                                type="tel"
                                name="telephone"
                                placeholder="Téléphone"
                                onChange={handleChange}
                                required
                                className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-200"
                            />
                        </label>
                    </div>
                </div>

                <aside className="md:col-span-1 space-y-4">
                    <label className="block">
                        <span className="text-sm font-medium text-indigo-700">Image principale</span>
                        <input
                            type="file"
                            name="image"
                            onChange={handleChange}
                            required
                            className="mt-2 block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                        />
                    </label>

                    <div className="w-full h-48 bg-gray-50 rounded-md flex items-center justify-center border border-dashed border-gray-200">
                        {previewUrl ? (
                            <img src={previewUrl} alt="Preview" className="object-cover w-full h-full rounded-md" />
                        ) : (
                            <p className="text-sm text-gray-500 p-4">Aperçu de l'image (max 5MB)</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center px-4 py-3 bg-indigo-600 text-white rounded-md font-semibold hover:bg-indigo-700 transition"
                    >
                        Envoyer
                    </button>
                </aside>
            </form>
        </div>
    );
}

export default ResidenceForm;
