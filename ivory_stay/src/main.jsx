import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google'

import Pages from './pages.jsx'
import Body from './components/body/body.jsx'
import ResidenceDetail from './other_pages/residendes/residence.jsx'
import Connectez from './components/users/connectez/connecter.jsx'
import Inscription from './components/users/inscrire/Inscription.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import Profil from './components/profil/Profil.jsx'
import ResidenceForm from './components/profilResi/create.jsx'
import Images from './components/profilResi/More_Image.jsx'
import Mes_resi from './components/users/mes_resi.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthProvider><Pages /></AuthProvider>
  },
  {
    path: "/residences",
    element: <AuthProvider><Body /></AuthProvider>
  },
  {
    path: "/residence-detail",
    element: <AuthProvider><ResidenceDetail /></AuthProvider>
  },
  {
    path: "/Connectez-vous",
    element: <AuthProvider><Connectez /></AuthProvider>
  },
  {
    path: '/Inscription',
    element: <AuthProvider><Inscription /></AuthProvider>
  },
  {
    path: '/Profil',
    element: <AuthProvider><Profil /></AuthProvider>
  },
  {
    path: '/publisher',
    element: <AuthProvider><ResidenceForm /></AuthProvider>
  },
  {
    path: '/publisher/images',
    element: <AuthProvider><Images /></AuthProvider>
  },
  {
    path: '/resiUser',
    element: <AuthProvider><Mes_resi /></AuthProvider>
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
         <GoogleOAuthProvider clientId="445345063384-8uvs13nhd8286u50dbdd9qkmmf3hnl13.apps.googleusercontent.com">
        <RouterProvider router={router} />
      </GoogleOAuthProvider>
  </StrictMode>
)