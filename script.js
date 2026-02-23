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

function createGlitch(container) {
  const block = document.createElement("div");

  block.style.position = "absolute";
  block.style.height = Math.random() * 12 + 2 + "px";
  block.style.width = Math.random() * 250 + 50 + "px";

  block.style.background =
    Math.random() > 0.5 ? "#000" : "#fff";

  block.style.top = Math.random() * 100 + "%";
  block.style.left = Math.random() * 100 + "%";

  block.style.transform =
    `rotate(${Math.random()*8 - 4}deg)
     translateX(${Math.random()*40 - 20}px)`;

  block.style.opacity = Math.random() * 0.9;

  container.appendChild(block);

  setTimeout(() => {
    block.remove();
  }, Math.random() * 200 + 80);
}

setInterval(() => {
  document.querySelectorAll(".glitch-corner")
    .forEach(container => {
      let intensity = Math.floor(Math.random() * 15);
      for (let i = 0; i < intensity; i++) {
        createGlitch(container);
      }
    });
}, 180);
