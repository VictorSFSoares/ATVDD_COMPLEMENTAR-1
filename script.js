function verificarSenha() {
    var senha_pessoa = document.getElementsById("senha").value;

    if (senha_pessoa === "123") {
        alert("Bem-vindo ao Anonymous!");
        return true;
    }

    else {
        alert("Senha incorreta, tente novamente.");
        return false;
    }
}