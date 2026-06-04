// TIPOS DE DADOS PRIMITIVOS

//String
const nome = 'Lívia';
const nome1 = "Lívia";
const nome2 = `Lívia`;

//Number
const num1 = 10; 
const num2 = 10.52;

// Undefined -> não aponta para local nenhum na memória e nem foi atribuído valor
let nomeAluno;

// Nulo -> não aponta para local nenhum na memória, é um valor atribuído que indica que a variável não possui valor
const sobrenomeAluno = null;

// Boolean -> true ou false (lógico)
const aprovado = true;

// Forma de verificar o tipo de dado
console.log(typeof nome, nome);
console.log(typeof num1, num1);
console.log(typeof nomeAluno, nomeAluno);
console.log(typeof sobrenomeAluno, sobrenomeAluno);
console.log(typeof aprovado, aprovado);