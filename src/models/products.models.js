import fs from 'fs';
import path from "path";
/* const __dirname = import.meta.dirname;
const ruta = path.join(); */
import datos from "../data/data.json" with {type: "json"}
console.log(datos);

//const data = fs.readFileSync(data.txt, 'utf8');
//console.log(data);

/* export async function getProducts() {
    fs.readFile('..\data\data.json', 'utf8', (err, data) => {
        if (err) {
            console.error('Error al leer el archivo:', err);
            return;
        }
        console.log(data);
        const data_obj = JSON.parse(data)
        console.log(data_obj)
    });
} */

export async function getProducts() {
    return datos;
}