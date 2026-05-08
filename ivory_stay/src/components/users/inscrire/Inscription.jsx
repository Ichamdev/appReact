import { useState } from 'react';
import Header from "../../header/header";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Inscription() {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setErrorMessage("Les mots de passe ne correspondent pas.");
        }
        try {
            const response = await axios.post('http://127.0.0.1:8000/auth/register/', {
                username: username,
                email: email,
                password: password
            });
            navigate('Connectez/');
            console.log(response.data);
            setErrorMessage("Inscription réussie ! Vous pouvez maintenant vous connecter.");
        } catch (error) {
            setErrorMessage("Erreur lors de l'inscription. Veuillez réessayer.");
        }
    };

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
                                Inscription
                            </h1>
                            <p className="text-indigo-700">Créez votre compte Ivory Stay</p>
                        </div>

                        {/* Form */}
                        <form className="space-y-5" onSubmit={handleSubmit}>
                            <p className='text-red-500 font-bold'>{errorMessage}</p>
                            <label htmlFor="name">Nom d'utilisateur</label>
                            <input type="text" id="name"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                name="username" placeholder="Entrez votre nom d'utilisateur"
                                required
                                className="w-full px-4 py-3 border-2 border-indigo-100 rounded-lg text-indigo-900 placeholder-indigo-400 bg-indigo-50/50 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-300 transition" />
                            <br />

                            <label htmlFor="email">Email</label>
                            <input type="email" id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                name="email" placeholder="Entrez votre email"
                                required
                                className="w-full px-4 py-3 border-2 border-indigo-100 rounded-lg text-indigo-900 placeholder-indigo-400 bg-indigo-50/50 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-300 transition" />
                            <br />
                            <label htmlFor="password">Mot de passe</label>
                            <input type="password" id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                name="password" placeholder="Entrez votre mot de passe"
                                required
                                className="w-full px-4 py-3 border-2 border-indigo-100 rounded-lg text-indigo-900 placeholder-indigo-400 bg-indigo-50/50 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-300 transition" />
                            <br />
                            <label htmlFor="password">Mot de passe </label>
                            <input type="password" id="confirmPassword"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                name="confirmPassword" placeholder="Confirmez votre mot de passe"
                                required
                                className="w-full px-4 py-3 border-2 border-indigo-100 rounded-lg text-indigo-900 placeholder-indigo-400 bg-indigo-50/50 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-300 transition" />
                            <br />
                            <button type="submit" className="w-full bg-indigo-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition">
                                S'inscrire
                            </button>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    )
}