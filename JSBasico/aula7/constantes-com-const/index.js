// Constantes são variáveis que não podem ter seus valores alterados.
// Não podemos criar constantes com palavras reservadas como let, console, etc. 
// Constantes precisam ter nomes significativos.
// Não podemos iniciar o nome de uma constante com um número.
// Não podem conter espaços ou traços.
// Utilizamos camelCase para nomear constantes.
// Constantes são Case-sensitive = nome, Nome e NOME são constantes diferentes.
// NÃO UTILIZE VAR, UTILIZE CONST.
 
const nome = 'João';
// nome = 'Maria'; // Isso causará um erro porque não podemos alterar o valor de uma constante.

const primeiroNumero = 5;
const segundoNumero = 10;
const resultado = primeiroNumero * segundoNumero;
const resultadoDuplicado = resultado * 2;
let resultadoTriplicado = resultado * 3;
resultadoTriplicado = resultadoTriplicado + 5;
console.log(resultadoTriplicado);