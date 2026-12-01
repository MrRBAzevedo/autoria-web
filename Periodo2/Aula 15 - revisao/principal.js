function bodyclick() {
    /* Criando uma função com JavaScript */
    console.log("Clicou no body!")
}

document.body.addEventListener("mouseover", bodyclick);
/* Chamando uma função */

function eventoscroll() {
    console.log("Scroll ativo!!!")
}

window.addEventListener("scroll", eventoscroll)

function eventomousemove(event) {
    const x = event.clientX;
    const y = event.clientY;

    console.log("Mouse move" + x + "-" + y);
}

window.addEventListener('mousemove', eventomousemove);
const resultado = document.querySelector("#resultado");

const input = document.querySelector("#texto");
function eventokeydow(event) {
    console.log("Evento onkeydown: " + event.key);


    if (event.key == "Backspace") {
        resultado.innerHTML = ' ';
    } else if (event.key != "Dead" && event.key != "Shift") {
        resultado.innerHTML += event.key;
    }
}

document.addEventListener("keydown", eventokeydow);