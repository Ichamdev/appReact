export default function Footer() {
    return (
        <footer className="bg-[#1E2633] text-gray-300 py-12 px-6">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

                {/* IvoryStay Section */}
                <div>
                    <h3 className="text-orange-500 font-semibold text-lg mb-3">
                        IvoryStay
                    </h3>
                    <p className="text-sm leading-relaxed">
                        Votre partenaire de confiance pour la location de résidences meublées
                        en Côte d'Ivoire.
                    </p>
                </div>


                {/* Villes */}
                <div>
                    <h3 className="text-orange-500 font-semibold text-lg mb-3">
                        Villes
                    </h3>
                    <ul>
                        <li className="hover:text-orange-500">Abidjan</li>
                        <li className="hover:text-orange-500">Grand Bassam</li>
                        <li className="hover:text-orange-500">Yamoussoukro</li>
                        <li className="hover:text-orange-500">San Pedro</li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-orange-500 font-semibold text-lg mb-3">
                        Contact
                    </h3>
                    <ul className="space-y-3 text-sm">
                        <li> <a href="tel:+2250576109394">📞 +225 05 76 10 93 94 </a></li>
                        <li>✉️ info@ivorystay.ci</li>
                        <li>📍 Abidjan, Côte d'Ivoire</li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-orange-500 font-semibold text-lg mb-3">Mon compte</h3>
                    <ul>
                        <li>Mettre en ligne</li>
                        <li>Mes residences</li>


                    </ul>

                </div>

            </div>

            {/* Ligne */}
            <hr className="border-gray-600 my-8" />

            {/* Bas de page */}
            <p className="text-center text-sm text-gray-400">
                © 2025 IvoryStay. Tous droits réservés.
            </p>
        </footer>
    );
}
