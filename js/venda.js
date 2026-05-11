// Seleciona o botão da página
const botao = document.querySelector("button");

// Configura eventos padrão dos inputs
configurarInputs();

// Evento de clique
botao.addEventListener("click", function () {

    const precoCusto = Number(document.getElementById("precoCusto").value);
    const lucro = Number(document.getElementById("lucro").value);

    if (!validarTodosInputsVisual()) {
        exibirResultado("resultado", "Preencha todos os campos corretamente.", "erro");
        return;
    }

    // Cálculo do preço de venda
    const precoVenda = precoCusto + ((lucro * precoCusto) / 100);

    const valorFormatado = precoVenda.toFixed(2);

    exibirResultado("resultado", "Preço de venda: R$ " + valorFormatado);

});

// Configura tecla Enter
configurarEnter(botao);