import React, {useState, useEffect} from 'react'
import './EsForm.css'
import moment from 'moment';

const ChangeEstado = (props) => {

    const [usuredmodic, setUsuredmodic] = useState(localStorage.getItem('usuario'))
    const [fModific, setModific]= useState(localStorage.getItem('time'))
    const [desApagado, setDesApagado] = useState("")
    const [modalDes, setModalDes] = useState(false)

    const [dEstado, setdEstado]= useState({
        ID: "",
        ESTADO: "" ,
        USUREDMODIC: "" ,
        FMODIC: "",
        DESAPAGADO: ""
    })
    const estID = parseInt(props.estId)
    const Estado = (props.estChange)
   

    const handleDesApagado =()=>{
        setModalDes(!modalDes)
        setModific (localStorage.setItem('time', moment().format('YYYY-MM-DD HH:mm:ss.SSS')))
    }

    const handleEstado =()=>{
        setdEstado({
            ID: `${estID}`,
            ESTADO: `${Estado}`,
            USUREDMODIC: `${usuredmodic}`,
            FMODIC: `${fModific}`,
            DESAPAGADO: `${desApagado}`
        })
    }


    useEffect(()=> {
        handleEstado()
    }, [desApagado])

    
    const handleDES = (e) => {
        const des = e.target.value
        setDesApagado(des)
    }

    const handleModal = () => {
        setModalDes(true)
    }

    const handlEstId = () =>{
            handleEstado()
            
            if(estID!== 0 && Estado !== "" && usuredmodic !== "" && fModific !== "" && desApagado !== ""){
                
                fetch("http://100.123.40.172/backend/updateEstado/json",  {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify( dEstado )
                })
                .then(response => response.json())
                .catch(error => {
                    console.error(error);
                });
                console.log(dEstado)
                window.alert("Actualización realizada correctamente")
                props.toogleModalEst(true)
                window.location.reload(true)
            }
        
    }
    
    const handleclic =()=>{
        props.toogleModalEst(true)
    }

    return (
        <div>
            <br/>
            <h4>¿Esta seguro que desea cambiar el estado del informe?</h4>
            <br/>
            <div>
                <button 
                    className="btn"
                    style={{height: "40px", width: "46px"}}
                    onClick={handleModal}
                >
                    Si
                </button>
                <button 
                    className="btn"
                    style={{height: "40px", width: "46px"}}
                    onClick={handleclic}
                > 
                    No
                </button>
            </div>

            {/* modal descripción apagado*/
            modalDes &&
            <div className="modal"> 
                <div className="modal-content"> 
                    <button style={{outline: "none"}} className="cerrar" type="button" onClick={handleDesApagado}
                    >
                        <svg className="bi bi-x-circle-fill" viewBox="0 0 16 16">
                            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646z"/>
                        </svg>
                    </button>
                    <br/>
                    <div className='des-apagado'>
                        <h5>Describa el motivo del cambio de estado del informe</h5>
                        <textarea
                            type="text" 
                            style={{height:'150px', width: '460px'}}
                            className="form-control" 
                            placeholder="Realice una breve descripción"
                            rows="5"
                            cols="60"
                            maxLength={180}
                            value={desApagado}
                            onBlur={handleDES}
                            onChange = {handleDES}
                        />
                        <button className='btn'
                            style={{marginTop: "15px", marginLeft: "0px"}} 
                            onClick={handlEstId}
                        >
                            Agregar
                        </button>
                    </div>
                </div>    
            </div>
            }
        </div>
    )
}

export default ChangeEstado