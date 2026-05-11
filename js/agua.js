// Seleciona o botão da página
const botao = document.querySelector("button");

// Configura eventos padrão dos inputs
configurarInputs();

// Evento de clique
botao.addEventListener("click", function () {

    const peso = Number(document.getElementById("peso").value);

    if (!validarTodosInputsVisual()) {
        exibirResultado("resultado", "Preencha todos os campos corretamente.", "erro");
        return;
    }

    // Recomendação simples: 35 ml de água por kg corporal
    const aguaMl = peso * 35;

    const aguaLitros = aguaMl / 1000;
    const aguaFormatada = aguaLitros.toFixed(2);

    exibirResultado("resultado", "Consumo recomendado: " + aguaFormatada + " litros por dia");

});

// Configura tecla Enter
configurarEnter(botao);