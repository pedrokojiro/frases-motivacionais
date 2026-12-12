(function () {
  var elementoFrase = document.getElementById("frase");
  var botao = document.getElementById("nova-frase");

  async function novaFrase() {
    botao.disabled = true;
    try {
      var resposta = await fetch("/api/frase");
      if (!resposta.ok) {
        throw new Error("Resposta inválida do servidor: " + resposta.status);
      }
      var dados = await resposta.json();
      elementoFrase.textContent = '"' + dados.frase + '"';
    } catch (erro) {
      elementoFrase.textContent = "Não foi possível carregar uma frase agora. Tente novamente.";
      console.error(erro);
    } finally {
      botao.disabled = false;
    }
  }

  botao.addEventListener("click", novaFrase);
  novaFrase();
})();
