export const Peticiones =() =>{
    
     // Desarrollo de la logica del CRUD

     // Funcion para controlar las peticiones
    const petiFetch = (url,opt) => {

        //Se Asigna el valor de los headers, recibir datos en formato Json
        const cabeceras={
            accept: "application/json",
        };

        //En caso de no recibir respuesta de de baja el controlador
        const controller = new AbortController();

        //Se agrega el objeto controller a las opciones de nuestro objeto Fetch
        opt.signal=controller.signal;

        //El usuario debe especificar el metodo para Fecth en caso contrario default es GET
        opt.method = opt.method || "GET";

        // El usuario especifica las cabeceras a los headers inicializados caso contrario solo se toma el valor inicializado.
        opt.headers= opt.headers 
        ?{...cabeceras,...opt.headers} 
        :cabeceras

        //Se utiliza body  para indicar que las cadenas de String iran en json
        opt.body = JSON.stringify(opt.body) || false ;
        if(!opt.body) delete opt.body;
    
        // Configuración del tiempo de espera del controller con la API
        setTimeout(()=>controller.abort(),10000)

        return fetch(url,opt)
        .then(response => response.ok 
            ? response.json()
            : Promise.reject ({
                err:true,
                status: response.status || "00",
                statusText: response.statusText || "Ocurrio un error"
            })
            )
        .catch((err)=>err);
    };

    // Metodos principales de para peticiones res
    const get =(url,opt ={})=> petiFetch(url,opt);

    const post =(url,opt={})=>{
        opt.method="POST"
        return petiFetch(url,opt)
    }
    const put=(url,opt={})=>{
        opt.method="PUT"
        return petiFetch(url,opt)
    }
    const del =(url,opt={})=>{
        opt.method="DELETE"
        return petiFetch(url,opt)
    }

    return{
        get,
        post,
        put,
        del
    }
}

