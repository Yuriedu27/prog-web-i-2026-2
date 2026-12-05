const formulario = document.querySelector("#formulario");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = document.querySelector("#nome");
    const email = document.querySelector("#email");
    const idade = document.querySelector("#idade");
    const erroNome = document.querySelector("#erroNome");
    const erroEmail = document.querySelector("#erroEmail");
    const erroIdade = document.querySelector("#erroIdade");
    const resultado = document.querySelector("#resultado");

    let valido = true;

    if (nome.value.trim().length < 3) {
        nome.classList.add("erro");
        erroNome.textContent = "Nome deve ter pelo menos 3 caracteres.";
        valido = false;
    } else {
        nome.classList.remove("erro");
        erroNome.textContent = "";
    }

    if (!email.value.includes("@")) {
        email.classList.add("erro");
        erroEmail.textContent = "E-mail inválido.";
        valido = false;
    } else {
        email.classList.remove("erro");
        erroEmail.textContent = "";
    }

    const valorIdade = Number(idade.value);
    if (idade.value === "" || valorIdade < 18 || valorIdade > 120) {
        idade.classList.add("erro");
        erroIdade.textContent = "Idade deve estar entre 18 e 120.";
        valido = false;
    } else {
        idade.classList.remove("erro");
        erroIdade.textContent = "";
    }

    if (valido) {
        resultado.textContent = "Formulário enviado com sucesso!";
        formulario.reset();
    } else {
        resultado.textContent = "";
    }
});