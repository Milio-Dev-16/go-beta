import React, {useState, useEffect} from 'react'
import './EsForm.css'

const FormRes = (props) => {

    const [enviar, setEnviar] = useState(false) 

    //Constante para setear un json de datos
    const [datos, setDatos]= useState({
        NOMBRE: "",
        CORREO: "",
        USUARIORED:"",
        USUREDMODIC:""
    })

    //Funcion de setear datos
    const handleDatos=(e)=>{
        setDatos({
            NOMBRE: `${nombre}`,
            CORREO: `${correo}`,
            USUARIORED:`${usuariored.toLocaleUpperCase()}`,
            USUREDMODIC: `${usuredmodic}`
        })
    }

     //Estado iniciales de las variables
     const [nombre, setNombre] = useState("")
     const [correo, setCorreo]= useState("")
     const [usuariored, setUsuariored]= useState("")
     const [usuredmodic, setUsuredmodic] = useState(localStorage.getItem('usuario'))

    //inicializar nombre y formatear para guardar en la BD
     const handlenombre = (e)=>{
        let valor = e.target.value
        setNombre(valor) 
    }

    //inicializar correo y formatear para guardar en la BD
    const handlecorreo = (e)=>{
        let valor = e.target.value
        setCorreo(valor) 
    }

    //inicializar usuariored y formatear para guardar en la BD
    const handleusuariored = (e)=>{
        let valor = e.target.value
        setUsuariored(valor) 
    }

     // Funcion de Seteo de datos y envio de Formulario.
     const handleRevForm = (e) => {        
        if( nombre !== "" && correo !== "" && usuariored !== "" )
        {
            handleDatos()
            setEnviar(true) 
        }
        if (enviar === true){

                fetch('http://100.123.40.172/backend/NewRes', {
                    method: 'POST',
                    headers: {
                    'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(datos)
                })
                .then(response => response.json())
                .catch(error => {
                    console.error(error);
                });
            props.handleNewResp()  
        }  
    }

    useEffect(() =>{
        handleRevForm();
     }, [enviar])
     

  return (
     <div className='contenedor-form-res'>
            <h5>Agregar nuevo responsable</h5>
            <label className='titulos'>
                NOMBRE DEL RESPONSABLE
            </label>
            <input 
                type="text" 
                style={{width: '460px'}}
                className="form-control"
                id="nominfor"
                placeholder="Ej: Mabel Jhoana Torres Garcia"
                value={nombre}
                onChange = {handlenombre}
            />
            <label className='titulos'>
                CORREO CORPORATIVO
            </label>
            <input 
                type="text" 
                style={{width: '460px'}}
                className="form-control"
                id="nominfor"
                placeholder="Ej: Mabelj.TorresG.ext@claro.com.co"
                value={correo}
                onChange = {handlecorreo}
            />
            <label className='titulos'>
                USUARIO DE RED
            </label>
            <input 
                type="text" 
                style={{width: '460px'}}
                className="form-control"
                id="nominfor"
                placeholder="Ej: EC6587I"
                value={usuariored}
                onChange = {handleusuariored}
            />
            <button className='btn'
                style={{marginTop: "15px", marginLeft: "0px"}} 
                onClick={handleRevForm}
            >
                Agregar
            </button>
    </div>
  )
}

export default FormRes