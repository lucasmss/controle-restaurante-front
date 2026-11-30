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

}
