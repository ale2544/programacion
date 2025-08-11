// importar el modulo
import readline from 'readline';

// crear la interfaz de lectura
const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout
})

// realizamos la pregunta
rl.question("Ingrese una frase", (frase)=>{
    console.log('\n === Tratamiento de cadenas ===');

    // 1.length
    const fraseLength = frase.length;
    console.log(`La ongitud de la frase es: ${fraseLength}`)
// 2.toUppercase
const fraseMayus = frase.toUpperCase();
console.log(`la frase en mayusculas es: ${fraseMayus}`);

// 3.tolowercase
const fraseninus = frase.toLowerCase();
console.log(`la frase en minusculas es: ${fraseninus}`);

// 4.trim
const frasetrim = frase.trim();
console.log(`la frase sin espacios al inicio y al final es : ${frasetrim}`);

// 5.subtring
const subcadena = frase.substring(2,6);
console.log(`los primeros 5 caracteres de la frase son: ${subcadena}`);

// 6.slice
const subcadenaslice = frase.slice(0,5);
console.log(`los primeros 5 caracteres de la frase son: ${subcadenaslice}`);

const subcadenaslice2 = frase.slice(-5);
console.log(`los primeros 5 caracteres de la frase son: ${subcadenaslice2}`);

// 7.replace
const fraseReemplazada = frase.replace('hola', 'adios');
console.log(`la frase con 'hola' reemplazado por 'adios' es: ${fraseReemplazada}`);

// 8.replaceAll
const fraseReemplazadaAll = frase.replaceAll('hola', 'adios');
console.log(`la frase con todas las ocurrencias de 'hola'reemplazada por 'adios' es: ${fraseReemplazadaAll}`);

// 9.split divide la frase en palabras separandolas por un espacio
const fraseArray = frase.split('');
console.log(`la frase dividida en palabras es: ${fraseArray}`);

// 10.includes
const incluyehola = frase.includes('hola');
console.log(`la frase incluye la palabra hola: ${incluyehola}`);

// 11.indexof
const indiceHola = frase.indexOf('hola');
console.log(`el indeice de la primera ocurrencia de 'hola'es: ${incluyehola}`);

// 12.starswith
const empiezaconHola = frase.startsWith('hola');
console.log(`la frase empieza con 'hola': ${empiezaconHola}`);

// 13.endswith 
const terminaconAdios = frase.endsWith('adíos');
console.log(`la frase termina con 'adios': ${terminaconAdios}`);
rl.close();
})