import React, {useEffect, useState} from 'react'
import { Peticiones } from '../../Servicios/Peticiones';
import "./EsLogin.css"
import FormCrea from './FormCrea';
import FormEdit from './FormEdit';
import ChangeEstado from './ChangeEstado';
import moment from 'moment';

function AdminL () {

    const [filtro, setFiltro] = useState([]);
    const [tFiltrada, setTFiltrada] = useState([]);
    const [showModal, setShowModal] = useState (false);
    const [showModalEdit, setShowModalEdit]= useState(false);
    const [showModalEst, setShowModalEst]= useState(false);
    const [showModalImg, setShowModalImg]= useState(false)
    const [editForm, setEditForm] = useState (null);
    const [estId, setEstId] = useState (null);
    const [estChange, setEstChange] = useState ("")
    const [appMod, setAppMod] = useState ("")
    const [webMod, setWebMod] = useState ("")    
    const [imgMod, setImgMod] = useState ("")
    const [arMod, setArMod] = useState ("")
    const [urlMod, setUrlMod] = useState ("")
    const [gerMod, setGerMod] = useState ("")
    const [resMod, setResMod] = useState ("")
    const [desMod, setDesMod] = useState ("")
    const [viMod, setViMod] = useState ("")
    const [nomMod, setNomMod] = useState ("")
    const [revToken, setRevToken]= useState(localStorage.getItem('token'))
    //Almacenar los datos del usuarioaministrador
    const [usuAdmin, setUsuAdmin] = useState([])

    useEffect (()=>{
        setRevToken(localStorage.getItem('token'))
        console.log(localStorage.getItem('usuario'))
        handlefiltrado()
          },[revToken])

    function toogleModal(){
        setShowModal(!showModal)
    }

    function toogleModalEdit (){
        setShowModalEdit(!showModalEdit)
    }

    function toogleModalEst (){
        setShowModalEst(!showModalEst)
    }

    function toogleModalImg(){
        setShowModalImg(!showModalImg)
    }

    //importar el controlador de fetch
    let control = Peticiones();
    let url = "http://100.123.40.172/backend/jsondata"
    let urlUsu ="http://100.123.40.172/backend/responsables/json"
        
    //Invoca al metodo get
    useEffect(() => {
        control.get(url).then(data => mostrarData(data));
        //Trae los datos de la BD y Setea los Arrays
    }, []);

    useEffect(() => {
        control.get(urlUsu).then(data => mostrarNomUsu(data));
    }, []);

        
    // Setear filtro con los valores de todos los informes
    const mostrarData = (data) => {
        setFiltro(data)
        setTFiltrada(data)
    };  

    const mostrarNomUsu = (data) => {
        setUsuAdmin(data)
    };

    const valUsu=localStorage.getItem('usuario')

    const handlefiltrado =()=>{    
            const filteredArray = usuAdmin.filter(item => {
                return item.USUARIO_RED === valUsu;
              }); 
              setUsuAdmin(filteredArray)
    }
    
    // Cada vez que cambie el input filtrar autFComatiamente
    const handleChange = (e) => {
        filtrar(e.target.value);
    };

    //Filtra el array de tabla y setea el array informes con los valores filtrados
    const filtrar = (terminoBusqueda) => {
        var resultadosBusqueda = filtro.filter((elemento) => {
            if (
                elemento.INFORME.toString()
                .toLowerCase()
                .includes(terminoBusqueda.toLowerCase())
            ) {
                return elemento;
            }
        });
        setTFiltrada(resultadosBusqueda);
    };

    //Seteo de estados
    const handleid = (id) =>{
        setEditForm(id)
    }

    const handleEstID = (id) =>{
        setEstId(id)
    }

    const handleEstChange = (estado)=>{
        setEstChange(estado)
    }

    const handleimg =(modapp, modWeb, img, modAre, modUrl, modDes, modVi, modGer, modRes, modNom) =>{
        setAppMod(modapp)
        setWebMod(modWeb)
        setImgMod(img)
        setArMod(modAre)
        setUrlMod(modUrl)
        setDesMod(modDes)
        setViMod(modVi)
        setGerMod(modGer)
        setResMod(modRes)
        setNomMod(modNom)
    }

    const handleRuta= ()=>{
        localStorage.setItem('time', moment().format('YYYY-MM-DD HH:mm:ss.SSS'))
        localStorage.setItem('token', null);
        localStorage.setItem('usuario', null) 
        window.location.href = '/go/Login'; 
    }

        if (revToken !== "null")
        {
            return (
            
                <div style={{ marginLeft:"5PX", width: "95%"}} >
                    <br/>
                    <div className="Contitulo">
                        <div className="titulo-adm"> 
                            <h3> Inventario de reportes </h3>   
                        </div>
                        <div className="dropdown">
                        <button className="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton" data-toggle="dropdown"
                                 aria-haspopup="true" aria-expanded="false" onClick={()=>{handlefiltrado()}}>
                            <svg style={{marginRight: "5px"}} width="25" height="25" fill="currentColor" className="bi bi-person-circle" viewBox="0 0 16 16">
                                <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>
                                <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"/>
                            </svg>
                            Log Out
                        </button>
                        <div className="dropdown-menu dropdown-menu-right" aria-labelledby="dropdownMenuButton">
                            <p className="dropdown-item">{usuAdmin.map((user)=>(user.NOM_RESPONSABLE))}</p>
                            <button className="dropdown-item" onClick={handleRuta}>Cerrar sesión</button>
                        </div>
                        </div>
                       
                    </div>
                    <div className='filtro-con'>
                        <input 
                            className='buscar'
                            placeholder='Buscar informe'
                            onChange={handleChange}
                        >
                        </input>
                        <button 
                            className='btnImg' 
                            style={{background: "none", width: "45px", height: "45px",outline: "none"}}
                            onClick={toogleModal}
                        >
                            <svg 
                                width="30" height="30" fill="var(--danger)" className="bi bi-plus-circle-fill" 
                                viewBox="0 0 16 16"><path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8.5 4.5a.5.5 0 0 0-1 0v3h-3a.5.5 0 0 0 0 1h3v3a.5.5 0 0 0 1 0v-3h3a.5.5 0 0 0 0-1h-3v-3z"/>
                            </svg>
                        </button>
                        { // Modal de crear
                        showModal ===true &&
                            <div className="modal"> 
                                <div className="modal-content"> 
                                    <button style={{outline: "none"}} className="cerrar" type="button" onClick={toogleModal}>
                                        <svg className="bi bi-x-circle-fill" viewBox="0 0 16 16">
                                            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646z"/>
                                        </svg>
                                    </button>
                                    <br/>
                                    <FormCrea toogleModal={toogleModal}/>
                                </div>    
                            </div>
                        }
                    </div>
                    <table className="table">
                        <thead className="table-dark">
                            <tr style={{textAlign: "center"}}>
                                <th scope="col" >NOMBRE INFORME</th>   
                                <th scope="col">INFORME</th>
                                <th scope="col">APLICACIÓN</th>  
                                <th scope="col" >RESPONSABLE</th>
                                <th scope="col" >AREA</th>  
                                <th scope="col" >RELEVANCIA</th>   
                                <th scope="col" >ESTADO</th>
                                <th scope="col" >USUARIO MODIFICADOR</th>
                                <th scope="col" >FECHA ACTUALIZACIÓN</th>
                                <th scope="col" >EDITAR</th>
                                <th scope="col" >CAMBIAR ESTADO</th>
                            </tr>
                        </thead>
                        <tbody className='bodytable'>
                            { tFiltrada.map((dtfiltrados)=>(
                                <tr key = {dtfiltrados.ID}>
                                    <td style={{textAlign: "center"}}>{dtfiltrados.INFORME}</td>
                                    <td style={{textAlign: "center"}}>
                                        <button className='btnImg' 
                                            onClick={()=>{toogleModalImg();handleimg(dtfiltrados.APLICACION, dtfiltrados.TIPOWEB, dtfiltrados.IMAGEN, dtfiltrados.AREA, dtfiltrados.URL, dtfiltrados.DESCRIPCION, dtfiltrados.VISITAS, dtfiltrados.GERENCIA, dtfiltrados.RESPONSABLE, dtfiltrados.INFORME)}} 
                                            style={{background: "none", outline: "none"}}
                                            target="_blank" 
                                            role="button">
                                            <svg  width="26" height="26" fill="currentColor" className="bi bi-eye-fill" viewBox="0 0 20 20">
                                                <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z"/>
                                                <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8zm8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"/>
                                            </svg>
                                        </button>
                                    </td>
                                    <td style={{textAlign: "center"}}>{dtfiltrados.APLICACION}</td>
                                    <td style={{textAlign: "center"}}>{dtfiltrados.RESPONSABLE}</td>
                                    <td style={{textAlign: "center"}}>{dtfiltrados.AREA}</td>
                                    <td style={{textAlign: "center"}}>{dtfiltrados.RELEVANCIA}</td>
                                    <td style={{textAlign: "center"}}>{dtfiltrados.ESTADO}</td>
                                    <td style={{textAlign: "center"}}>{dtfiltrados.USURED}</td>
                                    <td style={{textAlign: "center"}}>{moment(dtfiltrados.FMODIFIC).utc().format('YYYY-MM-DD HH:mm:ss')}</td>
                                    <td>
                                        <button className='btnImg'
                                            style={{marginLeft: "12px", background: "none",outline: "none"}}
                                            onClick={()=>{toogleModalEdit(); handleid(dtfiltrados.ID)}}
                                        >
                                            <img style={{width:'20px', height:'22px'}} src='../../../go/lapiz.PNG'/>
                                        </button>
                                    </td>
                                    <td style={{textAlign: "center"}}>
                                        <button className='btnImg'
                                            style={{marginLeft: "12px", background: "none",outline: "none"}}
                                            onClick={()=>{toogleModalEst(); handleEstID(dtfiltrados.ID);handleEstChange(dtfiltrados.ESTADO)}}
                                        > 
                                            {
                                                dtfiltrados.ESTADO === "ACTIVO" ? 
                                                <img 
                                                style={{width:'35px', height:'35px'}} 
                                                src='../../../go/switch.PNG'/>
                                                : 
                                                <img 
                                                style={{width:'40px', height:'38px'}} 
                                                src='../../../go/off-button.PNG'/>
                                            }   
                                        </button>
                                    </td>
                                </tr> 
                            ))}    
                        </tbody> 
                    </table>
                    
                    { 
                        //ventana modal de editar
                        showModalEdit ===true &&
                        <div className="modal"> 
                            <div className="modal-content"> 
                                <button style={{outline: "none"}} className="cerrar" type="button" onClick={toogleModalEdit}>
                                    <svg className="bi bi-x-circle-fill" viewBox="0 0 16 16">
                                        <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646z"/>
                                    </svg>
                                </button>
                                <br/>
                                <FormEdit editForm={editForm} toogleModalEdit={toogleModalEdit} />        
                            </div>    
                        </div>
                    }
                    { 
                        //ventana modal de Estado
                        showModalEst ===true &&
                        <div className="modal"> 
                            <div className="modal-content"> 
                                <button style={{outline: "none"}} className="cerrar" type="button" onClick={toogleModalEst}>
                                    <svg  className="bi bi-x-circle-fill" viewBox="0 0 16 16">
                                        <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646z"/>
                                    </svg>
                                </button>
                                <br/>
                                <ChangeEstado estId={estId} estChange={estChange} toogleModalEst={toogleModalEst} />        
                            </div>    
                        </div>
                    }
                    { 
                        //ventana modal de la imagen
                        showModalImg ===true &&
                        <div className="modalimg"> 
                            <div className="modal-content">
                                <div className='h-modal'>
                                    { appMod === 'WEB' ?
                                        (
                                            <div className="border-img" style={{width: '5%'}}>
                                                <img
                                                src={`../../../go/${webMod}`}
                                                className={ appMod === "POWER BI" || appMod === "AVANZA" ? "card-img-type" : "card-img-type-o"}
                                                alt="Este es el logo de la aplicación"
                                                />
                                            </div>
                                        )
                                        :
                                        (
                                            <div className="border-img" style={{width: '5%'}}>
                                                <img
                                                src={`../../../go/${appMod}.PNG`}
                                                className={ appMod === "POWER BI" || appMod === "AVANZA" ? "card-img-type" : "card-img-type-o"}
                                                alt="Este es el logo de la aplicación"
                                                />
                                            </div>
                                        )
                                    }

                                    <h4 style={{width: '75%', textAlign: 'center', marginLeft: '20px'}} >
                                        {nomMod}
                                    </h4>
                                </div>
                                <button  style={{outline: "none"}} className="cerrar" type="button" onClick={toogleModalImg}>
                                    <svg className="bi bi-x-circle-fill" viewBox="0 0 16 16">
                                        <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646z"/>
                                    </svg>
                                </button>
                                <img className='imagen' onClick={()=>{window.open(`${urlMod}`, '_blank')}} style={{height:"300px", width: "410px", margin: 'auto', marginTop: '20px', cursor: 'pointer'}} src={`../../../go/Imagenes/${imgMod}`}/> 
                                <p className='LGerencia'> <strong> GERENCIA: </strong> {gerMod}</p>
                                <p > <strong> RESPONSABLE: </strong> {resMod}</p>
                                <p className='Ldescripcion'>{desMod}</p>
                                <div className ="conten-footer">
                                    <p className="txt-area-modal">
                                        {arMod}
                                    </p>
                                    <div className='visitas'>
                                        <svg  width="25" height="25" fill="#767676" className="bi bi-eye-fill">
                                            <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z"/>
                                            <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8zm8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"/>
                                        </svg>
                                        <p className="txt-visitas"> {viMod} </p>
                                    </div>
                                    {/*<button
                                        target="blank"
                                        className="btn-flecha"
                                        onClick={()=>{window.open(`${urlMod}`, '_blank')}}
                                    >
                                        <img src="../../../go/ir.png"
                                        className="flecha"
                                        />
                                    </button>*/}
                                </div>
                            </div>
                        </div>
                    }
                    
                </div> 
            );
         }
         else {
            
            handleRuta()
         }
}


export default AdminL;