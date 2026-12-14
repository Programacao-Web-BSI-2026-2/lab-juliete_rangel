
const CHAVE = "lista-compras-lab07";

export function carregarItens() {

    try {
        const dados = localStorage.getItem(CHAVE);

        return dados ? JSON.parse(dados) : [];

    } catch {
        return [];
    }
}

export function salvarItens(itens) {

    const dados = itens.map(item => ({
        id: item.id,
        nome: item.nome,
        preco: item.preco,
        quantidade: item.quantidade,
        detalhes: {
            categoria: item.categoria
        }
    }));

    try {
        localStorage.setItem(
            CHAVE,
            JSON.stringify(dados)
        );
    } catch {
        // A aplicação continua mesmo sem cache.
    }
}
