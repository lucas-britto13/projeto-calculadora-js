// Seleciona o botão da página
const botao = document.querySelector("button");

// Configura eventos padrão dos inputs
configurarInputs();

// Evento de clique
botao.addEventListener("click", function () {

    const areaParede = Number(document.getElementById("areaParede").value);
    const rendimento = Number(document.getElementById("rendimento").value);

    if (!validarTodosInputsVisual()) {
        exibirResultado("resultado", "Preencha todos os campos corretamente.", "erro");
        return;
    }

    // Quantidade de latas
    const quantidade = areaParede / rendimento;

    // Arredonda para cima
    const totalLatas = Math.ceil(quantidade);

    exibirResultado("resultado", "Quantidade de latas: " + totalLatas);

});

// Configura tecla Enter
configurarEnter(botao);