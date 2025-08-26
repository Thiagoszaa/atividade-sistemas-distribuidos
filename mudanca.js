export function mudaTudo(input) {
    let msg = input.toUpperCase();
    msg = "Mensagem é: " + msg + " | Data: " + new Date().toLocaleDateString("pt-BR");
    return msg;
}
