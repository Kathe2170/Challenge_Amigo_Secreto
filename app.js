const inputAmigo = document.getElementById ("amigo");
const listaNombres = [];
const ulListaAmigos = document.getElementById ("listaAmigos");
const ulResultado = document.getElementById ("resultado");

function agregarAmigo() {
    const nombre = inputAmigo.value.trim();

    //Validar que la celda no esté vacía
    if (nombre === ""){
        alert ("Por favor escribir un nombre válido");
        return;
    }

    //Evitar duplicados
    if (listaNombres.includes(nombre)){
        alert ("Ese nombre ya está en la lista");
        inputAmigo.value = "";
        return;
    }

    listaNombres.push(nombre);
    ulListaAmigos.innerHTML += `<li>${nombre}</li>`;

    //Limpiar entrada al pulsar botón
    inputAmigo.value="";
}

function sortearAmigo () {
    if (listaNombres.length === 0) {
        alert ("No hay amigos en la lista para sortear");
        return;
    }

    const random = Math.floor(Math.random()* listaNombres.length);
    const amigoSecreto = listaNombres[random];
    ulResultado.innerHTML = `<li>El amigo secreto es: ${amigoSecreto}</li>`;


    //Limpiar la lista después de sortear
    listaNombres.length = 0;
    ulListaAmigos.innerHTML = "";
}
