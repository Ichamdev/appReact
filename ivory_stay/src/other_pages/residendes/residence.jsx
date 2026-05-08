import { use, useContext, useEffect, useState } from 'react';
import { data } from 'react-router-dom';
import ImgResi from './imgResi';
import Header from '../../components/header/header';
import { Link } from 'react-router-dom';




export default function ResidenceDetail() {
    const [resident, setResident] = useState([]);
    const str = localStorage.getItem('id')
    const [image, setImage] = useState([]);
    const id = JSON.parse(str)

    useEffect(() => {

        // Use a relative path so Vite dev-server proxy can forward to the backend
        fetch(`http://127.0.0.1:8000/resi/residences/${id}/`)
            .then(response => response.json())
            .then(data => setResident(data))
            .catch(error => {
                console.error('There was an error fetching the residence details!', error);
            });
    }, []);
    useEffect(() => {
        fetch(`http://127.0.0.1:8000/resi/resi_images/${id}/`)
            .then((response) => response.json())
            .then((data) => {
                setImage(data);
                console.log(data);
            })
            .catch((error) => {
                console.error("Erreur lors du chargement des images :", error);
            });
    }, [id]);

    return (
        <div>
            <Header />
            <section className="min-h-screen bg-indigo-50 py-12">
                {image.length === 0 ? <img src={resident.image} alt={resident.address} className="w-full h-[400px] object-cover rounded-xl mb-6" /> : <ImgResi />}
                <p className='text-blue-700 underline font-bold m-2'><Link to="/publisher/images">Ajouter plus d'images...</Link></p>
                <div className="lg:col-span-2">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-indigo-900 mb-2">{resident.address} </h1>
                    <p className="text-lg text-indigo-700 mb-6"></p>
                </div>


                <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-indigo-600">
                    <h2 className="text-2xl font-bold text-indigo-900 mb-3">Description</h2>
                    <p className="text-indigo-700 leading-relaxed mb-4">
                        {resident.description}
                    </p>
                    <h2 className="text-2xl font-bold text-indigo-900 mb-3">Équipements inclus</h2>
                    <p className="text-indigo-700 leading-relaxed mb-4">
                        Profitez d'une expérience de vie confortable avec nos équipements modernes et bien entretenus.
                    </p>
                </div>


                {/* Right Column - Booking Card */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-2xl shadow-2xl p-6 sticky top-20">
                        <div className="mb-4">
                            <p className="text-sm text-indigo-700 font-semibold">Prix par nuit</p>
                            <h3 className="text-3xl font-extrabold text-indigo-900">{resident.price} </h3>
                        </div>

                        <button className="w-full bg-white border-2 border-indigo-600 text-indigo-600 font-bold py-3 rounded-lg hover:bg-indigo-50 transition">
                            <a href={`tel:${resident.telephone}`}>  Nous contacter</a>
                        </button>

                        <div className="mt-6 p-4 bg-indigo-50 rounded-lg">
                            <p className="text-sm text-indigo-700">

                            </p>
                            <p className="text-sm text-indigo-700 mt-2">
                                Disponible dès maintenant
                            </p>
                        </div>
                    </div>
                </div>

            </section >
        </div>


    );
}
