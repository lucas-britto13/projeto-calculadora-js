// Seleciona o botão da página
const botao = document.querySelector("button");

// Configura eventos padrão dos inputs
configurarInputs();

// Evento de clique
botao.addEventListener("click", function () {

    // Captura os valores
    const distancia = Number(document.getElementById("distancia").value);
    const velocidade = Number(document.getElementById("velocidade").value);

    // Validação visual
    if (!validarTodosInputsVisual()) {
        exibirResultado("resultado", "Preencha todos os campos corretamente.", "erro");
        return;
    }

    // Cálculo do tempo
    const tempo = distancia / velocidade;

    // Formatação
    const tempoFormatado = tempo.toFixed(2);

    // Resultado
    exibirResultado("resultado", "Tempo estimado: " + tempoFormatado + " horas");

});

// Configura tecla Enter
configurarEnter(botao);