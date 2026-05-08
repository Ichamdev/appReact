import { useState, useEffect, useContext } from 'react';
import Header from "../../header/header";
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../../context/AuthContext.jsx';
import Google from '../../../other_pages/residendes/google.jsx';


export default function Connectez() {

    const token = localStorage.getItem('tauken')
    const navigate = useNavigate();
    const [user,setUser]=useState('')
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [erreur,setErreur] = useState('')


   

    async function handleSubmit(event) {
        event.preventDefault();
        const loginData = { username: username, password: password };

        const response = await fetch('http://127.0.0.1:8000/auth/token/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(loginData),
        })
        if (response.ok) {
            const data = await response.json();
            localStorage.setItem('tauken',data.access)
            localStorage.setItem('rifaiche',data.refresh)
            localStorage.setItem('username',username)
            navigate('/')


        } else {
            setErreur('username ou mot de passe incorrect')
        }




    }
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-white">
            <Header />
            <main className="flex items-center justify-center py-12 px-6">
                <div className="w-full max-w-md">
                    {/* Card Container */}
                    <div className="bg-white rounded-2xl shadow-2xl p-8 border-t-4 border-indigo-600">
                        {/* Header */}
                        <div className="text-center mb-8">
                            <h1 className="text-3xl sm:text-4xl font-extrabold text-indigo-900 mb-2">
                                Connectez-vous
                            </h1>
                            <p className="text-indigo-700">Accédez à votre compte Ivory Stay</p>
                        </div>

                        {/* Form */}
                        <form className="space-y-5" onSubmit={handleSubmit}>
                            {/* Username or Phone */}
                            <p className='text-red-800 text-2xl'>{erreur} </p>
                            <div>
                                <label htmlFor="Tel" className="block text-sm font-semibold text-indigo-900 mb-2">
                                    N° de téléphone ou Username
                                </label>
                                <input
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    type="text"
                                    id="Tel"
                                    name="username"
                                    placeholder="Entrez votre numéro ou identifiant"
                                    required
                                    className="w-full px-4 py-3 border-2 border-indigo-100 rounded-lg text-indigo-900 placeholder-indigo-400 bg-indigo-50/50 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-300 transition"
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <label htmlFor="password" className="block text-sm font-semibold text-indigo-900 mb-2">
                                    Mot de passe
                                </label>
                                <input
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    type="password"
                                    id="password"
                                    name="password"
                                    placeholder="Entrez votre mot de passe"
                                    required
                                    className="w-full px-4 py-3 border-2 border-indigo-100 rounded-lg text-indigo-900 placeholder-indigo-400 bg-indigo-50/50 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-300 transition"
                                />
                            </div>

                            {/* Remember + Forgot Password */}
                            <div className="flex items-center justify-between text-sm">
                                <a href="#" className="text-indigo-600 hover:text-indigo-700 font-medium">
                                    Mot de passe oublié ?
                                </a>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-xl transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Se connecter
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="relative my-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-indigo-200"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white text-indigo-700">Ou</span>
                            </div>
                        </div>

                        {/* Alternative Login */}
                       <Google />

                        {/* Sign Up Link */}
                        <div className="mt-6 text-center">
                            <p className="text-indigo-700">
                                Pas encore de compte ?{' '}

                                <Link to="/Inscription"> <p>S'inscrire</p> </Link>



                            </p>
                        </div>
                    </div>

                    {/* Info Box */}
                    <div className="mt-6 p-4 bg-white/80 backdrop-blur-sm rounded-lg shadow-md border-l-4 border-indigo-600">
                        <p className="text-sm text-indigo-700">
                            💡 <span className="font-semibold">Besoin d'aide ?</span> Contactez notre support à{' '}
                            <a href="mailto:support@ivorystay.com" className="text-indigo-600 font-bold hover:underline">
                                support@ivorystay.com
                            </a>
                        </p>
                    </div>
                </div>
            </main>
        </div>
    )
}