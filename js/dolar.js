// Seleciona o botão da página
const botao = document.querySelector("button");

// Configura eventos padrão dos inputs
configurarInputs();

// Evento de clique
botao.addEventListener("click", function () {

    // Captura os valores
    const valorReais = Number(document.getElementById("valorReais").value);
    const taxaCambio = Number(document.getElementById("taxaCambio").value);

    // Validação visual
    if (!validarTodosInputsVisual()) {
        exibirResultado("resultado", "Preencha todos os campos corretamente.", "erro");
        return;
    }

    // Conversão
    const valorDolar = valorReais / taxaCambio;

    // Formatação
    const valorFormatado = valorDolar.toFixed(2);

    // Resultado
    exibirResultado("resultado", "Valor em dólar: US$ " + valorFormatado);

});

// Configura tecla Enter
configurarEnter(botao);