// ==========================================
// 1. SIMULACIÓN DE BASE DE DATOS
// ==========================================

// Definición de la clase Persona 
class Persona {
    constructor(nombre, apellido, edad, ciudad) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.edad = edad;
        this.ciudad = ciudad;
    }
}

console.log("creando promesa"); 

const promesaDB = new Promise((resolve) => {
    // Simulamos una petición a base de datos con setTimeout 
    setTimeout(() => {
        const usuario = new Persona("Mario", "Bros", 55, "Mushroom kingdom"); 
        resolve(usuario); // El resolve entrega el objeto Persona 
    }, 2000);
});

console.log("registrando promesa"); 

promesaDB.then((respuesta) => {
    console.log("RESPUESTA:");
    console.log(respuesta); // Muestra el objeto de la clase Persona
});

console.log("esperando respuesta"); 


// ==========================================
// 2. PROMESA DE HORA DEL SISTEMA
// ==========================================

const promesaHora = new Promise((resolve, reject) => {
    const ahora = new Date();
    const segundos = ahora.getSeconds();
    const horaActual = ahora.toLocaleTimeString();

    // Lógica basada en los segundos actuales
    if (segundos > 30) { 
        // Si segundos > 30: PAR resuelve, IMPAR error 
        (segundos % 2 === 0) ? resolve(horaActual) : reject("Error: Segundos impares (>30)");
    } else { 
        // Si segundos <= 30: IMPAR resuelve, PAR error 
        (segundos % 2 !== 0) ? resolve(horaActual) : reject("Error: Segundos pares (<=30)");
    }
});

promesaHora
    .then(hora => console.log("Promesa Hora resuelta: " + hora))
    .catch(error => console.error(error));


// ==========================================
// 3. CÓDIGO PESADO Y DELAY
// ==========================================

const promesaPesada = new Promise((resolve) => {
    // Bloque de código pesado para enlentecer el navegador
    let suma = 0;
    for (let i = 0; i < 1000000000; i++) {
        suma += i;
    }
    resolve("Listo"); 
});

promesaPesada.then(res => console.log("RESPUESTA: " + res)); 

/**
 * EXPLICACIÓN DEL DELAY:
 * El navegador experimenta un retraso porque el código dentro del constructor de 
 * la Promesa se ejecuta de forma síncrona en el hilo principal. Al realizar un 
 * bucle tan grande, JavaScript bloquea cualquier otra operación (como mostrar 
 * otros mensajes o responder a clics) hasta que termina el cálculo. 
 * Las promesas gestionan el resultado después, pero el "trabajo pesado" inicial 
 * consume los recursos del sistema inmediatamente.
 */