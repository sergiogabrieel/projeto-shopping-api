import Produto from '../models/produto';
import Carrinho from '../models/Carrinho';
class ShoppingService {
    private produtos: Produto[] = [];
    private carrinho: Carrinho = new Carrinho();

    constructor() {
        // Inicializa alguns produtos
        this.produtos.push(new Produto(1, "Camiseta", 50, 10));
        this.produtos.push(new Produto(2, "Calça", 120, 5));
    }

    listarProdutos(): Produto[] {
        return this.produtos;
    }

    adicionarAoCarrinho(produtoId: number, quantidade: number): string {
        const produto = this.produtos.find(p => p.id === produtoId);
        if (!produto) {
            return "Produto não encontrado";
        }
        if (produto.estoque < quantidade) {
            return "Estoque insuficiente";
        }
        this.carrinho.adicionarProduto(produto, quantidade);
        produto.atualizarEstoque(-quantidade);
        return "Produto adicionado ao carrinho com sucesso";
    }

    removerDoCarrinho(produtoId: number): string {
        this.carrinho.removerProduto(produtoId);
        return "Produto removido do carrinho.";
    }

    totalCarrinho(): number {
        return this.carrinho.calcularTotal();
    }
}

export default ShoppingService;