const form = document.querySelector("#formulario");
const campos = document.querySelectorAll("input, textarea");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // impede envio automático
  let valido = true;

  campos.forEach((campo) => {
    const mensagemErro = campo.parentElement.querySelector("small");

    if (campo.value.trim() === "") {
      campo.classList.remove("ok");
      campo.classList.add("erro");

      mensagemErro.textContent = "campo obrigatório";
      mensagemErro.style.display = "block";

      valido = false;
    } else {
      campo.classList.remove("erro");
      campo.classList.add("ok");

      mensagemErro.textContent = "";
      mensagemErro.style.display = "none";
    }
  });

  // Se estiver tudo preenchido, envia e reseta
  if (valido) {
    campos.forEach(campo => campo.classList.add("ok"));
    alert("Formulário enviado com sucesso!");
    form.reset();
  }
});




















































































//botao massa
/*
botao.disabled = true;  
botao.style.opacity = '0.5';

function validarCampos() {
  // transforma NodeList em array e verifica se todos estão preenchidos
  const todosPreenchidos = Array.from(campos).every(campo => campo.value.trim() !== "");

  if (todosPreenchidos) {
    botao.disabled = false;
    botao.style.opacity = '1';
    botao.style.cursor = 'pointer';
  } else {
    botao.disabled = true;
    botao.style.opacity = '0.5';
    botao.style.cursor = 'not-allowed';
  }
}
*/