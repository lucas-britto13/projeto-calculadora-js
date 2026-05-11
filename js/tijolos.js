// Seleciona o botão da página
const botao = document.querySelector("button");

// Configura eventos padrão dos inputs
configurarInputs();

// Evento de clique
botao.addEventListener("click", function () {

    const alturaParede = Number(document.getElementById("alturaParede").value);
    const larguraParede = Number(document.getElementById("larguraParede").value);

    if (!validarTodosInputsVisual()) {
        exibirResultado("resultado", "Preencha todos os campos corretamente.", "erro");
        return;
    }

    // Área da parede
    const areaParede = alturaParede * larguraParede;

    // Área de um tijolo comum
    const areaTijolo = 0.02;

    // Quantidade de tijolos
    const totalTijolos = areaParede / areaTijolo;

    // Arredonda para cima
    const totalFinal = Math.ceil(totalTijolos);

    exibirResultado("resultado", "Quantidade de tijolos: " + totalFinal);

});

// Configura tecla Enter
configurarEnter(botao);