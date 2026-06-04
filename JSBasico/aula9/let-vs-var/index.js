// ECMAScript 2015 (ES6) 
/* Var não é mais recomendado para declaração de variáveis devido ao seu escopo de função e 
problemas com hoisting.
O uso de var pode levar a bugs difíceis de detectar, por isso é preferível usar let ou const.
*/
var nome = 'Lívia';
var nome = 'Maria';
// Redeclarar uma variável com var não causa erro, o que pode levar a comportamentos inesperados.
console.log(nome);

nome = 'Ana';
// NÃO FAÇA ISSO, não crie variáveis sem especificar let ou const.
