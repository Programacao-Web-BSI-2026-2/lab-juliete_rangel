const botao = document.querySelector("#btn-confirmar");
const contador = document.querySelector("#contador");

let presencas = 0;

botao.addEventListener("click", () => {

    presencas++;

    contador.textContent = presencas;

});
