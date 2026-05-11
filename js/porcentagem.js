// Seleciona o botão da página
const botao = document.querySelector("button");

// Configura eventos padrão dos inputs
configurarInputs();

// Evento de clique
botao.addEventListener("click", function () {

    const porcentagem = Number(document.getElementById("porcentagem").value);
    const valorBase = Number(document.getElementById("valorBase").value);

    if (!validarTodosInputsVisual()) {
        exibirResultado("resultado", "Preencha todos os campos corretamente.", "erro");
        return;
    }

    // Cálculo da porcentagem
    const resultadoPorcentagem = (porcentagem * valorBase) / 100;

    const valorFormatado = resultadoPorcentagem.toFixed(2);

    exibirResultado("resultado", porcentagem + "% de " + valorBase + " = " + valorFormatado);

});

// Configura tecla Enter
configurarEnter(botao);