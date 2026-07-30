const readline = require('readline/promises');
const rl = readline.createInterface({
    input :process.stdin,
    output : process.stdout
});

let continuar = true

const datos = {

ingresos : {
        cantidad :[],
        categoria : []
    },
gastos : {

       cantidad : [],
       categoria :[]

    }
}


async function recibirDatos(tipo) {
    let intentos = 0
    const maximoIntentos = 3

    while (intentos < maximoIntentos) {
        

    let cantidad =  parseFloat(await rl.question(`Ingresa la cantidad de ${tipo} : `))
    let categoria = (await rl.question(`Ingresa la categoria del ${tipo} : `)).trim()

       if (validar(cantidad,categoria,tipo)) {

         datos[tipo].cantidad.push(cantidad)
         datos[tipo].categoria.push(categoria)
         console.log(`✓ ${tipo} agregado correctamente.\n`);
         return;

   }

           intentos++;
        if (intentos < maximoIntentos) {
            console.log(`Intento restantes: ${maximoIntentos-intentos} .Reintentar.\n`);
        }
    if(intentos >= maximoIntentos ){
    
        console.log(`Error:Has alcanzado el limite de los intentos\n`);

    }

}

}

function validar(cantidad,categoria,tipo) {

    if (cantidad <= 0 || isNaN(cantidad) ) {
console.log(`Error: La cantidad ${tipo} debe ser un número mayor a 0.\n`);    
return false;
}

if (categoria.length < 3) {

console.log(`Error: Categoría debe tener al menos 3 caracteres.\n`)
return false;
} 

return true


}

function balance() {

if (datos.ingresos.cantidad.length == 0 && datos.gastos.cantidad.length == 0 ) {
        return "Necesita agregar datos para saber su balance\n"
      }
else {
    const ingreso = datos.ingresos.cantidad.reduce((ac,v) => ac+ v,0)

    const gasto = datos.gastos.cantidad.reduce((ac,v) => ac+ v,0)

    return `Su balance general es ${ingreso-gasto}\n`
}
    
}

function historial(){

console.log("\n=== HISTORIAL ===");


console.log("Ingresos:\n")
 if (datos.ingresos.cantidad.length == 0 ) {
console.log("Sin ingreso\n")
 }

else{
for (let i = 0; i < datos.ingresos.cantidad.length; i++) {
console.log(`${datos.ingresos.categoria[i]}: ${datos.ingresos.cantidad[i]}`
)
}}

console.log("Gastos:\n")

if (datos.gastos.cantidad.length == 0) {
    console.log("Sin gastos\n")

}
else{
for (let i = 0; i < datos.gastos.cantidad.length; i++) {

console.log(`${datos.gastos.categoria[i]}: ${datos.gastos.cantidad[i]}`)
}}
console.log(balance())

}
 async function servicios(op) {
    
    switch (op) {
        case 1:
           await recibirDatos("ingresos")
            break;
         case 2:
           await recibirDatos("gastos")
            break;

        case 3:
            console.log(balance())
            break;
         case 4:
           historial()
            break;
         case 5:
            continuar = false
            rl.close()
            console.log("Gracias por usar mi app 😊😊\n")
            break;
    
        default:
            console.log("\n❌ Opción no válida. Intenta nuevamente.\n");
            break;
    }
}

async function main() {
    
while (continuar) {
    
const opciones = parseInt(await rl.question(`Calculadora de gastos
1-Ingresos
2-Gastos
3-Balance
4-Historial
5-Salir
 \n`))
 if (isNaN(opciones)) {
       console.log(`❌ Ingresa un número válido.\n`);
        continue;
 }

 await servicios(opciones)

 }

}


main()