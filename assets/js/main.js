function calcularRanqueada(vitorias, derrotas) {
   
    let ranqueada;
    const result = vitorias - derrotas;

    if (result <= 10) {
        ranqueada = "Ferro";
    } else if (result >= 11 && result <= 20 ) {
        ranqueada = "Bronze";
    } else if (result <= 50) {
        ranqueada = "Prata";
    } else if (result <= 80) {
        ranqueada = "Ouro";
    } else if (result <= 99) {
        ranqueada = "Platina";
    } else if (result <= 110) {
        ranqueada = "Diamante";
    } else if (result >= 111){
        ranqueada = "Lendário";
    } else {
        ranqueada = "Ferro";
    }
    return `Parabéns! A sua ranqueada é <b>${ranqueada}</b>!`
}

/*Ao clicar no botão de confirmar, o cálculo será efetuado*/
const btnConfirm = document.getElementById("confirm");

btnConfirm.addEventListener("click", function() {

    const wins = Number(document.getElementById("wins").value);
    const defeats = Number(document.getElementById("defeats").value);

    /*Validação 1 - Caso deixe algum dos campos vazios*/
    if(wins == "" || defeats == "") {
        alert("Não deixe os campos vazios!");

        document.getElementById("wins").value = "";
        document.getElementById("defeats").value = "";
        return;
    }

    /*Validação 2 - Caso insira qualquer número que NÃO seja inteiro*/
    if(!Number.isInteger(wins) || !Number.isInteger(defeats)) {
        alert("Utilize apenas números inteiros!");
        document.getElementById("wins").value = "";
        document.getElementById("defeats").value = "";
        document.getElementById("message").innerHTML = "";
        return;
    }

    /*Tudo está certo? O cálculo será efetuado, e a mensagem do rank aparecerá*/
    const message = calcularRanqueada(wins, defeats);

    document.getElementById("message").innerHTML = message;
});

/*Botão para limpar os campos e a mensagem*/
const btnClean = document.getElementById("clean");

btnClean.addEventListener("click", function() {
    document.getElementById("wins").value = "";
    document.getElementById("defeats").value = "";
    document.getElementById("message").innerHTML = ""; });
