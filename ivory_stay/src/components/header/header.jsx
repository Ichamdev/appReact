import { data, Link } from "react-router-dom";
import { useEffect, useState, useContext, use } from "react";
import { AuthContext } from '../../context/AuthContext.jsx';
import { CloseButton } from "react-bootstrap";
import axios from "axios";



function Header() {

    const refresh= localStorage.getItem('rifaiche');
    const user = localStorage.getItem('username');
    const token = localStorage.getItem('tauken')
    const [profil, setProfil] = useState([]);
    const {  logout } = useContext(AuthContext);

    useEffect(()=>{
        fetch('http://127.0.0.1:8000/auth/token/refresh/',{
            method:'POST',
            headers:{
                "content-Type":"application/json"
            },
            body:JSON.stringify({
                refresh:refresh
            })

        }).then(res=>res.json())
        .then(data=>localStorage.setItem('tauken',data.access))
       
        

    },[token])


    useEffect(() => {

        fetch('http://127.0.0.1:8000/auth/compte/', {
        headers:{
            'Authorization':`Bearer ${token} `
        }

        })
            .then(response => response.json())
            .then(data => console.log(data))

    }, []);


    return <header className="flex justify-between items-center m-3 p-1  top-0 left-0 right-0 " >
        <h1 className="text-3xl text-orange-500 font-extrabold">IvoryStay</h1>
        <ul className="flex justify-between gap-5 text-lg">
            <li className="hover:text-orange-400 hover:font-bold"> <Link to="/residences">Nos Résidences</Link></li>
            {refresh ? <details>
                <summary>{user} </summary>
                <ul className="bg-base-100 rounded-t-none p-2">
                    <li className="hover:text-blue-500 font-bold" onClick={logout}>Deconnecter</li>
                    {profil ? <li className="hover:text-blue-500 font-bold"><Link to="/publisher">Publier</Link></li> :
                        <li className="hover:text-blue-500 font-bold"><Link to="/profil">Profil</Link></li>
                          }
                    <li className="hover:text-blue-500 font-bold"><Link to="/resiUser">Mes Résidences</Link></li>
                </ul>
            </details> :
                <li className="hover:text-orange-400 hover:font-bold"> <Link to="/Connectez-vous">Connectez-vous</Link></li>}
        </ul>
    </header>
}

export default Header;