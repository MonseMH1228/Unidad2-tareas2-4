/*Archivo manejador de Datos
es decir: Resuelve las peticiones de el fetch y dibuja la tabla
    ! posible agregar mas funsiones
*/


//funsion que resive una url, que es una promesa creada por fetch await
export async function fetchJson(url) {
    //a la espera de una promesa
  const response = await fetch(url);
  // regresa la respuesta del Json
  return response.json();
}

export function makeMemberRows(data, partidoSeleccionado = [], estado = "") {
  const members = data.results[0].members;
  const filtrado = members.filter(member => {
    const coincidenciaPartido =
        partidoSeleccionado.length === 0 || partidoSeleccionado.includes(member.party);

    const coincidenciaEstado = estado === ""|| member.state === estado;
    return coincidenciaEstado && coincidenciaPartido
  })

  return filtrado.map(member => `
    <tr>
      <td>${nombreCompleto(member)}</td>
      <td>${member.party}</td>
      <td>${member.state}</td>
      <td>${yearsActive(member.begin_date, member.end_date)}</td>
    </tr>
  `).join('');

    //Usando una funsion asincrona, (map) sinedo data un arreglo podemos obtener los paramentros como  "member.nombre"
    // const members = data.results[0].members;

    // const filtrado = partidoSeleccionado.length > 0
    // ?members.filter(members => partidoSeleccionado.includes(members.party))
    // :members;

    // return filtrado.map(member => `
    //     <tr>
    //         <td>${nombreCompleto(member)}</td>
    //         <td>${member.party}</td>
    //         <td>${member.state}</td>
    //         <td>${yearsActive(member.begin_date, member.end_date)}</td>
    //     </tr>
    //     `).join('');
    //crea mi poderosisima tabla
//     return members.map(member => ` 
//     <tr>
//       <td>${nombreCompleto(member)}</td>
//       <td>${member.party}</td>
//       <td>${member.state}</td>
//       <td>${yearsActive(member.begin_date, member.end_date)}</td>
//     </tr>
//   `).join('');


}


function yearsActive(begin_date, end_date) {
  let startYear = new Date(begin_date).getFullYear();
  let endYear = end_date
    ? new Date(end_date).getFullYear()
    : new Date().getFullYear();

    endYear = new Date(end_date).getFullYear();
    endYear=parseInt(end_date)
    startYear=parseInt(startYear)
  return endYear - startYear;
}

function nombreCompleto(member){
    if(member.middle_name == null){
        return `${member.first_name} ${member.last_name}`
    }else{
        return `${member.first_name} ${member.middle_name} ${member.last_name}`
    }
}



//Filtrado de datos 

const parties = {
    D: 'Democrat',
    R: 'Republican',
    I: 'Independent'
}









