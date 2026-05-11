function exibirResultado(id, mensagem, tipo = "sucesso") {

  const elemento = document.getElementById(id);

  // Define o texto
  elemento.textContent = mensagem;

  // Remove classes antigas
  elemento.classList.remove("erro");

  // Se for erro, adiciona classe de erro
  if (tipo === "erro") {
    elemento.classList.add("erro");
  }

}

// Função para validar se valores são válidos
function validarCampos(...valores) {
  for (let valor of valores) {
    if (!valor) {
      return false;
    }
  }
  return true;
}

function validarInputVisual(input) {

  const valor = Number(input.value);

  input.classList.remove("erro", "sucesso");

  // Campo vazio
  if (input.value.trim() === "") {
    input.classList.add("erro");
    return false;
  }

  // Zero ou negativo
  if (valor <= 0) {
    input.classList.add("erro");
    return false;
  }

  // Valor válido
  input.classList.add("sucesso");
  return true;

}

// Função para validar visualmente todos os inputs da página
function validarTodosInputsVisual() {
  const inputs = document.querySelectorAll("input");
  let todosValidos = true;

  inputs.forEach(input => {
    const valido = validarInputVisual(input);

    if (!valido) {
      todosValidos = false;
    }
  });

  return todosValidos;
}

// Configura os eventos padrão dos inputs da calculadora
function configurarInputs() {
  const inputs = document.querySelectorAll("input");

  inputs.forEach(input => {

    input.addEventListener("input", function () {
      const resultado = document.getElementById("resultado");

      resultado.textContent = "";
      resultado.classList.remove("erro");

      validarInputVisual(input);
    });

    input.addEventListener("focus", function () {
      const resultado = document.getElementById("resultado");

      resultado.textContent = "";
      resultado.classList.remove("erro");
    });

  });
}

// Permite calcular usando a tecla Enter
function configurarEnter(botao) {

  document.addEventListener("keydown", function (evento) {

    if (evento.key === "Enter") {
      botao.click();
    }

  });

}