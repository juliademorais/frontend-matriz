// Importa funcionalidades essenciais do Angular
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// Declaração do componente principal da aplicação
@Component({
  selector: 'app-root', // nome da tag HTML que representa o componente
  standalone: true, // permite que o componente funcione sem precisar de módulo
  imports: [FormsModule, CommonModule], // módulos usados no template
  templateUrl: './app.component.html', // caminho do HTML deste componente
  styleUrls: ['./app.component.css'], // caminho do CSS
})

// Exporta a classe que contém toda a lógica do componente
export class AppComponent {

  // Cria uma matriz 3×3 com valores iniciais null.
  // (number | null)[][] = matriz de números OU valores null.
  matrix: (number | null)[][] = [
    [null, null, null],
    [null, null, null],
    [null, null, null]
  ];

  // Armazena o valor final do determinante
  determinant: number | null = null;

  // ------------------ FUNÇÃO DE SANITIZAÇÃO ------------------

  // Recebe o evento do input e as coordenadas da célula
  sanitize(event: any, i: number, j: number) {
    let value = event.target.value; // pega o valor digitado pelo usuário

    // Remove tudo que NÃO for número, ponto ou sinal '-'
    value = value.replace(/[^0-9.\-]/g, '');

    // Se o usuário colocou mais de um ponto decimal, mantém só o primeiro
    const parts = value.split('.');
    if (parts.length > 2) {
      value = parts[0] + '.' + parts[1];
    }

    // Controle do sinal negativo:
    // remove todos os '-' e recoloca apenas 1 no começo
    if (value.includes('-')) {
      value = value.replace(/-/g, ''); // remove todos os hífens
      value = '-' + value; // recoloca um - no início
    }

    // Atualiza o valor exibido no input para o usuário
    event.target.value = value;

    // Se estiver vazio, salva null na matriz
    if (value.trim() === '') {
      this.matrix[i][j] = null;
      return;
    }

    // Converte para número
    const parsed = Number(value);

    // Se não for um número válido → vira null
    this.matrix[i][j] = isNaN(parsed) ? null : parsed;
  }

  // ------------------ VALIDAÇÃO DA MATRIZ ------------------

  // Verifica se TODAS as células têm números válidos (não null)
  isMatrixValid(): boolean {
    return this.matrix.every(row =>
      row.every(cell => cell !== null && !isNaN(Number(cell)))
    );
  }

  // ------------------ CÁLCULO DO DETERMINANTE 3×3 ------------------

  calculateDeterminant() {
    // Impede cálculo se houver algum campo inválido
    if (!this.isMatrixValid()) {
      alert("Preencha todos os campos com números válidos.");
      return;
    }

    // Converte a matriz para number[][] (garantia de tipo)
    const m = this.matrix as number[][];

    // Fórmula clássica do determinante 3×3 usando cofactores:
    //
    // det = 
    //   a*(ei − fh)
    // − b*(di − fg)
    // + c*(dh − eg)
    //
    // Correspondendo:
    // m[0][0] = a, m[0][1] = b, m[0][2] = c...

    this.determinant =
      m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -   // Cofator de m00
      m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +   // Cofator de m01
      m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);    // Cofator de m02
  }
}
