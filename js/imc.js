// Seleciona o botão da página
const botao = document.querySelector("button");

// Configura eventos padrão dos inputs
configurarInputs();

// Evento de clique
botao.addEventListener("click", function () {

    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    if (!validarTodosInputsVisual()) {
        exibirResultado("resultado", "Preencha todos os campos corretamente.", "erro");
        return;
    }

    const imc = peso / (altura * altura);
    const imcFormatado = imc.toFixed(2);

    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else {
        classificacao = "Obesidade";
    }

    exibirResultado("resultado", "IMC: " + imcFormatado + " (" + classificacao + ")");

});

// Configura tecla Enter
configurarEnter(botao);