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

});
