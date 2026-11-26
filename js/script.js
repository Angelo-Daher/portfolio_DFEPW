// Para saudar com o horario do dia
var hora = new Date().getHours();
var saudacao = document.getElementById("saudacao");

if (hora < 12) {
  saudacao.textContent = "Bom dia!";
} else if (hora < 18) {
  saudacao.textContent = "Boa tarde!";
} else {
  saudacao.textContent = "Boa noite!";
}


var botao = document.getElementById("botaoMais");
var textoExtra = document.getElementById("textoExtra");

botao.addEventListener("click", function () {
  if (textoExtra.style.display === "block") {
    textoExtra.style.display = "none";
    botao.textContent = "Ler mais";
  } else {
    textoExtra.style.display = "block";
    botao.textContent = "Ler menos";
  }
});


document.getElementById("ano").textContent = new Date().getFullYear();
