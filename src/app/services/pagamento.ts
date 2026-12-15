import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_URL } from '../core/api-url';

@Injectable({
    providedIn: 'root'
})
export class PagamentoService {
    constructor(private http: HttpClient) { }

    postPagamento(consumoId: number, taxaServicoAceita: boolean) {
        return this.http.post(`${API_URL}/consumos/${consumoId}/pagamento`, taxaServicoAceita);
    }
}