// Seleciona o botão da página
const botao = document.querySelector("button");

// Configura eventos padrão dos inputs
configurarInputs();

// Evento de clique
botao.addEventListener("click", function () {

    // Converte os valores para número
    const comprimento = Number(document.getElementById("comprimento").value);
    const largura = Number(document.getElementById("largura").value);
    const altura = Number(document.getElementById("altura").value);

    // Usa função reutilizável para validar
    if (!validarTodosInputsVisual()) {
        exibirResultado("resultado", "Preencha todos os campos corretamente.", "erro");
        return;
    }

    // Cálculo do volume
    const volume = (comprimento * largura * altura) / 1000;

    // Formata o resultado
    const volumeFormatado = volume.toFixed(2);

    // Usa função reutilizável para exibir resultado
    exibirResultado("resultado", "Volume: " + volumeFormatado + " litros");

});

// Configura tecla Enter
configurarEnter(botao);