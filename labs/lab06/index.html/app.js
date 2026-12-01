<script defer src="app.js"></script>

const LIMITE = 100;

let itens = [];

// Captura dos elementos do HTML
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

// Adicionar item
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

    // Limpa a mensagem de erro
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

    // Retorna o foco para o nome
    inputNome.focus();

    // Atualiza a interface
    atualizarTela();
});

// Atualiza a lista e os indicadores
function atualizarTela() {
    listaEl.innerHTML = "";

    let total = 0;

    // Percorre todos os itens
    for (const item of itens) {
        const subtotal = item.preco * item.quantidade;

        total = total + subtotal;

        // Cria o elemento da lista
        const li = document.createElement("li");

        li.textContent =
            item.nome +
            " - Quantidade: " +
            item.quantidade +
            " - Subtotal: R$ " +
            subtotal.toFixed(2);

        listaEl.appendChild(li);
    }

    // Atualiza a quantidade de itens cadastrados
    qtdItensEl.textContent = itens.length;

    // Atualiza o total
    totalEl.textContent = "R$ " + total.toFixed(2);

    // Atualiza o saldo
    saldoEl.textContent = "R$ " + (LIMITE - total).toFixed(2);

    // Verifica o orçamento
    if (total > LIMITE) {
        statusEl.textContent = "Orçamento estourado!";
        statusEl.classList.add("alerta");
    } else {
        statusEl.textContent = "Dentro do orçamento";
        statusEl.classList.remove("alerta");
    }

    // Aplica desconto de 10% quando o total ultrapassa R$ 150
    if (total > 150) {
        const valorComDesconto = total * 0.9;

        descontoEl.textContent =
            "Total com 10% de desconto: R$ " +
            valorComDesconto.toFixed(2);
    } else {
        descontoEl.textContent = "";
    }
}

// Desfazer o último item
btnDesfazer.addEventListener("click", function () {
    itens.pop();

    atualizarTela();
});

// Limpar todos os itens
btnLimpar.addEventListener("click", function () {
    itens = [];

    mensagemEl.textContent = "";

    atualizarTela();
});

// Inicializa a tela
atualizarTela();
