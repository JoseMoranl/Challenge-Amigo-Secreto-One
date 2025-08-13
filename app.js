// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaAmigos= [];


function agregarAmigo(params) {
    cajaLimpia = "";
    userInput = document.getElementById('amigo')
    amigoNombre = userInput.value;
    listaAmigo1.push(amigoNombre);
    userInput.value = cajaLimpia;
    console.log(listaAmigos);
}

function mostrarListaAmigos(params) {
    ShowAmigo = document.getElementById("listaAmigos")
    ShowAmigo.innerHTML = "";
}

agregarAmigo();

