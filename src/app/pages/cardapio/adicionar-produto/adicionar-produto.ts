import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Produto } from '../../../models/produto.model';
import { ProdutoService } from '../../../services/produto';
import { of } from 'rxjs';
import { vi } from 'vitest';

@Component({
  imports: [FormsModule],
  selector: 'app-adicionar-produto',
  styleUrl: './adicionar-produto.css',
  templateUrl: './adicionar-produto.html',
})
export class AdicionarProdutoComponent implements OnInit {

  constructor(private produtoService: ProdutoService) { }

  @Output() produtoAdicionado = new EventEmitter<void>();

  inserirProduto: {
    codigo: number | null;
    name: string;
    preco: number | null;
  }[] = [
      {
        codigo: null,
        name: '',
        preco: null
      }
    ];

  ngOnInit() {
  }

  adicionarItem() {
    this.inserirProduto.push({
      codigo: null,
      name: '',
      preco: null
    });
  }

  removerItem(index: number) {
    this.inserirProduto.splice(index, 1);
  }

  adicionarProduto() {
    const produtosValidos = this.inserirProduto.filter(produto =>
      produto.codigo !== null &&
      produto.name.trim() !== '' &&
      produto.preco !== null
    );

    produtosValidos.forEach(produto => {

      const novoProduto: Produto = {
        codigo: produto.codigo!,
        name: produto.name,
        preco: produto.preco!,
        ativo: true
      };

      this.produtoService.postProduto(novoProduto).subscribe({
        next: () => {
          console.log('Produto cadastrado:', novoProduto);
          this.fecharModal();
          this.produtoAdicionado.emit();
        },
        error: (erro) => {
          console.error('Erro ao cadastrar produto:', erro);
        }
      });

    });
  }

  fecharModal() {
    const botaoFechar = document.getElementById('btnFecharModalAdicionarProduto');
    botaoFechar?.click();
  }
}