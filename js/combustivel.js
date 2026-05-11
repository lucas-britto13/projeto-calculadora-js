// Seleciona o botão da página
const botao = document.querySelector("button");

// Configura eventos padrão dos inputs
configurarInputs();

// Evento de clique
botao.addEventListener("click", function () {

    const distancia = Number(document.getElementById("distancia").value);
    const litros = Number(document.getElementById("litros").value);

    if (!validarTodosInputsVisual()) {
        exibirResultado("resultado", "Preencha todos os campos corretamente.", "erro");
        return;
    }

    const consumo = distancia / litros;
    const consumoFormatado = consumo.toFixed(2);

    exibirResultado("resultado", "Consumo médio: " + consumoFormatado + " km/l");

});

// Configura tecla Enter
configurarEnter(botao);