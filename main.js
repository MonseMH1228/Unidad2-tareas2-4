// import{ fetchJson, makeMemberRows} from './script/html.js';

// const API_URL = './src/congre.json';

// async function  loadDiputados() {
//     const data = await fetchJson(API_URL);
//     document.querySelector('#table_diputados').innerHTML = makeMemberRows(data);
    
// }

// loadDiputados();

/*Archivo manejador de Datos
es decir: Resuelve las peticiones de el fetch y dibuja la tabla
    ! posible agregar mas funsiones
*/


//funsion que resive una url, que es una promesa creada por fetch await
    export async function fetchJson(url) {
        //a la espera de una promesa
    const response = await fetch(url);
    //contante que me crara un nuevo "parametro" vacio para guardar las estadisticas
    const rawData = await response.json();
    // regresa la respuesta del Json
    //return response.json();

    //Esto me esta generando el nuevo objeto que tomare para guardar mis estadisticas 
    rawData.statistics = {};
    //me regresa el objeto modificado
    return rawData

    }
