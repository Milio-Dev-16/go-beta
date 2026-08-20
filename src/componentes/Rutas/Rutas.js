import React, {Routes, Route} from "react-router-dom";
import "../Rutas/EsRutas.css"
//import Home from "../Home";
import GRelaPrio from "../GRelaPrio";
import GDigiProac from "../GDigiProac";
import GPlanConOpe from "../GPlanConOpe";
import GTrafInb from "../GTrafInb";
import GTrafPrio from "../GTrafPrio";
import BarraNav from "../BarraNav/BarraNav";
import Adminl from "../Crud/Adminl";
import Login from "../Crud/Login";
import Go from "../Go";
import AuthProvider from "../Crud/Vcontexto";



function Rutas(props) {

    const rutaservidor= "/GO";


    return(
        <div >
            <div className="wrapper">
                <div className="sidebar" >
                    <BarraNav />
                </div>
                <div className="contenido">
                    <div className="contenedor-rutas">
                        <Routes>
                            <Route path={rutaservidor} element={<div><AuthProvider><Go/></AuthProvider></div>}></Route>
                            <Route path={rutaservidor + "/Home"} element={<div><AuthProvider><Go/></AuthProvider></div>}></Route>
                            <Route path={rutaservidor + "/GTrafInb"} element={<div><GTrafInb/></div>}></Route>
                            <Route path={rutaservidor + "/GTrafPrio"} element={<div><GTrafPrio/></div>}></Route>
                            <Route path={rutaservidor + "/GRelaPrio"} element={<div><GRelaPrio/></div>}></Route>
                            <Route path={rutaservidor + "/GDigiProac"} element={<div><GDigiProac/></div>}></Route>
                            <Route path={rutaservidor + "/GPlanConOpe"} element={<div><GPlanConOpe/></div>}></Route>
                            <Route path={rutaservidor + "/Login"} element={<div><AuthProvider><Login/></AuthProvider></div>}></Route>
                            <Route path={rutaservidor + "/Adminl"} element={<div><AuthProvider>
                                    <Adminl/>
                            </AuthProvider></div>}></Route>
                        </Routes>
                        <footer className="footer">
                        <div className="text-center">
                            Claro - Copyright © - 2023
                            Gerencia de Planeación y Control Operativo SAC
                            Coordinación Gestión Operativa
                        </div>
                        </footer>
                    </div>
                </div>
            </div>
        </div>
    )

}

export default Rutas;

