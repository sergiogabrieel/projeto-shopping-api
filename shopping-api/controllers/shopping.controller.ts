import { Request, Response } from 'express';
import ShoppingService from '../services/shopping.service';

const shoppingService = new ShoppingService();

class ShoppingController {

    listarProdutos(req: Request, res: Response) {
        console.log("rota /produto chamada");
    const produtos = shoppingService.listarProdutos();
    res.json(produtos);
}

    adicionarAoCarrinho(req: Request, res: Response) {
        console.log("REQ.BODY:", req.body); // <--- aqui
        const { produtoId, quantidade } = req.body;
        const mensagem = shoppingService.adicionarAoCarrinho(produtoId, quantidade);
        res.json({ mensagem });
    }

    removerDoCarrinho(req: Request, res: Response) {
        const { produtoId } = req.body;
        const mensagem = shoppingService.removerDoCarrinho(produtoId);
        res.json({ mensagem });
    }

    totalCarrinho(req: Request, res: Response) {
        const total = shoppingService.totalCarrinho();
        res.json({ total });
    }
}

export default new ShoppingController();