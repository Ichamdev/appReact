import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";



function Google() {

  const handleSuccess = async (credentialResponse) => {
    const token = credentialResponse.credential;

    const res = await axios.post("http://127.0.0.1:8000/auth/google/", { token:token });

    // stocker tokens
    console.log(res.data)
    localStorage.setItem("tauken", res.data.access);
    localStorage.setItem("rifaiche", res.data.refresh);
    
     }


  return (
    <div>
     

      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => console.log("Erreur")}/>
      
    </div>
  );  
}

export default Google;