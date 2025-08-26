// Lista donde guardaremos los nombres de los amigos
let listaAmigos = [];

function agregarAmigo() {
    // 1) Tomamos el input por su id
    let userInput = document.getElementById('amigo');
    // 2) Obtenemos el texto y quitamos espacios al inicio/fin
    let amigoNombre = userInput.value.trim();
    // 3) Si está vacío, salimos (no agregamos nada)
    if (amigoNombre === "") {
       alert("Por favor, escribe un nombre.");
        return;
    }
    // 4) Agregamos el nombre al arreglo
    listaAmigos.push(amigoNombre);
    // 5) Limpiamos la caja de texto para el siguiente ingreso
    userInput.value = "";
    // 6) Actualizamos la lista en pantalla

    actualizarListaAmigos();
};


function actualizarListaAmigos() {
    // 1) Obtenemos el <ul> donde aparecerán los nombres
    let lista = document.getElementById("listaAmigos");
    // 2) Limpiamos el contenido actual para evitar duplicados
    lista.innerHTML = "";
    // 3) Recorremos el arreglo y creamos <li> para cada amigo
    for (let i = 0; i < listaAmigos.length; i++) {
        // Creamos un elemento de lista
        let li = document.createElement("li");
        // Asignamos el texto del amigo
        li.textContent = listaAmigos[i];
        // Agregamos el <li> al <ul>
        lista.appendChild(li);
    }
}

function sortearAmigo() {
    // 1) Validar que hay amigos en la lista
    if (listaAmigos.length === 0) {
        alert("No hay amigos para sortear");
        return;
    } else {

    //Generar un índice aleatorio entre 0 y listaAmigos.length - 1
    let indice = Math.floor(Math.random() * listaAmigos.length);
    //Obtener el nombre sorteado
    let amigoSorteado = listaAmigos[indice];
    //Mostrar el resultado en el <ul id="resultado">
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = ""; // limpiar resultados anteriores

    let li = document.createElement("li");
    li.textContent = `🎉 El amigo secreto es: ${amigoSorteado}`;
    resultado.appendChild(li);

    }

    
};
