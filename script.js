let valorActual = 0;

function actualizarPantalla() {
    document.getElementById("contador").innerText = valorActual;
}
function incrementar(){
    valorActual = valorActual + 1;
    actualizarPantalla();
}
function disminuir(){
    valorActual = valorActual - 1;
    actualizarPantalla();
}

document.getElementById("btnsumar").addEventListener("click", incrementar);
document.getElementById("btnrestar").addEventListener("click", disminuir);