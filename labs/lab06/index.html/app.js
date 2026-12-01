<script defer src="app.js"></script>


const LIMITE = 100;

let itens = [];

// Captura dos elementos HTML
const inputNome = document.querySelector("#nome");
const inputPreco = document.querySelector("#preco");
const inputQuantidade = document.querySelector("#quantidade");

const btnAdicionar = document.querySelector("#btn-adicionar");
const btnLimpar = document.querySelector("#btn-limpar");
const btnDesfazer = document.querySelector("#btn-desfazer");

const mensagemEl = document.querySelector("#mensagem");
const qtdItensEl = document.querySelector("#qtd-itens");
const totalEl = document.querySelector("#total");
const saldoEl = document.querySelector("#saldo");
const statusEl = document.querySelector("#status-orcamento");
const listaEl = document.querySelector("#lista");
const descontoEl = document.querySelector("#desconto");

// Evento para adicionar item
btnAdicionar.addEventListener("click", function () {

    const nome = inputNome.value.trim();
    const preco = Number(inputPreco.value);
    const quantidade = Number(inputQuantidade.value);

    // Validação dos dados
    if (
        nome === "" ||
        preco <= 0 ||
        Number.isNaN(preco) ||
        quantidade <= 0 ||
        Number.isNaN(quantidade)
    ) {
        mensagemEl.textContent =
            "Informe nome válido, preço e quantidade maiores que zero.";
        return;
    }

    mensagemEl.textContent = "";

    // Adiciona o item ao array
    itens.push({
        nome: nome,
        preco: preco,
        quantidade: quantidade
    });

    // Limpa os campos
    inputNome.value = "";
    inputPreco.value = "";
    inputQuantidade.value = "1";

    inputNome.focus();

    atualizarTela();
});

// Função para atualizar a tela
function atualizarTela() {

    listaEl.innerHTML = "";

    let total = 0;

    // Percorre os itens
    for (const item of itens) {

        const subtotal = item.preco * item.quantidade;

        total = total + subtotal;

        const li = document.createElement("li");

        li.textContent =
            item.nome +
            " - Quantidade: " +
            item.quantidade +
            " - Subtotal: R$ " +
            subtotal.toFixed(2);

        listaEl.appendChild(li);
    }

    // Atualiza os indicadores
    qtdItensEl.textContent = itens.length;

    totalEl.textContent = "R$ " + total.toFixed(2);

    saldoEl.textContent =
        "R$ " + (LIMITE - total).toFixed(2);

    // Verifica o orçamento
    if (total > LIMITE) {

        statusEl.textContent = "Orçamento estourado!";
        statusEl.classList.add("alerta");

    } else {

        statusEl.textContent = "Dentro do orçamento";
        statusEl.classList.remove("alerta");
    }

    // Desconto de 10%
    if (total > 150) {

        const valorComDesconto = total * 0.9;

        descontoEl.textContent =
            "Total com 10% de desconto: R$ " +
            valorComDesconto.toFixed(2);

    } else {

        descontoEl.textContent = "";
    }
}

// Evento para desfazer o último item
btnDesfazer.addEventListener("click", function () {

    itens.pop();

    atualizarTela();
});

// Evento para limpar tudo
btnLimpar.addEventListener("click", function () {

    itens = [];

    mensagemEl.textContent = "";

    atualizarTela();
});

// Estado inicial
atualizarTela();
