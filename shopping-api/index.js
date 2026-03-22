const Produto = require('./models/Produto');
const Carrinho = require('./models/Carrinho');

// Criando alguns produtos
const p1 = new Produto(1, "Camiseta", 50, 10);
const p2 = new Produto(2, "Calça", 120, 5);

// Criando o carrinho
const carrinho = new Carrinho();

// Mostrar detalhes dos produtos
p1.mostrarDetalhes();
p2.mostrarDetalhes();

// Adicionar produtos ao carrinho
carrinho.adicionarProduto(p1, 2);
carrinho.adicionarProduto(p2, 1);

// Calcular total do carrinho
carrinho.calcularTotal();

// Remover um produto do carrinho
carrinho.removerProduto(1);

// Calcular total novamente
carrinho.calcularTotal();