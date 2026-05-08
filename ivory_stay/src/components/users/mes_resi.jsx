import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "../header/header";



export default function Mes_resi() {

    const [Residence, setResidence] = useState([])
    const Navigate = useNavigate()
    const user = localStorage.getItem('username')
    useEffect(() => {
        axios.get(`http://127.0.0.1:8000/resi/residences/${user}/`)
            .then(response => {
                setResidence(response.data);
            })
            .catch(error => {
                console.error('There was an error fetching the residences!', error);
            });
    }, [])

    function Details(id) {
       const reponse =  axios.delete(`http://127.0.0.1:8000/resi/residences/${id}/`)
          
            console.log(reponse.data)
            Navigate('/')
           

    }



    return (
        <main className="py-16 bg-white">
            <Header />
            <div className="max-w-7xl mx-auto px-6">
                <header className="text-center mb-10">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-indigo-900">Mes Résidences</h2>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {Residence.map((residence) => (
                        <article key={residence.id} className="bg-white rounded-2xl shadow-md overflow-hidden transform transition group hover:scale-[1.02] hover:shadow-2xl">
                            <div className="relative h-48 bg-linear-to-br from-indigo-400 to-purple-400">
                                {/* image if present */}
                                <img src={residence.image} alt={residence.address} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-20 transition" />
                                <div className="absolute top-3 left-3 bg-white/90 text-indigo-900 text-sm font-semibold px-3 py-1 rounded-full">{residence.address}</div>
                                <div className="absolute top-3 right-3 bg-indigo-600 text-white text-xs font-medium px-3 py-1 rounded-full">{residence.price}</div>
                            </div>

                            <div className="p-4">
                                <h3 className="text-lg font-semibold text-indigo-900 mb-2">{residence.address}</h3>

                                <div className="flex items-center justify-between">
                                    <span className="text-indigo-800 font-bold">{residence.telephone}</span>
                                    <button onClick={() => Details(residence.id)} className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition">Supprimer
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}

                </div>

            </div>
            <a href="" className="text-indigo-600 hover:text-indigo-800 font-semibold text-right ">Voir plus</a>
        </main>
    );
}