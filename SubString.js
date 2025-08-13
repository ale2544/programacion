// Un sistema de gestion de pedidos recibe codigos de seguimiento en el formato: PED-2025-00045,Se nesecita
// extraer el año del pedido y el numero de orden usando el metodo SubString().
// Requisitos:
// 1. Extraer el año de pedido (2025) y el numero de orden (00045) usando substring().

import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// rl.question("Ingrese el codigo del pedido (ej: PED-2025-00045):",(codigo)=>{
//     const año= codigo.substring(4,8);
//     const numeroOrden= codigo.substring(9);
//        console.log(`año del pedido: ${año}`);
//        console.log(`numero de orden:${numeroOrden}`);
//  rl.close()
// })



// EJERCICIOS

// 1. En un formulario web pides al usuario su nombre completo y quieres
// asegurarte de que no haya espacios al inicio o final, y además quieres
// mostrar cuántos caracteres tiene el nombre sin contar los espacios.

// rl.question("ingrese su nombre completo:", (nombre)=>{
//     const nombreLimpio= nombre.tring();
//     const nombreSinEspacio= nombre.replaceAll("","");
//     const numCaract= nombreSinEspacio.length();

//     console.log(`Nombre Limpio: ${nombreLimpio}`);
//     console.log(`Nombre sin espacio: ${nombreSinEspacio}`);
//     console.log(`cantidad de caracteristicas sin espacios: ${numCaract}`);


//     rl.close();
// })

// 2. Un sistema de registro de usuarios necesita guardar todos los correos
// electrónicos en minúsculas para evitar duplicados causados por
// diferencias en mayúsculas y minúsculas. Además, se requiere verificar si
// el correo pertenece al dominio @gmail.com antes de aceptarlo.
// El programa debe:
// Solicitar al usuario su correo electrónico.
// Convertir el correo ingresado a minúsculas.
// Verificar si contiene el dominio @gmail.com.
// Mostrar en pantalla el correo normalizado y si es o no un dominio válido

// rl.question("Ingrese su correo electrónico:", (correo)=>{
// const correonormalizado= correo.toLocaleLowerCase();
// const dominiovalido= correo.endsWith("@gmail.com");

// console.log(`correo electronico ${correo}`);
// console.log(`correonormalizado ${correonormalizado}`);
// console.log(`dominio valido ${dominiovalido ? 'si' : 'no'}`);
// rl.close();
// })


// 3. de un código generado automáticamente solo se requiere mostrar los
// últimos 4 caracteres

// rl.question("Ingrese un codigo generado:",(codigo)=>{
//     const ultimosDigitos= codigo.slice(-4);
//     console.log(`Los ultimos 4 digitos son ${ultimosDigitos}`);
//     rl.close();
// })


// 4. Un programador quiere saber en qué parte de su mensaje aparece la
// palabra error.

rl.question("Ingrese un texto con la palabra error:", (mensaje)=>{
   console.log(mensaje.indexOf ("Error"));
    rl.close();
})
