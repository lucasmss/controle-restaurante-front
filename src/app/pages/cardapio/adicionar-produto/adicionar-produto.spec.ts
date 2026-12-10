import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdicionarProdutoComponent } from './adicionar-produto';
import { Produto } from '../../../models/produto.model';
import { ProdutoService } from '../../../services/produto';
import { of } from 'rxjs';
import { vi } from 'vitest';

describe('AdicionarProdutoComponent', () => {
  let component: AdicionarProdutoComponent;
  let fixture: ComponentFixture<AdicionarProdutoComponent>;

  const produtoServiceMock = {
    postProduto: vi.fn((produto: Produto) => of(produto))
  };

  beforeEach(async () => {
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
    }

    component.inserirProduto = [
      {
        codigo: 100,
        name: 'Café Expresso',
        preco: 8.50
      }
    ];

    const emitSpy = vi.spyOn(component.produtoAdicionado, 'emit');

    component.adicionarProduto();

    expect(produtoServiceMock.postProduto).not.toHaveBeenCalledWith(produtoMock);
    expect(emitSpy).toHaveBeenCalled();


  });






});
