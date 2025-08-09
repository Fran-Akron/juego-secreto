let numeroSecreto = 0;
let intentos = 0; 
let listaNumerosSorteados = [];
let numeroMaximo = 100;


console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento); 
    elementoHTML.innerHTML = texto;
    return;
    return;

}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
    console.log(intentos);
   
    if (numeroDeUsuario === numeroSecreto) {

        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${intentos === 1 ? "vez" : "veces"}. ¡Felicidades!`);
        document.getElementById("reiniciar").removeAttribute ("disabled");

    } else {
        //El Usuario no acertó

        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es menor');
        } else {
            asignarTextoElemento('p', 'El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }


    return;
}

//funciones siempre van afuera
function limpiarCaja(){
   document.querySelector("#valorUsuario").value = "";
  
}
function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()* numeroMaximo)+1;
    //Si el número generado ya está en la lista.
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
// Si ya sorteamos todos los números
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p', 'Ya no hay más números para sortear.');
        
        return; //salimos de la función
    } else {


    }


    if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();

    } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado; 
    }
    
}

function condicionesIniciales() {
    
asignarTextoElemento('h1', 'Juego del número secreto!');

asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
numeroSecreto = generarNumeroSecreto();
intentos = 1; //inicializar el número de intentos

}

function reiniciarJuego() {
    //limpiar la caja 
    limpiarCaja();

    //indicar mensaje de intervalo de números
    condicionesIniciales();

    //generar el número aleatorio
    numeroSecreto = generarNumeroSecreto();

    //inicializar el número de intentos
    

    //desactivar el botón de nuevo juego
    document.querySelector("#reiniciar").setAttribute("disabled", "true");

}


condicionesIniciales();
