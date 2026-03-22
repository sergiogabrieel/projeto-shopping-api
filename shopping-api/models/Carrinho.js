const Produto = require ('./Produto');
    
    class Carrinho {
    constructor() {
        this.produtos = [];
    }

    adicionarProduto(produto, quantidade) {
        if (produto.estoque >= quantidade) {
            this.produtos.push({ produto, quantidade });
            produto.atualizarEstoque(quantidade);
            console.log(`{quantidade} ${produto.nome} adicionados ao carrinho.`);
        } else {
            console.log(`Não há estoque suficiente de ${produto.nome}.`);
        }
        }

        removerProduto(produtoId) {
            const index = this.produtos.findIndex(iten => iten.produto.id === produtoId);
            if (index !== -1) {
                const iten = this.produtos[index];
                iten.produto.atualizarEstoque(-iten.quantidade);
                this.produtos.splice(index,1);
                console.log(`${iten.quantidade} ${iten.produto.nome} removidos do carrinho.`);
            } else {
                console.log(`Produto com ID ${produtoId} não encontrado no carrinho.`);
            }
        }

        calcularTotal() {
            let total  = 0;
            this.produtos.forEach(iten => {
                total += iten.produto.preco * iten.quantidade;
            });
            console.log(`total do carrinho: R$ ${total}`);
            return total;
        }
    }

module.exports = Carrinho;
    
    
    
    
    