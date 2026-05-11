// Seleciona o botão da página
const botao = document.querySelector("button");

// Configura eventos padrão dos inputs
configurarInputs();

// Evento de clique
botao.addEventListener("click", function () {

    const valorTotal = Number(document.getElementById("valorTotal").value);
    const desconto = Number(document.getElementById("desconto").value);

    if (!validarTodosInputsVisual()) {
        exibirResultado("resultado", "Preencha todos os campos corretamente.", "erro");
        return;
    }

    // Cálculo do desconto
    const valorFinal = valorTotal - ((desconto * valorTotal) / 100);

    const valorFormatado = valorFinal.toFixed(2);

    exibirResultado("resultado", "Valor final com desconto: R$ " + valorFormatado);

});

// Configura tecla Enter
configurarEnter(botao);