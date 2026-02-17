
// export function miembrosPorPatido (members){
//     {
//         return{
//             R:members.filter(m => m.party=== R).length,
//             D:members.filter(d => d.party === D).length,
//             I:members.filter(i => i.party === I).length
//         }
//     }
    
// }

    export function miembrosPorPartido(members){
        const partidos = ["R", "D", "I"]

        return partidos.map(partido => {
            const miembrosFiltrados = members.filter(m => m.party === partido);
            const total = mienmbrosFiltrados.length;

            const promedioVotos = total === 0 
            ? 0
            : miembrosFiltrados.reduce ((acc, m) => acc + m.votes_with_party_pct, 0)
            return{
                partido,
                total,
                promedioVotos: promedioVotos.toFixed(2)
            };
        });
    }