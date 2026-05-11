// Seleciona o botão da página
const botao = document.querySelector("button");

// Configura eventos padrão dos inputs
configurarInputs();

// Evento de clique
botao.addEventListener("click", function () {

    const consumo = Number(document.getElementById("consumo").value);
    const tarifa = Number(document.getElementById("tarifa").value);

    if (!validarTodosInputsVisual()) {
        exibirResultado("resultado", "Preencha todos os campos corretamente.", "erro");
        return;
    }

    const valorConta = consumo * tarifa;
    const valorFormatado = valorConta.toFixed(2);

    exibirResultado("resultado", "Valor da conta: R$ " + valorFormatado);

});

// Configura tecla Enter
configurarEnter(botao);