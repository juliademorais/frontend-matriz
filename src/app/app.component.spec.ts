// Importa utilitários do Angular para testar componentes
import { TestBed } from '@angular/core/testing';

// Importa o componente que será testado
import { AppComponent } from './app.component';

// Início do grupo de testes relacionados ao AppComponent
describe('AppComponent', () => {

  // Antes de cada teste, o Angular cria um "ambiente" de teste
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Como seu componente é standalone, ele deve ser listado em "imports"
      imports: [AppComponent],
    }).compileComponents(); // Compila o componente antes dos testes rodarem
  });

  // ------------------- TESTE 1 -------------------
  it('should create the app', () => {
    // Cria uma instância do componente em ambiente de teste
    const fixture = TestBed.createComponent(AppComponent);

    // Pega o objeto do componente para poder verificar coisas nele
    const app = fixture.componentInstance;

    // Verifica se o componente realmente foi criado
    expect(app).toBeTruthy();
  });

});
