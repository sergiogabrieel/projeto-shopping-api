class Produto {
constructor(id, nome, preco, estoque) {
    this.id = id;
    this.nome = nome;
    this.preco = preco;
    this.estoque = estoque;
}

mostrarDetalhes() {
    console.log(`ID: ${this.id}`);
    console.log(`Nome: ${this.nome}`);
    console.log(`Preço: ${this.preco}`);
    console.log(`Estoque: ${this.estoque}`);
}

atualizarEstoque(quantidade) {
    this.estoque += quantidade;
    console.log(`Estoque atualizado! Novo estoque: ${this.nome}: ${this.estoque}`);
}
}
module.exports = Produto;