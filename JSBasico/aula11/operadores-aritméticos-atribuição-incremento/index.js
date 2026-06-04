/* ARITMÉTICOS  
   + Adição e concatenação
   - Subtração
   * Multiplicação
   / Divisão
   ** Potenciação (um número elevado a outro)
   % Resto da divisão
*/

// INCREMENTO ++
let contadorInc = 1;
contadorInc++; // 2
contadorInc++; // 3
contadorInc++; // 4
contadorInc++; // 5
console.log(contadorInc);

// Pós-incremento usa o valor original da variável na expressão e depois incrementa.
let contadorPos = 1;     
console.log(contadorPos++); // 1
console.log(contadorPos); // 2

// Pré-incremento incrementa o valor da variável antes de usá-la na expressão.
let contadorPre = 1;
console.log(++contadorPre); // 2
console.log(contadorPre); // 2

// DECREMENTO --
let contadorDecr = 10;
console.log(contadorDecr--); // 10
console.log(contadorDecr); // 9

// Forma incrementar de 5 em 5 ou outro valor
let passo = 5;
let contador = 0;
contador = contador + passo; // 5
contador = contador + passo; // 10
contador = contador + passo; // 15
console.log(contador);

// ATRIBUIÇÃO += -= *= /= **= %= 
// Atribuição é uma forma abreviada de fazer operações aritméticas.
let passo2 = 2;
let contadorAtr = 0;
contadorAtr += passo2; // contadorAtr = contadorAtr + passo2; // 2
contadorAtr += passo2; // 4
contadorAtr += passo2; // 6
console.log(contadorAtr);

// NaN - Not a Number
// Ocorre quando uma operação matemática não pode ser realizada.
const num1 = 10;
let num2 = 'Lívia';
console.log(num1 * num2); // NaN

// parseInt (inteiro) e parseFloat (número decimal)
let numInt = parseInt('5'); // Converte string para número inteiro
console.log(num1 + numInt); // 15
console.log(typeof numInt); // number
let numDec = parseFloat('5.2'); // Converte string para número decimal
console.log(num1 + numDec); // 15.2

// Number - Converte string para número (inteiro ou decimal)
num2 = Number('Lívia');
console.log(num1 + num2); // NaN, porque 'Lívia' não é um número válido
numInt = Number('9');
console.log(num1 + numInt); // 19
numDec = Number('7.8');
console.log(num1 + numDec); // 17.8