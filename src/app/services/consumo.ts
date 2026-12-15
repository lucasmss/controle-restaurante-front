import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Mesa } from '../models/mesa.model';
import { Consumo } from '../models/consumo.model';
import { Pedido } from '../models/pedido.model';
import { API_URL } from '../core/api-url';

@Injectable({
    providedIn: 'root'
})
export class ConsumoService {

    constructor(private http: HttpClient) { }

    getMesas() {
        return this.http.get<Mesa[]>(`${API_URL}/mesas`);
    }

    getConsumoByMesaId(mesaId: number) {
        return this.http.get<Consumo>(`${API_URL}/mesas/${mesaId}/consumo`);
    }
    getConsumosAbertos() {
        return this.http.get<Consumo[]>(`${API_URL}/mesas/consumos`);
    }

    getConsumoById(consumoId: number) {
        return this.http.get<Consumo>(`${API_URL}/mesas/${consumoId}/consumos`);
    }

    getMesasDisponiveis() {
        return this.http.get<Mesa[]>(`${API_URL}/mesas/disponiveis`);
    }

    getMesaByNumero(mesaNumero: number) {
        return this.http.get<Mesa>(`${API_URL}/mesa/${mesaNumero}`);
    }

    getItensPedidos(consumoId: number) {
        return this.http.get<Pedido[]>(`${API_URL}/mesas/${consumoId}/pedidos`);
    }

    putAtualizarValorConsumo(mesaId: number) {
        return this.http.put<Consumo>(`${API_URL}/mesas/${mesaId}/consumo`, {});
    }

    putItemPedido(itemPedidoId: number, item: any) {
        return this.http.put(
            `${API_URL}/itemPedido/${itemPedidoId}/atualizarItemPedido`, item);
    }

    postConsumo(mesaId: number) {
        return this.http.post(`${API_URL}/mesas/${mesaId}/consumos`, {});
    }

    postPedido(consumoId: number, pedido: any) {
        return this.http.post(`${API_URL}/consumos/${consumoId}/pedidos`, pedido);
    }

    deletePedido(pedidoId: number) {
        return this.http.delete(`${API_URL}/pedidos/${pedidoId}`);
    }

    deleteMesa(mesaNumero: number) {
        return this.http.delete(`${API_URL}/mesas/${mesaNumero}`);
    }

    postMesa(mesaNumero: number) {
        return this.http.post<Mesa>(`${API_URL}/mesas`, { numero: mesaNumero });
    }

}
