import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Produto } from '../models/produto.model';
import { API_URL } from '../core/api-url';

@Injectable({
    providedIn: 'root'
})
export class ProdutoService {
    constructor(private http: HttpClient) { }

    getProdutos() {
        return this.http.get<Produto[]>(`${API_URL}/produtos`);
    }

    putProduto(produtoId: number, produto: Produto) {
        return this.http.put<Produto>(`${API_URL}/produtos/${produtoId}`, produto);
    }

    postProduto(produto: Produto) {
        return this.http.post<Produto>(`${API_URL}/produtos`, produto);
    }

    deleteProduto(produtoId: number) {
        return this.http.delete(`${API_URL}/produtos/${produtoId}`);
    }


}
