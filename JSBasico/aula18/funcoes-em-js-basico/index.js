// FUNÇÕES EM JAVA SCRIPT - funções são blocos de código que realizam uma tarefa específica, elas podem ser reutilizadas em diferentes partes do código, tornando-o mais organizado e eficiente.

// Declaração de função
// A palavra reservada function é usada para declarar uma função, seguida do nome da função e parênteses. Dentro dos parênteses, podemos definir os parâmetros da função, que são variáveis que recebem os valores passados na chamada da função. O código a ser executado pela função é colocado entre chaves {}.
function saudacao(nome) {
    console.log(`Olá, seja bem-vindo(a) ${nome}!`);
}

// Chamada da função
// Podemos chamar a função quantas vezes quisermos, passando diferentes argumentos para os parâmetros.
saudacao('Lívia'); // Output: Olá, seja bem-vindo(a) Lívia!
saudacao('Maria');
saudacao('Murilo');

// Função com retorno
// Usamos a palavra reservada return para retornar um valor da função e para finalizar a execução da função. O valor retornado pode ser armazenado em uma variável ou usado diretamente.
function soma(a, b) {
    return a + b;
    console.log('Essa linha não será executada');
}

const resultado = soma(5, 10);
console.log(resultado); // Output: 15

function podeDirigir(idade) {
  if (idade >= 18) {
    return "Pode dirigir";
  }
  return "Não pode dirigir";
}

console.log(podeDirigir(20));

// Função anônima
// São funções que não possuem um nome e são atribuídas a uma variável. Elas são úteis para criar funções de forma rápida e podem ser usadas como argumentos para outras funções.
const raiz = function (n) {
  return n ** 0.5;
};

console.log(raiz(9));
console.log(raiz(16));
console.log(raiz(25));

// Arrow function
// São uma forma mais concisa de escrever funções anônimas. Elas usam a sintaxe de flecha (=>) e podem ter uma sintaxe mais curta quando a função tem apenas uma expressão.
const quadrado = n => n ** 2;

console.log(quadrado(5));
console.log(quadrado(10));