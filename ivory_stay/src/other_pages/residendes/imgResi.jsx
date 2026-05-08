import { useState, useEffect } from "react";

function ImgResi() {
    const [image, setImage] = useState([]);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const str = localStorage.getItem("id");
    const id = JSON.parse(str);

    const nextImage = () => {
        setCurrentImageIndex((prev) =>
            (prev + 1) % image.length
        );
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) =>
            (prev - 1 + image.length) % image.length
        );
    };

    useEffect(() => {
        fetch(`http://127.0.0.1:8000/resi/resi_images/${id}/`)
            .then((response) => response.json())
            .then((data) => {
                setImage(data);
            })
            .catch((error) => {
                console.error("Erreur lors du chargement des images :", error);
            });
    }, [id]);

    if (!image.length) return null;

    return (
        <div className="relative w-full max-w-4xl mx-auto">
            <img
                src={image[currentImageIndex].images}
                alt=""
                className="h-[400px] w-full object-cover rounded-xl"
            />

            <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-indigo-600 p-3 rounded-full shadow-lg"
            >
                ◀
            </button>

            <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-indigo-600 p-3 rounded-full shadow-lg"
            >
                ▶
            </button>
        </div>
    );
}

export default ImgResi;
