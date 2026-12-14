
import { ItemCompra, ControleOrcamento } from "./models.js";
import { ComprasApi } from "./api.js";
import { carregarItens, salvarItens } from "./storage.js";

const api = new ComprasApi();
const orcamento = new ControleOrcamento();

let itens = [];

const inputNome = document.querySelector("#nome");
const inputPreco = document.querySelector("#preco");
const inputQuantidade = document.querySelector("#quantidade");
const inputCategoria = document.querySelector("#categoria");

const btnAdicionar = document.querySelector("#btn-adicionar");
const btnDesfazer = document.querySelector("#btn-desfazer");
const btnLimpar = document.querySelector("#btn-limpar");

const mensagemEl = document.querySelector("#mensagem");
const listaEl = document.querySelector("#lista");
const qtdItensEl = document.querySelector("#qtd-itens");
const totalEl = document.querySelector("#total");
const saldoEl = document.querySelector("#saldo");
const descontoEl = document.querySelector("#desconto");
const statusOrcamentoEl = document.querySelector("#status-orcamento");

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function bloquearBotoes(bloquear) {
    btnAdicionar.disabled = bloquear;
    btnDesfazer.disabled = bloquear;
    btnLimpar.disabled = bloquear;
}

function renderizar() {

    listaEl.textContent = "";

    itens.forEach(item => {

        const li = document.createElement("li");

        li.textContent = item.formatarTexto();

        listaEl.appendChild(li);
    });

    const resumo = orcamento.calcularResumo(itens);

    qtdItensEl.textContent = resumo.quantidadeItens;

    totalEl.textContent = formatarMoeda(resumo.total);

    saldoEl.textContent = formatarMoeda(resumo.saldo);

    descontoEl.textContent =
        resumo.valorComDesconto === null
            ? ""
            : formatarMoeda(resumo.valorComDesconto);

    statusOrcamentoEl.textContent = resumo.estourado
        ? "Orçamento estourado!"
        : "Dentro do orçamento";

    statusOrcamentoEl.classList.toggle(
        "alerta",
        resumo.estourado
    );
}

async function carregarLista() {

    mensagemEl.textContent = "Carregando lista...";

    bloquearBotoes(true);

    try {

        const dados = await api.listar();

        itens = dados.map(dado => new ItemCompra(dado));

        salvarItens(itens);

        mensagemEl.textContent = itens.length === 0
            ? "Nenhum item na lista."
            : "Lista carregada com sucesso!";

    } catch (erro) {

        itens = carregarItens().map(
            item => new ItemCompra(item)
        );

        mensagemEl.textContent =
            "Modo offline: exibindo dados salvos localmente.";

        mensagemEl.title = erro.message;

    } finally {

        renderizar();

        bloquearBotoes(false);
    }
}

btnAdicionar.addEventListener("click", async (evento) => {

    evento.preventDefault();

    const nome = inputNome.value.trim();
    const preco = Number(inputPreco.value);
    const quantidade = Number(inputQuantidade.value);

    const categoriaValor = inputCategoria.value.trim();

    if (!nome) {
        mensagemEl.textContent = "Informe o nome do item.";
        return;
    }

    if (!Number.isFinite(preco) || preco <= 0) {
        mensagemEl.textContent = "Informe um preço válido.";
        return;
    }

    if (!Number.isInteger(quantidade) || quantidade < 1) {
        mensagemEl.textContent = "Informe uma quantidade válida.";
        return;
    }

    const payload = {
        nome,
        preco,
        quantidade,
        detalhes: categoriaValor
            ? { categoria: categoriaValor }
            : null
    };

    mensagemEl.textContent = "Salvando item...";

    mensagemEl.removeAttribute("title");

    bloquearBotoes(true);

    try {

        const itemCriado = await api.criar(payload);

        itens = [...itens, new ItemCompra(itemCriado)];

        salvarItens(itens);

        renderizar();

        inputNome.value = "";
        inputPreco.value = "";
        inputQuantidade.value = "";
        inputCategoria.value = "";

        mensagemEl.textContent =
            "Item adicionado com sucesso!";

    } catch (erro) {

        mensagemEl.textContent = erro.message;

    } finally {

        bloquearBotoes(false);
    }
});

btnDesfazer.addEventListener("click", (evento) => {

    evento.preventDefault();

    if (itens.length === 0) {
        mensagemEl.textContent = "Nenhum item na lista.";
        return;
    }

    itens = itens.slice(0, -1);

    salvarItens(itens);

    renderizar();

    mensagemEl.textContent = itens.length === 0
        ? "Nenhum item na lista."
        : "Último item removido!";
});

btnLimpar.addEventListener("click", (evento) => {

    evento.preventDefault();

    itens = [];

    salvarItens(itens);

    renderizar();

    mensagemEl.textContent = "Nenhum item na lista.";
});

carregarLista();
