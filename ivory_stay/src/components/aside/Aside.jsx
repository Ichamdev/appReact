
const contactGuidelines = [
    {
        id: 1,
        icon: "�",
        title: "Communication directe",
        description: "Contactez le locataire via téléphone ou WhatsApp pour discuter des détails de la résidence.",
        steps: ["Cliquez sur 'Contacter le locataire'", "Utilisez WhatsApp ou l'appel téléphonique", "Posez vos questions"]
    },
    {
        id: 2,
        icon: "⏰",
        title: "Horaires de disponibilité",
        description: "Respectez les horaires de disponibilité du locataire pour vos communications et visites.",
        steps: ["Consultez les horaires affichés", "Envoyez un message avant d'appeler", "Convenez d'un créneau mutuel"]
    },
    {
        id: 3,
        icon: "�",
        title: "Visite de la résidence",
        description: "Planifiez une visite avec le locataire avant de confirmer votre réservation.",
        steps: ["Proposez des dates/heures de visite", "Confirmez avec le locataire", "Visitez la résidence en personne"]
    },



    {
        id: 8,
        icon: "🤝",
        title: "Respect mutuel",
        description: "Maintenez une communication respectueuse et professionnelle tout au long du processus.",
        steps: ["Soyez courtois et professionnel", "Respectez les engagements pris", "Signalez tout problème rapidement"]
    },
];

const contactInfo = {
    title: "Contactez les locataires",
    subtitle: "Trouvez la résidence parfaite en discutant directement avec les propriétaires",
};

export default function Aside() {
    return (
        <section className="py-16 px-6 bg-linear-to-b from-white to-indigo-50">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl sm:text-5xl font-extrabold text-indigo-900 mb-3">
                        {contactInfo.title}
                    </h2>
                    <p className="text-lg text-indigo-700 max-w-3xl mx-auto">
                        {contactInfo.subtitle}
                    </p>
                </div>

                {/* Contact Guidelines Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {contactGuidelines.map((guideline) => (
                        <article
                            key={guideline.id}
                            className="bg-white rounded-xl shadow-md p-6 border-t-4 border-indigo-600 transform transition hover:scale-[1.02] hover:shadow-xl group"
                        >
                            {/* Icon */}
                            <div className="text-5xl mb-3 group-hover:scale-110 transition duration-300">
                                {guideline.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-bold text-indigo-900 mb-2">
                                {guideline.title}
                            </h3>

                            {/* Description */}
                            <p className="text-indigo-700/90 text-sm mb-4">
                                {guideline.description}
                            </p>

                            {/* Steps List */}
                            <ul className="space-y-2">
                                {guideline.steps.map((step, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-sm text-indigo-700">
                                        <span className="text-indigo-600 font-bold bg-indigo-100 rounded-full w-5 h-5 flex items-center justify-center text-xs">
                                            {idx + 1}
                                        </span>
                                        <span>{step}</span>
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>

                {/* Quick Action Section */}
                <div className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white text-center">
                    <h3 className="text-2xl font-bold mb-4">Prêt à trouver votre résidence ?</h3>
                    <p className="text-indigo-100 mb-6 max-w-2xl mx-auto">
                        Connectez-vous avec les locataires dès maintenant et découvrez les résidences disponibles en Côte d'Ivoire.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-white text-indigo-600 font-bold px-8 py-3 rounded-lg shadow-lg hover:bg-indigo-50 transition">
                            Parcourir les résidences
                        </button>
                        <button className="border-2 border-white text-white font-bold px-8 py-3 rounded-lg hover:bg-white/10 transition">
                            Contacter le support
                        </button>
                    </div>
                </div>

                {/* Important Notes */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-blue-50 border-l-4 border-blue-600 rounded-lg">
                        <h4 className="font-bold text-blue-900 mb-1">💡 Conseil utile</h4>
                        <p className="text-blue-800 text-sm">
                            Ne faites pas de paiements avant de visiter la résidence en personne pour éviter les fraudes.
                        </p>
                    </div>
                    <div className="p-4 bg-green-50 border-l-4 border-green-600 rounded-lg">
                        <h4 className="font-bold text-green-900 mb-1">✅ Avantage</h4>
                        <p className="text-green-800 text-sm">
                            Discutez directement avec le propriétaire pour obtenir des détails exclusifs et négocier les conditions.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}



