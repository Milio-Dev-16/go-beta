import React, {useState, useEffect} from 'react'
import { Peticiones } from '../../Servicios/Peticiones';
import './EsForm.css'
import moment from 'moment';
import {Spinner} from 'reactstrap'
import FormRes from './FormRes';

const FormCrea = (props) => {

    const [enviar, setEnviar] = useState(false) 
    //variable para el loader
    const [loading, setLoading] = useState(false)
    //variable para el form crear responsable
    const [newRes, setNewRes] = useState(false)

    //Constante para setear un json de datos
    const [datos, setDatos]= useState({
        NOMBRE: "",
        URL: "",
        ESTADO:"",
        PERIODICIDAD: "",
        RELEVANCIA: "",
        AREA: "",
        GERENCIA: "",
        TIPODEINFORME: "",
        TIPOWEB: "",
        RESPONSABLE:"",
        IMAGEN:"",
        DESCRIPCION:"",
        USUREDCRE:"",
        USUREDMODIC:"",
        DESAPAGADO:""
    })

    //Funcion de setear datos
    const handleDatos=(e)=>{
        var ndescripcion = descripcion.replace(/'/g, "''");
        setDatos({
            NOMBRE: `${nombre}`,
            URL: `${url}`,
            ESTADO:`${estado}`,
            PERIODICIDAD: `${periodicidad}`,
            RELEVANCIA: `${relevancia}`,
            AREA: `${area}`,
            GERENCIA: `${gerencia}`,
            TIPODEINFORME: `${tipoInforme}`,
            TIPOWEB: `${tipoWeb}`,
            RESPONSABLE:`${responsable}`,
            IMAGEN:`${imagen}`,
            DESCRIPCION:`${ndescripcion}`,
            USUREDCRE:`${usuredcre}`, 
            USUREDMODIC: `${usuredmodic}`,
            DESAPAGADO: `${desapagado}`
        })
    }

    // Primer seteo
    useEffect(() =>{
       handleRevForm();
       localStorage.setItem('time', moment().format('YYYY-MM-DD HH:mm:ss.SSS'))
    }, [enviar])

    // Logica del formulario
    //Trae información responsables
    const [responBD, setResponBD] = useState([])
    
    //importar el controlador de fetch
    let control = Peticiones();
    
    let urlInfo = "http://100.123.40.172/backend/responsables/json"
    
    //Invoca al metodo get para traer responsables
    useEffect(() => {
        control.get(urlInfo).then(data => mostrarData(data));
        //Trae los datos de la BD y Setea los Arrays
    }, [responBD]);

    const [a,setA]= useState(0)
    
    useEffect(()=>{
        if(responsable === ""){
            setResponsable(0)
        }
    },[responBD])

    useEffect(()=>{
        handleRes()
    },[responBD])

    const handleRes = ()=>{
            if(a >= 2){
            const valorMaximoId = responBD.reduce((maximo, elemento) => {
                return elemento.ID_RESPONSABLE > maximo ? elemento.ID_RESPONSABLE : maximo;
              },0);
            setResponsable(valorMaximoId)
        }
    }

    const mostrarData = (data) => {
        setResponBD(data)
    };

    //Estado iniciales de las variables
    const [nombre, setNombre] = useState("")
    const [url, setUrl]= useState("")
    const [estado, setEstado]= useState("")
    const [periodicidad, setPeriodicidad]= useState("")
    const [relevancia, setRelevancia]= useState("")
    const [gerencia, setGerencia]= useState("")
    const [tipoInforme, setTipoInforme] = useState("")
    const [tipoWeb, setTipoWeb] = useState("")
    const [responsable, setResponsable]= useState("")
    const [imagen, setImagen]= useState("")
    const [descripcion, setDescripcion] = useState("")
    const [usuredcre, setUsuredcre] = useState (localStorage.getItem('usuario'))
    const [usuredmodic, setUsuredmodic] = useState(localStorage.getItem('usuario'))
    const [area, setArea] = useState("")
    const [desapagado, setDesapagado] = useState("")
    
    
    //inicializar nombre y formatear el nombre a guardar en la BD
    const handlenombre = (e)=>{
        let valor = e.target.value
        setNombre(valor) 
        filtrar(valor)
    }

    // Funcion de Seteo de datos y envio de Formulario.
    const handleRevForm = (e) => {        
        if(nombre !== "" && url !== "" && estado !== "" && periodicidad !== "" && relevancia !== "" &&
            gerencia !== "" && tipoInforme !== "" && responsable !== "" && imagen !== "" 
            && descripcion !== "" && area !== "")
        {
            handleDatos()
            setEnviar(true) 
        }
        if (enviar === true){
            //http://100.123.40.172/backend/crear/json
            fetch('http://100.123.40.172/backend/crear/json', {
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
            handleLoading()
        }  
    }

    const handleLoading = () =>{
        
        setLoading(true)
        setTimeout(() => {
           setLoading(false)
           props.toogleModal(false)
           window.location.reload(true)
        }, 2000);
   }


    //Estados para el manejo de la imagen
    const [archivo, setArchivo] =useState(null);
    const [logo, setLogo] =useState(null);

    const [preview, setPreview] = useState("http://100.123.40.172/GO/imagenes/Cargar_Imagen.png")
    const [previewLogo, setPreviewLogo] = useState("http://100.123.40.172/GO/imagenes/Cargar_Imagen.png")   

    // Guardar la imagen
    const handlefileinput =(e) =>{
        setArchivo(e.target.files[0]);
    }

    const handlefilelogo =(e) =>{
        setLogo(e.target.files[0]);
    }
    

    // setea el nombre de la imagen en la BD
    const handleimg =()=>{
        const nombre = archivo.name
        setImagen(nombre)
    }
    
    // Cargar el preview
    const handlepreview =() =>{
        uploadFile()  
        if(archivo){
            const reader = new FileReader()
            reader.readAsDataURL(archivo)
            reader.onload= function load(){
                setPreview(reader.result)
            }
        }
    }

    const handlepreviewlogo =() =>{
        uploadFileLogo()  
        if(logo){
            const reader = new FileReader()
            reader.readAsDataURL(logo)
            reader.onload= function load(){
                setPreviewLogo(reader.result)
            }
        }
    }
    
    // Envio de la imagen a la carpeta del servidor
    const uploadFile = () => {    
        const f = new FormData();    
        f.append('file', archivo);
        fetch("http://100.123.40.172/backend/upload", {
            method: "POST",
            body: f
        })
        .then(res => res.json)
        .catch((error)=>{
            console.log(error);
        })
    }

    const uploadFileLogo = () => {
        const l = new FormData();    
        l.append('file', logo);
        fetch("http://100.123.40.172/backend/Logo", {
            method: "POST",
            body: l
        })
        .then(res => res.json)
        .catch((error)=>{
            console.log(error);
        })
        const nombre = logo.name
        setTipoWeb(nombre)
    }

    // Manejador de estado
    const handleNewResp =()=>{
        setNewRes(!newRes)
        setA(a+1)
    }

     // Validar existencia 
     const [nombreValido, setNombreValido] = useState(0)

     //Array que contiene todos los valores de la vista de la base
     const [tabla, setTabla] = useState([]);

     //importar el controlador de fetch
    let urldata = "http://100.123.40.172/backend/Bus/jsondata"

     //Invoca al metodo get
    useEffect(() => {
    //Trae los datos de la BD y Setea los Arrays
    control.get(urldata).then(data => setTabla(data));
    }, [nombre]);

    //Filtra el array de tabla y setea el array informes con los valores filtrados
  const filtrar = (terminoBusqueda) => {
    
    const tablaReemplazo = {
      "á": "a",
      "é": "e",
      "í": "i",
      "ó": "o",
      "ú": "u",
      "ü": "u",
      "ñ": "n",
      "Á": "a",
      "É": "e",
      "Í": "i",
      "Ó": "o",
      "Ú": "u",
      "Ü": "u",
      "Ñ": "n"
    };

    const BusSinTildes =terminoBusqueda.replace(/[áéíóúüñÁÉÍÓÚÜÑ]/gi, (match) => tablaReemplazo[match])

    var resultadosBusqueda = tabla.filter((elemento) => {
      if (
        elemento.INFORME.toString()
        .replace(/[áéíóúüñÁÉÍÓÚÜÑ]/gi, (match) => tablaReemplazo[match])
        .toLowerCase()
        .includes(BusSinTildes.toLowerCase()) ||
        elemento.INFORME.toString()
        .toLowerCase()
        .includes(BusSinTildes.toLowerCase()) 
      ){
        return elemento;
      }
    });
    const newArray = [...resultadosBusqueda]; // Copiar el array existente
    console.log("new",newArray.length)
    if (newArray.length > 0){ 
        setNombreValido(1)
    } else {
        setNombreValido(0)
    }
  };
 

    return (
        <div className='contenedor-form-create'>
            <h5>Agregar nuevo informe</h5>
            <label className='titulos'>
                NOMBRE
            </label>
            <input 
                type="text" 
                style={{width: '460px'}}
                className="form-control"
                id="nominfor"
                placeholder="Escriba el nombre del informe"
                value={nombre}
                onChange = {handlenombre}
            />
            {nombreValido === 1 ?
            (
                <div style={{color: "red", marginBottom: "5px"}}>
                    <p>Nombre del informe ya existe</p>
                </div>
            )
            :
            null}
            <br/>
            <small>
                Por favor escriba el nombre del informe con la primera letra en mayúscula y 
                sin caracteres especiales.
            </small>
            <br/>

            <label className='titulos'>
                URL
            </label>
            <input 
                type="url" 
                style={{width: '460px'}}
                className="form-control" 
                id="urlinfor" 
                placeholder="Ingrese la URL del informe"
                value={url}
                onChange = {(e)=>{setUrl(e.target.value)}}
            />

            <label className='titulos'>
                AREA
            </label>
            <br/>
            <select 
                className="form-control-lg" 
                value={area}
                onChange={(e)=>{setArea(e.target.value)}}
            >
                <option value=""></option>
                <option value="1">PLANEACIÓN OPERATIVA</option>
                <option value="2">CONTROL OPERATIVO</option>
                <option value="3">SOPORTE OPERATIVO</option>
                <option value="4">GESTIÓN OPERATIVA</option>
                <option value="5">IVR PLATAFORMAS</option>
                <option value="6">RELACIONES PRIORITARIAS</option>
                <option value="7">TRAFICO PROACTIVO</option>
                <option value="8">COMPAÑIA</option>
            </select>
            <br/>
       
            <label className='titulos'>
                ESTADO
            </label>
            <br/>
            <select className="form-control-lg" value={estado} onChange={(e)=>{setEstado(e.target.value)}}>
                <option value=""></option>
                <option value="ACTIVO" >ACTIVO</option>
                <option value="INACTIVO">INACTIVO</option>
            </select>
            <br/>
            
            <label className='titulos'> 
                PERIODICIDAD DE ACTUALIZACIÓN 
            </label>
            <br/>
            <select className="form-control-lg" value={periodicidad} onChange={(e)=>{setPeriodicidad(e.target.value)}}>
                <option value=""></option>
                <option value="EN LINEA">EN LINEA</option>
                <option value="DIARIO">DIARIO</option>
                <option value="SEMANAL">SEMANAL</option>
                <option value="MENSUAL">MENSUAL</option>
                <option value="NO APLICA">NO APLICA</option>  
            </select>
            <br/>
        
            <label className='titulos'> 
                RELEVANCIA 
            </label>
            <br/>
            <select className="form-control-lg" value={relevancia} onChange={(e)=>{setRelevancia(e.target.value)}}>
                <option value=""></option>
                <option value="1">ALTA</option>
                <option value="2">MEDIA</option>
                <option value="3">BAJA</option>
            </select>
            <br/>

            <label className='titulos'> GERENCIA </label>
            <br/>
            <select className="form-control-lg" value={gerencia} onChange={(e)=>{setGerencia(e.target.value)}}>
                <option value=""></option>
                <option value="1">TRAFICO INBOUND</option>
                <option value="2">TRAFICO PRIORITARIO</option>
                <option value="3">RELACIONES PRIORITARIAS</option>
                <option value="4">DIGITAL PROACTIVO</option>
                <option value="5">PLANEACION Y CONTROL OPERATIVO SAC</option>
                <option value="6">TODAS</option>
                <option value="7">SOPORTE OPERATIVO</option>
                <option value="8">COMPAÑIA</option>
            </select>
            <br/>

            <label className='titulos'> TIPO INFORME </label>
            <br/>
            <select className="form-control-lg" value={tipoInforme} onChange={(e)=>{setTipoInforme(e.target.value)}}>
                <option value=""></option>
                <option value="1">EXCEL</option>
                <option value="2">POWER BI</option>
                <option value="3">POWER POINT</option>
                <option value="4">SHARE POINT</option>
                <option value="5">ACCESS</option>
                <option value="6">AVANZA</option>
                <option value="7">ONE DRIVE</option>
                <option value="8">WEB</option>
                <option value="9">NO APLICA</option>
            </select>
            <br/>

            { tipoInforme === "8" &&
                <div>
                    <label className='titulos'>
                        LOGO WEB
                    </label>
                    <br/>
                    <div >
                    <img className='imagen-logo' style={{margintop: "10px", marginleft: "15px", width: "30PX", height: "30PX"}} src ={previewLogo} alt="Preview" />
                    <br/>
                    <input
                        type="file" 
                        onChange={handlefilelogo}
                        name="file"
                    />
                    <button 
                    className='btn'
                    onClick={handlepreviewlogo}
                    >
                        Validar
                    </button>
                    </div>
                    <br/>
                    <small>
                        Por favor guarde el archivo con el mismo nombre del la pagina web, sin espacios
                        o caracteres especiales.
                        Dar clic en validar 
                    </small>
                    <br/>
                </div>
            }
            
            <label className='titulos'>RESPONSABLES</label>
            <br/>
            <select className="form-control-lg"
            value={responsable}
            onChange={(e)=>{setResponsable(e.target.value)}}
            >
                <option key={"0"} value=""></option>
                {responBD.map((BDresponsable)=>(
                    <option key={BDresponsable.ID_RESPONSABLE} value={BDresponsable.ID_RESPONSABLE}>{BDresponsable.NOM_RESPONSABLE}</option>
                ))}
            </select>
            <br/>

            <button 
            className="btnres"
            onClick={handleNewResp}
            style={{outline: "none"}}
            >
                Agregar un nuevo responsable
            </button>
            <br/>
        
            <label className='titulos'>
                IMAGEN
            </label>
            <br/>
            <div >
            <img className='imagen' style={{height:"230px", width: "302px"}} src ={preview} alt="Preview" />
            <br/>
            <input
                type="file" 
                onChange={handlefileinput}
                name="file"
            />
            <button 
            className='btn'
            onClick={handlepreview}
            >
                Validar
            </button>
            </div>
            <br/>
            <small>
                Por favor guarde el archivo con el mismo nombre del informe, sin espacios
                o caracteres especiales.
                Dar clic en validar 
            </small>
            <br/>
      
            <label className='titulos'>
                DESCRIPCION
            </label>
            <textarea
                type="text" 
                style={{height:'150px', width: '460px'}}
                className="form-control" 
                id="desinfor" 
                placeholder="Realice una breve descrición del informe"
                rows="5"
                cols="60"
                maxLength={180}
                value={descripcion}
                onBlur={handleimg}
                onChange = {(e)=>{setDescripcion(e.target.value)}}
            />
            <br/>
            <button className='btn'
                style={{margin: "0px"}} 
                onClick={handleRevForm}
            >
                Agregar
            </button>
            { 
                //ventana modal de la imagen
                loading  &&
                    <div className="modaloading"> 
                        <div className="modal-conload">                           
                                <Spinner animation="border" >
                                    <span className="visually-hidden"></span>
                                </Spinner>     
                        </div>
                    </div>
            }
            {
                //ventana modal de creación de responsable
                newRes &&
                    <div className="modal"> 
                        <div className="modal-content"> 
                            <button style={{outline: "none"}} className="cerrar" type="button" onClick={handleNewResp}>
                                <svg className="bi bi-x-circle-fill" viewBox="0 0 16 16">
                                    <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646z"/>
                                </svg>
                            </button>
                            <br/>
                            <FormRes handleNewResp={handleNewResp}/>        
                        </div>    
                    </div>
            }
        </div>
    )
}

export default FormCrea