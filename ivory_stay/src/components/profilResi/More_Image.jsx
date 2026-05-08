import React, { useState } from 'react';
import Header from "../header/header";

function Images() {
    const [photo, setPhoto] = useState(null);
    const [erreur, setErreur] = useState('');
    const id = localStorage.getItem('id');

    async function handleSubmit(e) {
        e.preventDefault();
        const data = new FormData();
        if (photo) {
            for (let i = 0; i < photo.length; i++) {
                data.append('images', photo[i]);
            }
        }
        const response = await fetch(`http://127.0.0.1:8000/resi/resi_images/${id}/`, {
            method: 'POST',
            body: data
        });
        console.log(photo)
        console.log(response);
        if (response.ok) {
            alert("Images uploaded successfully!");
        } else {
            setErreur('Votre ficher doit etre au format jpg ou png et ne doit pas depasser 5MB');
        }

    }
    return <div>
        <Header />

        <form onSubmit={handleSubmit}>
            <div className="text-red-500">{erreur}</div>
            <label>Ajoutez plus images</label>
            <input
                type="file"
                name="image"
                multiple
                required
                onChange={(e) => setPhoto(e.target.files)}
                className="mt-2 block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
            />
            <button className='w-full bg-blue-400 font-bold py-2 px-4 rounded-md hover:bg-blue-500' type="submit">Enregister</button>
        </form>
        <div>
            <h2 className='text-2xl text-blue-700 justify-center'>Mes images</h2>
            {photo && Array.from(photo).map((file, index) => (
                <div key={index} className="inline-block m-2">
                    <img src={URL.createObjectURL(file)} alt={`Image ${index + 1}`} className="w-32 h-32 object-cover rounded-md" />
                </div>
            ))}
        </div>

    </div>

}
export default Images;