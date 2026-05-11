// Seleciona o botão da página
const botao = document.querySelector("button");

// Configura eventos padrão dos inputs
configurarInputs();

// Evento de clique
botao.addEventListener("click", function () {

    const valorCompra = Number(document.getElementById("valorCompra").value);
    const valorPago = Number(document.getElementById("valorPago").value);

    if (!validarTodosInputsVisual()) {
        exibirResultado("resultado", "Preencha todos os campos corretamente.", "erro");
        return;
    }

    // Validação do troco
    if (valorPago < valorCompra) {
        exibirResultado("resultado", "O valor pago é menor que o valor da compra.", "erro");
        return;
    }

    const troco = valorPago - valorCompra;
    const trocoFormatado = troco.toFixed(2);

    exibirResultado("resultado", "Troco: R$ " + trocoFormatado);

});

// Configura tecla Enter
configurarEnter(botao);