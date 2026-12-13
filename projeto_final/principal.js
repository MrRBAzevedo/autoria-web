let botaoSetupGamer = document.getElementById("botaoSetupGamer");
let botaoSetupTrabalho = document.getElementById("botaoSetupTrabalho");
let botaoSetupEstudo = document.getElementById("botaoSetupEstudo");
let imagemSetupGamer = document.getElementById("imagemSetupGamer");
let imagemSetupTrabalho = document.getElementById("imagemSetupTrabalho");
let imagemSetupEstudo = document.getElementById("imagemSetupEstudo");

function ImagemSetup(botao) {
    imagemSetupGamer.style.display = "none";
    imagemSetupTrabalho.style.display = "none";
    imagemSetupEstudo.style.display = "none";
    botaoSetupGamer.style.backgroundColor = "#333f5c";
    botaoSetupTrabalho.style.backgroundColor = "#333f5c";
    botaoSetupEstudo.style.backgroundColor = "#333f5c";

    if (botao == "gamer") {
        imagemSetupGamer.style.display = "block";
        botaoSetupGamer.style.backgroundColor = "#253250";
    } else if (botao == "trabalho") {
        imagemSetupTrabalho.style.display = "block";
        botaoSetupTrabalho.style.backgroundColor = "#253250";
    } else if (botao == "estudo") {
        imagemSetupEstudo.style.display = "block";
        botaoSetupEstudo.style.backgroundColor = "#253250";
    }
} 

botaoSetupGamer.addEventListener("click", () => ImagemSetup("gamer"));
botaoSetupTrabalho.addEventListener("click", () => ImagemSetup("trabalho"));
botaoSetupEstudo.addEventListener("click", () => ImagemSetup("estudo"));
/* Professora, essa aqui foi dica do ChatGPT! Para que uma função do EventListener possa enviar
um parâmetro sem ser executada automaticamente, é preciso utilizar "() =>", caso contrário, ela
será executada automaticamente e o seu retorno será utilizado no evento de "click". */




// botaoSetupGamer.addEventListener("click", function(event){
//     imagemSetupEstudo.style.display = "none";
//     imagemSetupTrabalho.style.display = "none";
//     imagemSetupGamer.style.display = "block";

// })

