
import{ nombreCompleto, yearsActive} from "/script/utils.js";
// import { miembrosPorPatido } from "./stats.js";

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
      <td>${member.votes_with_party_pct}</td>
    </tr>
  `).join('');
  }


  // export function makeCountRows(stats){
  //   const nombresPartidos ={
  //     R: "Republican",
  //     D: "Democrat",
  //     I: "Independent"
  //   };

  //   return stats.map(stats => `
  //       <tr>
  //           <td>Republican</td>
  //           <td>${nombresPartidos[stats.partido]}</td>
  //           <td>${stats.total}</td>
  //           <td>${stats.promedioVoto}</td>
  //       </tr>
  //     `);
  // }



 





