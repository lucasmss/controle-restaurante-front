import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ArrowFunctions } from './arrow-functions';

describe('ArrowFunctions', () => {
  let component: ArrowFunctions;
  let fixture: ComponentFixture<ArrowFunctions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArrowFunctions],
    }).compileComponents();

    fixture = TestBed.createComponent(ArrowFunctions);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it("deve retornar o dobro de um numero", () => {

    expect(component.retornarDobro(3)).toBe(6);

  });

  it("deve retornar a saudação com o nome informado", () => {
    expect(component.retornarSaudacao("Lucas")).toBe("Olá, Lucas! Bem-vindo(a)");
  });

  it("deve retornar a soma de dois numeros", () => {
    expect(component.retornarSoma(3, 5)).toBe(8);
  });

  it("deve verificar se a idade é maior ou menor de idade", () => {
    expect(component.verificarMaiorIdade(20)).toBe("Maior de idade");
  });

  it("deve aplicar desconto de 10% no preço informado", () => {
    expect(component.desconto10(100)).toBe(90);
  });

  it('deve retornar o dobro do array de numeros', () => {

    const numeroArray = [2, 4, 6, 8];

    expect(component.dobrarNumero(numeroArray)).toEqual([4, 8, 12, 16]);

  });

  it('deve retornar somente os numero pares', () => {

    const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    expect(component.filtrarNumerosPares(numeros)).toEqual([2, 4, 6, 8, 10]);

  });

  it('deve retornar numero maior que cinco', () => {

    const numerosParaFiltrar = [1, 2, 4, 3, 6, 3, 7, 8, 9, 10];

    expect(component.filtrarNumeroMaiorQueCinco(numerosParaFiltrar)).toBe(6);

  });

  it('deve retornar numero maior que cinco', () => {

    const numerosParaFiltrar = [1, 2, 4, 3, 3];

    expect(component.filtrarNumeroMaiorQueCinco(numerosParaFiltrar)).toBeUndefined();

  });

  it('deve retornar a soma de todos os numeros do array', () => {
    const numerosList = [2, 4, 6, 8];

    expect(component.somarNumeros(numerosList)).toBe(20);
  });

  it('deve retornar a soma de todos os pedidos', () => {

    const itens = [
      { produto: 'Café', preco: 8, quantidade: 2 },
      { produto: 'Bolo', preco: 12, quantidade: 1 },
      { produto: 'Suco', preco: 10, quantidade: 2 }
    ];

    expect(component.calcularTotalPedido(itens)).toBe(48);
  });

  it('deve retornar a soma de todos os pedidos usando forEach', () => {
    const itens = [
      { produto: 'Café', preco: 8, quantidade: 2 },
      { produto: 'Bolo', preco: 12, quantidade: 1 },
      { produto: 'Suco', preco: 10, quantidade: 2 }
    ];

    expect(component.calcularTotalPedidoForEach(itens)).toBe(48);
  });

  it('deve retornar a quantidade de produtos ativos', () => {

    const produtos = [
      { nome: 'Café', ativo: true },
      { nome: 'Bolo', ativo: false },
      { nome: 'Suco', ativo: true },
      { nome: 'Pão', ativo: true }
    ];

    expect(component.contarProdutosAtivos(produtos)).toBe(3);

  });

  it('deve retornar a lista de nomes dos produtos', () => {
    const produtos = [
      { nome: 'Café', preco: 8, ativo: true },
      { nome: 'Bolo', preco: 12, ativo: false },
      { nome: 'Suco', preco: 10, ativo: true },
      { nome: 'Pão', preco: 5, ativo: true }
    ];

    expect(component.listarNomesProdutos(produtos)).toEqual(['Café', 'Bolo', 'Suco', 'Pão']);
  });

  it('deve retornar a lista de produtos ativos', () => {
    const produtos = [
      { nome: 'Café', preco: 8, ativo: true },
      { nome: 'Bolo', preco: 12, ativo: false },
      { nome: 'Suco', preco: 10, ativo: true },
      { nome: 'Pão', preco: 5, ativo: true }
    ];

    expect(component.listarProdutosAtivos(produtos)).toEqual([
      { nome: 'Café', preco: 8, ativo: true },
      { nome: 'Suco', preco: 10, ativo: true },
      { nome: 'Pão', preco: 5, ativo: true }
    ]);
  });

  it('deve retornar o produto com preço maior que nove', () => {
    const produtos = [
      { nome: 'Café', preco: 8, ativo: true },
      { nome: 'Bolo', preco: 12, ativo: false },
      { nome: 'Suco', preco: 10, ativo: true },
      { nome: 'Pão', preco: 5, ativo: true }
    ];

    expect(component.listarProdutoMaiorQueNove(produtos)).toEqual({ nome: 'Bolo', preco: 12, ativo: false });

  });

  it('deve retornar a soma dos preços dos produtos', () => {
    const produtos = [
      { nome: 'Café', preco: 8, ativo: true },
      { nome: 'Bolo', preco: 12, ativo: false },
      { nome: 'Suco', preco: 10, ativo: true },
      { nome: 'Pão', preco: 5, ativo: true }
    ];

    expect(component.somarPrecosProdutos(produtos)).toBe(35);
  });


});
