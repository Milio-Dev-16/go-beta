import React, { createContext, useState} from 'react';
import {useLocation} from 'react-router-dom'

export const AuthContext = createContext({});

export default function AuthProvider  ({children})  {

  const [conUsu, setConUsu] = useState("");
  const location = useLocation();
  

// Establecer un timestamp en el localStorage cuando la página se carga
localStorage.setItem('timestamp', Date.now());

// Verificar periódicamente si el timestamp ha cambiado
setInterval(function() {
  const currentTimestamp = parseInt(localStorage.getItem('timestamp'));
  const now = Date.now();
  console.log("hora",now)
  const timeDifference = now - currentTimestamp;
  console.log("Tiempo",currentTimestamp)
  
  // Si el tiempo transcurrido desde el último timestamp es mayor a un umbral,
  // se asume que la pestaña se ha cerrado
  if (timeDifference > 900000) {
    // Resetear la variable en el localStorage
    localStorage.setItem('token',null);
    localStorage.setItem('usuario',null)
    //Cerrado de sesion
    if(location.pathname === '/go/adminl'){
    window.alert("La sesion ha caducado")     
    window.location.href = '/GO';
    }
  }
}, 300000); // Verificar cada 1 segundo

    

  return (
    <AuthContext.Provider value={{ conUsu, setConUsu}}>
      {children}
    </AuthContext.Provider>
  );
};
