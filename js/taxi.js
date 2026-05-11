// Seleciona o botão da página
const botao = document.querySelector("button");

// Configura eventos padrão dos inputs
configurarInputs();

// Evento de clique
botao.addEventListener("click", function () {

    const distancia = Number(document.getElementById("distancia").value);
    const valorKm = Number(document.getElementById("valorKm").value);

    if (!validarTodosInputsVisual()) {
        exibirResultado("resultado", "Preencha todos os campos corretamente.", "erro");
        return;
    }

    const valorCorrida = distancia * valorKm;
    const valorFormatado = valorCorrida.toFixed(2);

    exibirResultado("resultado", "Valor da corrida: R$ " + valorFormatado);

});

// Configura tecla Enter
configurarEnter(botao);