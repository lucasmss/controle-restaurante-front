import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdicionarProdutoComponent } from './adicionar-produto';
import { Produto } from '../../../models/produto.model';
import { ProdutoService } from '../../../services/produto';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';

describe('AdicionarProdutoComponent', () => {
  let component: AdicionarProdutoComponent;
  let fixture: ComponentFixture<AdicionarProdutoComponent>;

  const produtoServiceMock = {
    postProduto: vi.fn((produto: Produto) => of(produto))
  };

  beforeEach(async () => {

    vi.clearAllMocks();

    await TestBed.configureTestingModule({
      imports: [AdicionarProdutoComponent],
      providers: [
        { provide: ProdutoService, useValue: produtoServiceMock }
      ]

    }).compileComponents();

    fixture = TestBed.createComponent(AdicionarProdutoComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('deve cadastrar um produto com sucesso', () => {

    const produtoMock: Produto = {
      codigo: 100,
      name: 'Café Expresso',
      preco: 8.50,
      ativo: true
    };

    component.inserirProduto = [
      {
        codigo: 100,
        name: 'Café Expresso',
        preco: 8.50
      }
    ];

    const emitSpy = vi.spyOn(component.produtoAdicionado, 'emit');

    component.adicionarProduto();

    expect(produtoServiceMock.postProduto).toHaveBeenCalledWith(produtoMock);
    expect(emitSpy).toHaveBeenCalled();

  });

  it('naoDeveCadastrarProdutoComCamposVazios', () => {

    const produtoMock: Produto = {
      codigo: 0,
      name: '',
      preco: 0,
      ativo: true
    };


    const emitSpy = vi.spyOn(component.produtoAdicionado, 'emit');

    component.adicionarProduto();

    expect(produtoServiceMock.postProduto).not.toHaveBeenCalled();

    expect(emitSpy).not.toHaveBeenCalled();


  });

  it('deve cadastraar apenas produtos validos', () => {

    component.inserirProduto = [
      { codigo: 100, name: 'Café', preco: 8.50 },
      { codigo: null, name: '', preco: null },
      { codigo: 200, name: 'Bolo', preco: 12 }
    ];

    const emitSpy = vi.spyOn(component.produtoAdicionado, 'emit');

    component.adicionarProduto();

    expect(produtoServiceMock.postProduto).toHaveBeenCalledTimes(2);
    expect(produtoServiceMock.postProduto).toHaveBeenNthCalledWith(1, { codigo: 100, name: 'Café', preco: 8.50, ativo: true });
    expect(produtoServiceMock.postProduto).toHaveBeenNthCalledWith(2, { codigo: 200, name: 'Bolo', preco: 12, ativo: true });
    expect(emitSpy).toHaveBeenCalledTimes(2);

  });

  it('nao deve emitir evento quando cadastrar falhar', () => {

    component.inserirProduto = [
      {
        codigo: 100,
        name: 'Café Expresso',
        preco: 8.50
      }
    ];

    vi.spyOn(produtoServiceMock, 'postProduto').mockReturnValueOnce(throwError(() => new Error('Erro ao cadastrar produto')));

    const emitSpy = vi.spyOn(component.produtoAdicionado, 'emit');

    component.adicionarProduto();

    expect(produtoServiceMock.postProduto).toHaveBeenCalled();

    expect(emitSpy).not.toHaveBeenCalled();

  });

});
