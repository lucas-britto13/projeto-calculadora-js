// Seleciona o botão da página
const botao = document.querySelector("button");

// Configura eventos padrão dos inputs
configurarInputs();

// Evento de clique
botao.addEventListener("click", function () {

    const base = Number(document.getElementById("base").value);
    const altura = Number(document.getElementById("altura").value);

    if (!validarTodosInputsVisual()) {
        exibirResultado("resultado", "Preencha todos os campos corretamente.", "erro");
        return;
    }

    // Fórmula da área do triângulo
    const area = (base * altura) / 2;

    const areaFormatada = area.toFixed(2);

    exibirResultado("resultado", "Área do triângulo: " + areaFormatada);

});

// Configura tecla Enter
configurarEnter(botao);