function verificarSenha(event) {
    event.preventDefault(); // impede o envio imediato do form

    var senha_pessoa = document.getElementById("senha").value;
    var msg = document.getElementById("mensagem");

    msg.classList.remove("sucesso", "erro"); // remove as classes antigas, tipo um reset

    if (senha_pessoa === "123") {
        msg.classList.add("sucesso");
        msg.textContent = "Seja bem vindo ao Anonymous!";

        // espera 5 segundos antes de ir para a página
        setTimeout(function () {
            window.location.href = "Anonymous.html";
        }, 5000);

    }

    else {
        msg.classList.add("erro");
        msg.textContent = "Senha incorreta, tente novamente.";
    }
}

// NÃO usei return aqui, senão o setTimeout não roda antes do redirecionamento