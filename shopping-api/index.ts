import express, { Request, Response } from 'express';
import shoppingController from './controllers/shopping.controller';

const app = express();
const port = 3000;

// Permite receber JSON no corpo das requisições
app.use(express.json());

// Rotas da API
app.get('/produtos', (req: Request, res: Response) => shoppingController.listarProdutos(req, res));
app.post('/carrinho/adicionar', (req: Request, res: Response) => shoppingController.adicionarAoCarrinho(req, res));
app.post('/carrinho/remover', (req: Request, res: Response) => shoppingController.removerDoCarrinho(req, res));
app.get('/carrinho/total', (req: Request, res: Response) => shoppingController.totalCarrinho(req, res));

// Iniciar servidor
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});