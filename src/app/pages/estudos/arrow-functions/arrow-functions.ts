import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-arrow-functions',
  styleUrl: './arrow-functions.css',
  templateUrl: './arrow-functions.html',
})

export class ArrowFunctions {

  //Funcões tradicionais

  retornarDobro(a: number) {
    return a * 2;
  }

  retornarSaudacao(nome: string) {
    return "Olá, " + nome + "! Bem-vindo(a)";
  }

  retornarSoma(a: number, b: number) {
    return a + b;
  }

  verificarMaiorIdade(idade: number) {
    return idade >= 18 ? "Maior de idade" : "Menor de idade";
  }

  desconto10(preco: number) {
    return preco - (preco * 0.1);
  }

  //Funções Arrow

  retornarDobroArrow = (a: number) => a * 2;

  retornarSaudacaoArrow = (nome: string) => "Olá " + nome + " Bem-Vindo!";

  retornarSomaArrow = (a: number, b: number) => a + b;

  verificarMaiorIdadeArrow = (idade: number) => idade >= 18 ? "Maior de Idade" : "Menor de Idade";

  desconto10Arrow = (preco: number) => preco - (preco * 0.1);


  //Lambda e Callback

  //Tá certo porém não é a melhor forma de fazer, pois o ideal é criar uma função que possa ser reutilizada, e não criar uma função anônima dentro do map.
  //numeroArray = [2, 4, 6, 8];
  //dobrarNumero = this.numeroArray.map(numero => numero * 2);

  dobrarNumero(numeros: number[]): number[] {
    return numeros.map(numero => numero * 2);
  }

  // filtrarNumerosPares(numeros: number[]): number[] {
  //   var numerosPares = [];
  //   for (let i = 0; i < numeros.length; i++) {
  //     var numero = numeros[i];

  //     (numero % 2 === 0) ? numerosPares.push(numero) : '';

  //   }

  //   return numerosPares;

  // }

  filtrarNumerosPares(numeros: number[]): number[] {

    return numeros.filter(numero => numero % 2 === 0);

  }

  filtrarNumeroMaiorQueCinco(numeros: number[]): number | undefined {

    return numeros.find(numero => numero > 5);


  }

  somarNumeros(numeros: number[]): number | undefined {

    return numeros.reduce((acumulador, numerosAtual) => {

      return acumulador + numerosAtual;
    }, 0)

  }

  calcularTotalPedido(itens: Array<{ quantidade: number; preco: number }>): number {

    return itens.reduce((acumulador, item) => {

      return acumulador + (item.quantidade * item.preco);

    }, 0)

  }

  calcularTotalPedidoForEach(itens: Array<{ quantidade: number, preco: number }>): number {

    let total = 0;

    let precoPedido = 0;

    itens.forEach(item => {

      precoPedido = (item.quantidade * item.preco)

      total += precoPedido

    })


    return total;


  }

  contarProdutosAtivos(produtos: Array<{ ativo: boolean }>): number {

    let contador = 0;

    produtos.forEach(item => {

      if (item.ativo) {
        contador++
      }


    })

    return contador

  }

  listarNomesProdutos(produtos: Array<{ nome: string }>): string[] {

    return produtos.map(produtosName => produtosName.nome)

  }

  listarProdutosAtivos(produtos: Array<{ nome: string, ativo: boolean }>): Array<{ nome: string, ativo: boolean }> {
    return produtos.filter(produtosAtivos => produtosAtivos.ativo);
  }

  listarProdutoMaiorQueNove(produtos: Array<{ nome: string, preco: number }>): { nome: string, preco: number } | undefined {

    return produtos.find(produtoPrecoMaiorNove => produtoPrecoMaiorNove.preco > 9);

  }

  somarPrecosProdutos(produtos: Array<{ preco: number }>): number {

    return produtos.reduce((acumulado, item) => {

      return acumulado + item.preco
    }, 0)

  }


}
