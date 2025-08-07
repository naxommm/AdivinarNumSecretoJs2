let numSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
/* console.log(numSecreto); */

function asignarTxt (elemento, txt) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = txt;
    return;
}

function verificarIntento() {
    let numUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    console.log(intentos);
    //condicional para dar pista del número secreto
    if (numUsuario === numSecreto) {
        asignarTxt('p', `Has adivinado el número secreto, en ${intentos} ${intentos === 1 ? 'intento' : 'intentos'}! 🙀.`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
      if (numUsuario > numSecreto) {
        asignarTxt('p', `El número secreto es menor que ${numUsuario}.`);
      } else {
        asignarTxt('p', `El número secreto es mayor que ${numUsuario}.`);
      }
      intentos++;
      limpiarDato();
    }
    return;
}

function generarNumSecreto() {
  let numeroGenerado = Math.floor(Math.random() * numeroMaximo + 1);

  console.log(numeroGenerado);
  console.log(listaNumerosSorteados);
  
  if (listaNumerosSorteados.length == numeroMaximo) {
    asignarTxt("p", "Todos los números ya han sido sorteados. Reinicia el juego para comenzar de nuevo.");
  } else {

  }
  //si el numero ya se genero se incluye a la lista y se omite para que no se repita



  if (listaNumerosSorteados.includes(numeroGenerado)) {
    return generarNumSecreto();
  } else { 
    listaNumerosSorteados.push(numeroGenerado);
    return numeroGenerado;
  }

}

function limpiarDato() {
  document.querySelector('#valorUsuario').value = '';
}

function condicionesInicio() {
  asignarTxt("h1", "Juego del número secreto 🙀🙀");
  asignarTxt("p", `Adivina el número secreto entre 1 y ${numeroMaximo}.`);
  numSecreto = generarNumSecreto();
  intentos = 1;
}

function reiniciarJuego() {
  limpiarDato();
  condicionesInicio();
  document.querySelector('#reiniciar').setAttribute('disabled', true);
}

condicionesInicio();


