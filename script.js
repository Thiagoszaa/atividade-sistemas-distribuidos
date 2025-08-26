import { mudaTudo } from "./mudanca.js";

const input = document.getElementById("input");
const btnEnviar = document.getElementById("enviar");
const btnHistorico = document.getElementById("historico");
const mensagens = document.getElementById("mensagens");

const historico = [];

btnEnviar.addEventListener("click", () => {
    let texto = input.value.trim();

    if (texto === "") {
        alert("O campo não pode ficar vazio!");
        return;
    }

    texto = texto.replace(/thiago/gi, "***");

    const resultado = mudaTudo(texto);
    historico.push(resultado);

    mensagens.innerHTML = resultado; 

    input.value = "";
    input.focus();
});


btnHistorico.addEventListener("click", () => {
mensagens.innerHTML = historico.slice(-3).join("<br>");});
