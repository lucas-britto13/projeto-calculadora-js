// Seleciona o botão da página
const botao = document.querySelector("button");

// Configura eventos padrão dos inputs
configurarInputs();

// Evento de clique
botao.addEventListener("click", function () {

    const milhas = Number(document.getElementById("milhas").value);

    if (!validarTodosInputsVisual()) {
        exibirResultado("resultado", "Preencha todos os campos corretamente.", "erro");
        return;
    }

    const quilometros = milhas * 1.60934;
    const quilometrosFormatado = quilometros.toFixed(2);

    exibirResultado("resultado", "Distância: " + quilometrosFormatado + " km");

});

// Configura tecla Enter
configurarEnter(botao);