import{ fetchJson, makeMemberRows} from './script/html.js';

const API_URL = './src/congre.json';

async function  loadDiputados() {
    const data = await fetchJson(API_URL);
    document.querySelector('#table_diputados').innerHTML = makeMemberRows(data);
    
}

loadDiputados();