let produtos = [];
let nextId = 1;
function listar(req, res) {
    res.status(200).json(produtos);
}

function buscarPorId(req, res) {
    const id = parseInt(req.params.id);

    const produto = produtos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({ erro: "Produto não encontrado" });
    }

    res.status(200).json(produto);
}

function criar(req, res) {
        const { nome, preco } = req.body;

    if (!nome || preco === undefined) {
        return res.status(400).json({ erro: "Campos obrigatórios: nome e preco" });
    }

    const novoProduto = {
        id: nextId++,
        nome,
        preco,
        criado_em: new Date(),
        atualizado_em: new Date(),
        ativo: true
    };

    produtos.push(novoProduto);

    res.status(201).json(novoProduto);

}

function atualizar(req, res) {
    // TODO
}

function remover(req, res) {
    // TODO
}

module.exports = {
    listar,
    buscarPorId,
    criar,
    atualizar,
    remover
};

