let numeroSecreto = 0;
let intento = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

condicionesIniciales();

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}
console.log(numeroSecreto)
function verificarIntento(){
    let NumeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(intento);
    if(numeroSecreto === NumeroDeUsuario){
        asignarTextoElemento('p', `Acertaste el numero secreto en ${intento} ${intento === 1 ? 'intento': 'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');

    } else {
            //El usuario no acerto
        if (NumeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p', 'El numero secreto es menor')
        } else {
            asignarTextoElemento('p', 'El numero secreto es mayor')
        }
                intento++;
                limpiarCaja()
    }
    return;
}
function reiniciarJuego(){
    //limpiar caja
    limpiarCaja();
    //mostrar mensaje de inicio
    //reiniciar el contador
    //generar numero aliatorio
    condicionesIniciales();
    //deshabilitar el boton nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true')
}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
   

   
   
    console.log(numeroGenerado)
    console.log(listaNumerosSorteados)
    
    if (listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p', 'Ya intentaste todos los numeros')
    }else{

        //si el numero generado esta incluido en la lista
    
        if (listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        } else{
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }    
}
function condicionesIniciales(){
asignarTextoElemento('h1', 'Juego del numero secreto');
asignarTextoElemento('p', `Indica un Numero del 1 al ${numeroMaximo}`);
numeroSecreto = generarNumeroSecreto();
intento = 1


}