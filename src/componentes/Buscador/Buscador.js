import React, { useEffect, useState, useRef } from "react";
import { Peticiones } from "../../Servicios/Peticiones";
import "./EsBuscador.css";

function Buscador() {
  const usuario = localStorage.getItem("usuario");

  useEffect(() => {
    if (usuario === "null") {
      localStorage.setItem("token", null);
    }
  }, []);

  //Desplegar el dropdown
  const [expandir, setExpandir] = useState(false);
  const [filSelect, setFilSelect] = useState(null);
  //Centar el buscador y luego alinear arriba
  const [alinear, setalinear] = useState(false);
  //Borra los caracteres del buscador
  const [verBuscado, setVerBuscado] = useState("");

  //Array contiene la busqueda filtrada
  const [informes, setInformes] = useState([]);
  //Array que contiene todos los valores de la vista de la base
  const [tabla, setTabla] = useState([]);
  //Almancena el valor buscado
  const [busqueda, setBusqueda] = useState("");
  const [Fbusqueda, setFBusqueda] = useState("");
  //constante para el focus
  const inputRef = useRef(null);

  //importar el controlador de fetch
  let control = Peticiones();
  let url = "http://100.123.40.172/backend/Bus/jsondata";

  //Invoca al metodo get
  useEffect(() => {
    //Trae los datos de la BD y Setea los Arrays
    control.get(url).then((data) => mostrarData(data));
  }, [busqueda]);

  const mostrarData = (data) => {
    setTabla(data);
  };

  //Administra los cambios en la barra buscadora
  const handleChange = (e) => {
    setBusqueda(e.target.value);
    setFBusqueda(e.target.value);
    filtrar(e.target.value);
    setVerBuscado("");
    setExpandir(true);
  };

  //Filtra el array de tabla y setea el array informes con los valores filtrados
  const filtrar = (terminoBusqueda) => {
    const tablaReemplazo = {
      á: "a",
      é: "e",
      í: "i",
      ó: "o",
      ú: "u",
      ü: "u",
      ñ: "n",
      Á: "a",
      É: "e",
      Í: "i",
      Ó: "o",
      Ú: "u",
      Ü: "u",
      Ñ: "n",
    };

    const BusSinTildes = terminoBusqueda.replace(
      /[áéíóúüñÁÉÍÓÚÜÑ]/gi,
      (match) => tablaReemplazo[match]
    );

    var resultadosBusqueda = tabla.filter((elemento) => {
      if (
        elemento.INFORME.toString()
          .replace(/[áéíóúüñÁÉÍÓÚÜÑ]/gi, (match) => tablaReemplazo[match])
          .toLowerCase()
          .includes(BusSinTildes.toLowerCase()) ||
        elemento.DESCRIPCION.toString()
          .replace(/[áéíóúüñÁÉÍÓÚÜÑ]/gi, (match) => tablaReemplazo[match])
          .toLowerCase()
          .includes(BusSinTildes.toLowerCase()) ||
        elemento.AREA.toString()
          .replace(/[áéíóúüñÁÉÍÓÚÜÑ]/gi, (match) => tablaReemplazo[match])
          .toLowerCase()
          .includes(BusSinTildes.toLowerCase()) ||
        elemento.INFORME.toString()
          .toLowerCase()
          .includes(BusSinTildes.toLowerCase()) ||
        elemento.DESCRIPCION.toString()
          .toLowerCase()
          .includes(BusSinTildes.toLowerCase()) ||
        elemento.AREA.toString()
          .toLowerCase()
          .includes(BusSinTildes.toLowerCase())
      ) {
        return elemento;
      }
    });
    const newArray = [...resultadosBusqueda]; // Copiar el array existente
    const nuevafila = {
      INFORME: `${terminoBusqueda}`,
    };
    newArray.unshift(nuevafila); // Agregar el valor nuevo al inicio del nuevo array
    setInformes(newArray);
  };

  const newinformes = informes.slice(1);

  //Setea el valor a filtrar de informes al dar click sobre un linea del dropdown
  const handleBusqueda = (Vbuscado) => {
    setVerBuscado(Vbuscado);
    setBusqueda(Vbuscado);
    filtrar(Vbuscado);
  };

  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    setSelectedIndex(selectedIndex);
    setFilSelect(selectedIndex);
    if (selectedIndex !== 0) {
      setBusqueda(informes[selectedIndex].INFORME);
    } else {
      setBusqueda(Fbusqueda);
    }
  }, [selectedIndex]);

  //Funcionalidad Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      filtrar(e.target.value);
      setExpandir(false);
      setalinear(true);
      setVerBuscado(e.target.value);
    }
    console.log("position:", selectedIndex, "keyCode:", e.key);
    if (e.key === "ArrowUp") {
      // Flecha arriba
      console.log("selec", selectedIndex);
      if (informes.length > 7) {
        setSelectedIndex((prevState) =>
          prevState === 0
            ? informes.length - 1 + (8 - informes.length)
            : prevState - 1
        );
      } else {
        setSelectedIndex((prevState) =>
          prevState === 0 ? informes.length - 1 : prevState - 1
        );
      }
    } else if (e.key === "ArrowDown") {
      // Flecha abajo
      console.log("selec", selectedIndex);
      setSelectedIndex(
        selectedIndex < informes.length - 1 && selectedIndex < 7
          ? selectedIndex + 1
          : 0
      );
    }
  };

  const handleVisitas = (IDcard, URLcard, cantViews) => {
    window.open(URLcard, "_blank");
    var cViews = cantViews + 1;
    if (cViews !== cantViews) {
      const vista = {
        ID: `${IDcard}`,
        CANTVIEW: `${cViews}`,
      };

      fetch("http://100.123.40.172/backend/visitas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(vista),
      })
        .then((response) => response.json())
        .catch((error) => {
          console.error(error);
        });
    }
  };

  return (
    <div className="busc">
      {/* contiene el buscador y el dropdown*/}
      <div className={alinear ? "container-aligment-NY" : "container-aligment"}>
        <img
          className={alinear ? "titulo" : "titulo-NY"}
          src={`../../../go/logoGo.PNG`}
        ></img>
        <div className="containerInput">
          <div className="sub-containerInput">
            <svg width="19" height="19" fill="#9aa0a6" className="bi-search">
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" />
            </svg>
            <input
              type="text"
              className="form-control"
              ref={inputRef}
              style={{ border: "none", boxShadow: "none" }}
              value={busqueda}
              placeholder="Buscar informe"
              onChange={handleChange}
              onKeyDown={handleKeyDown}
            />
            <button
              className="clear"
              onClick={() => {
                setBusqueda("");
                setSelectedIndex(0);
                setFilSelect(0);
                setVerBuscado("");
                setFBusqueda("");
                inputRef.current.focus();
              }}
            >
              <svg width="19" height="19" fill="#9aa0a6" className="bi-x-lg">
                <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z" />
              </svg>
            </button>
          </div>
          <button
            className="btn btnbus"
            style={{ marginLeft: "3px" }}
            //setea los valores del array informe con el contenido del buscador al dar click
            onClick={() => (
              handleBusqueda(busqueda), setExpandir(false), setalinear(true)
            )}
          >
            Buscar
          </button>
        </div>
        <div
          className={
            alinear && busqueda !== "" && verBuscado === ""
              ? "prinConDropdown"
              : null
          }
        >
          <div className="contenedorDropdown">
            <div className={expandir ? "dropdown-NY" : "dropdown-Bus"}>
              {busqueda &&
                informes.slice(0, 8).map((informe, index) => (
                  <li
                    key={index}
                    className={
                      filSelect === index ? "dropdown-row-s" : "dropdown-row"
                    }
                    //Setea los valor del array informes con el valor contenido en la fila selecionada al dar click
                    onClick={() => (
                      handleBusqueda(informe.INFORME),
                      setExpandir(!expandir),
                      setalinear(true)
                    )}
                    onMouseMove={() => (
                      setFilSelect(index), setSelectedIndex(index)
                    )}
                  >
                    <svg
                      width="19"
                      height="19"
                      fill="#9aa0a6"
                      className="bi-search"
                    >
                      <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" />
                    </svg>
                    <div className="txt-buscador">{informe.INFORME}</div>
                  </li>
                ))}
            </div>
          </div>
        </div>
        <div
          className={
            busqueda === "" ? "contenedor-listar" : "contenedor-listar-ny"
          }
        >
          <button
            className="bt-listarT"
            onClick={() => (
              handleBusqueda(" "),
              setExpandir(false),
              setalinear(true),
              inputRef.current.focus()
            )}
          >
            Listar todos
          </button>
        </div>
      </div>
      <div
        className={
          alinear && busqueda !== "" && verBuscado !== ""
            ? "cantResultados"
            : "cantResultados-NY"
        }
      >
        <strong>{newinformes.length}</strong> Resultados encontrados
      </div>

      {/*Muestra en pantalla las tarjetas con los informes filtrados en el array informes*/}
      <div className="contenidoBus">
        <div className="conTarjetas row">
          {verBuscado &&
            newinformes.map((informe) => (
              <div key={informe.ID} className="col-md-4">
                <div className="card">
                  <div className="card-head">
                    <div className="card-type">
                      {informe.APLICACION === "WEB" ? (
                        <div className="border-img">
                          <img
                            src={`../../../go/${informe.TIPOWEB}`}
                            className={
                              informe.APLICACION === "POWER BI" ||
                              informe.APLICACION === "AVANZA"
                                ? "card-img-type"
                                : "card-img-type-o"
                            }
                            alt="Este es el logo de la aplicación"
                          />
                        </div>
                      ) : (
                        <div className="border-img">
                          <img
                            src={`../../../go/${informe.APLICACION}.PNG`}
                            className={
                              informe.APLICACION === "POWER BI" ||
                              informe.APLICACION === "AVANZA"
                                ? "card-img-type"
                                : "card-img-type-o"
                            }
                            alt="Este es el logo de la aplicación"
                          />
                        </div>
                      )}
                    </div>
                    <div className="card-title">
                      <h6 className="card-title-h">{informe.INFORME}</h6>
                    </div>
                  </div>
                  <img
                    src={`../../../go/Imagenes/${informe.IMAGEN}`}
                    className="card-img-top"
                    alt="..."
                    onClick={() =>
                      handleVisitas(informe.ID, informe.URL, informe.VISITAS)
                    }
                  />
                  <div className="card-body">
                    <p className="card-text">{informe.DESCRIPCION}</p>
                  </div>

                  <div className="card-footer bg-transparent border-white">
                    <div className="card-views">
                      <svg
                        width="25"
                        height="25"
                        fill="#767676"
                        className="bi bi-eye-fill"
                      >
                        <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z" />
                        <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8zm8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
                      </svg>
                    </div>
                    <p className="txt-visitas">
                      {informe.VISITAS && !isNaN(informe.VISITAS)
                        ? Number(informe.VISITAS).toLocaleString()
                        : "0"}
                    </p>
                    <p className="txt-area">{informe.AREA}</p>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default Buscador;
