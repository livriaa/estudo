let nome = 'João'; // Let é usado para declarar variáveis que podem ter seu valor alterado posteriormente.

console.log(nome, 'nasceu em 1984.');
console.log('Em 2000', nome, 'conheceu Maria.');
console.log(nome, 'casou-se com Maria em 2012.');
console.log('Maria teve um filho com', nome, 'em 2015.');
console.log('O filho de', nome, 'se chama Eduardo');

let nome2; // Declarando uma variável sem valor inicial.
nome2 = 'Lívia'; // Atribuindo valor posteriormente.
console.log(nome2);
nome2 = 'Maria'; // Alterando o valor da variável.
console.log(nome2);
// Não podemos redeclarar uma variável com let no mesmo escopo.
// Não podemos criar variáveis com palavras reservadas como let, console, etc. 
// Variáveis precisam ter nomes significativos.
// Não podemos iniciar o nome de uma variável com um número.
// Não podem conter espaços ou traços.
// Utilizamos camelCase para nomear variáveis.
// Variáveis são Case-sensitive = nome, Nome e NOME são variáveis diferentes.
// NÃO UTILIZE VAR, UTILIZE LET.