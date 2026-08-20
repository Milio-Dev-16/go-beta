import React, {useState, useEffect } from 'react'
import "./EsLogin.css";
import "../BarraNav/EsBarraNav.css";
import moment from 'moment';


function Login () {

  // Setar los valores del formulario
  const [username, setUsername] = useState ('');
  const [password, setPassword] = useState('');
  // LDAP const [usRed,setUsRed]=useState(false);
  const [usBD, setUsBD]=useState (false);
  const [ningresos,setNingresos]=useState(0);
  const [errorMessage, setErrorMessage] = useState('');
  const [vToken, setVToken]= useState(null);
  const [validar, setValidar]= useState(localStorage.getItem('token'))
  //constante para ldap
  
  const [datos, setDatos]= useState({
    usuario: "",
    clave: ""
  }) 
  
  const handleDatos=(e)=>{
    setDatos({
      usuario: `${username.toLocaleUpperCase()}`,
      clave: `${password}`
    }) 
 
  }  
  
  // administrar los eventos del buscador
  const handleChangeuse= (e) => {
    setUsername(e.target.value);
    handleDatos();
  };

  const handleChangepas= (e) => {
    setPassword(e.target.value);
    handleDatos();
  };
  
  useEffect (()=>{
    handleSubmit();
  },[vToken])

  useEffect (()=>{
    handleSubmit();
  },[usBD])

  //Recupar los datos del formulario
  const handleSubmit= async (e)=>{

  //Traer los valores y validación LDAP
    fetch('http://100.123.40.172/backend/loginusu/json', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(datos)
    })
    .then(response => response.json())
    .then(data => setVToken(data))
    .catch(error => {
      console.error(error);
    });
      
    

          if (vToken) {
            setUsBD(true)
            
            {/*//Traer los valores y validación LDAP
            fetch('http://100.123.40.172/backend/userVal/json', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
          })
          .then(response => response.json())
          .then(data => setUsRed(data))
          .catch(error => {
            console.error(error);
          });*/}

          } else {
            setUsBD(false)
          }


          // LDAP if (usRed===true && usBD === true ) 
          if ( usBD === true ) {
            
            localStorage.setItem('usuario', username.toUpperCase());
            localStorage.setItem('time',moment().format('YYYY-MM-DD HH:mm:ss.SSS'));
            localStorage.setItem('token', vToken);
            window.location.href = '/go/adminl';
          } else {
            
            setNingresos(ningresos+1)
            if (ningresos>0){
              setErrorMessage('Nombre de usuario incorrecto o no cuenta con permisos de administrador.');
            }
          }
    }  

    useEffect (()=>{
      setValidar(localStorage.getItem('token'))
      console.log(localStorage.getItem('token'),localStorage.getItem('usuario'))
        },[validar])
    
    if (validar === "null")
    { 
    return (
      <div className='containerPrincipal'>
          <div className='containerSecuandario'>
            <div className='containerLogin'>      
              <div className='form-group'>
                  <img 
                      src={`../../../go/logoGo.png`}
                      className="img-login"
                      alt="..."
                  />
                  <br/>
                  <br/>
                  <div className="card-user">
                    <div className='icono'>
                    <svg width="19" height="19" fill="white" className="icono-user" viewBox="0 0 449 512">
                      <path d="M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512H418.3c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304H178.3z"/>
                    </svg>
                    </div>
                    <input 
                      type="text"
                      className='form-control'
                      id='username'
                      value={username}
                      placeholder='Usuario de red'
                      style={{ width: '100%', border: "none",boxShadow: "none"}}
                      onInput={handleChangeuse}
                    />
                  </div>
                  <div className="card-pas" style={{marginTop: '15px'}}>
                    <div className='icono'>
                    <svg width="19" height="19" fill="white" className="icono-pass"  viewBox="0 0 512 512">
                      <path d="M512 176.001C512 273.203 433.202 352 336 352c-11.22 0-22.19-1.062-32.827-3.069l-24.012 27.014A23.999 23.999 0 0 1 261.223 384H224v40c0 13.255-10.745 24-24 24h-40v40c0 13.255-10.745 24-24 24H24c-13.255 0-24-10.745-24-24v-78.059c0-6.365 2.529-12.47 7.029-16.971l161.802-161.802C163.108 213.814 160 195.271 160 176 160 78.798 238.797.001 335.999 0 433.488-.001 512 78.511 512 176.001zM336 128c0 26.51 21.49 48 48 48s48-21.49 48-48-21.49-48-48-48-48 21.49-48 48z"/>
                    </svg>
                    </div>
                    <input 
                      type="password"
                      className='form-control'
                      id='password'
                      value={password}
                      placeholder='Contraseña'
                      style={{ width: '100%', border: "none",boxShadow: "none"}}
                      onInput={handleChangepas}
                      onBlur={handleChangepas}
                    />
                  </div>
                  <br />
                  {errorMessage && <div className="error">{errorMessage}</div>}
                  <br />
                  <button className='btn btn-danger btn-login' onClick={handleSubmit}>Ingresar </button>
                  <br />
              </div>
            </div>
          </div>
      </div>
      
    );
    } else {
      {
        window.location.href = '/go/adminl'
      }
    }
  }
export default Login