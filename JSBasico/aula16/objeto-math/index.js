// OBJETO MATH - O objeto Math é um objeto embutido em JavaScript que fornece propriedades e métodos para realizar operações matemáticas. Ele não é um construtor, ou seja, não pode ser instanciado com a palavra-chave 'new'. Em vez disso, suas propriedades e métodos são acessados diretamente através do nome do objeto Math.

// PROPRIEDADES DO OBJETO MATH

let num1 = 9.54578;
console.log(Math.floor(num1)); // O método Math.floor() arredonda um número para baixo, retornando o maior inteiro menor ou igual ao número fornecido. No exemplo, num1 é arredondado para baixo, resultando em 9.
console.log(Math.ceil(num1)); // O método Math.ceil() arredonda um número para cima, retornando o menor inteiro maior ou igual ao número fornecido. No exemplo, num1 é arredondado para cima, resultando em 10.
console.log(Math.round(num1)); // O método Math.round() arredonda um número para o inteiro mais próximo. Se a parte decimal for 0.5 ou maior, arredonda para cima; caso contrário, arredonda para baixo. No exemplo, num1 é arredondado para o inteiro mais próximo, resultando em 10.

console.log(Math.max(1, 5, 3, 9, 2)); // O método Math.max() retorna o maior valor entre os argumentos fornecidos. No exemplo, ele retorna 9, que é o maior número entre 1, 5, 3, 9 e 2.
console.log(Math.min(1, 5, 3, 9, 2)); // O método Math.min() retorna o menor valor entre os argumentos fornecidos. No exemplo, ele retorna 1, que é o menor número entre 1, 5, 3, 9 e 2.

console.log(Math.random()); // O método Math.random() retorna um número pseudoaleatório entre 0 (inclusive) e 1 (exclusivo). Cada vez que você chama Math.random(), ele gera um novo número aleatório.
// Para gerar um número aleatório dentro de um intervalo específico, você pode usar a fórmula: 
// Esta fórmula gera um número aleatório entre 5 (inclusive) e 10 (exclusivo). Cada vez que você executa o código, ele pode gerar um valor diferente dentro desse intervalo.
const aleatorio = Math.round(Math.random() * (10 - 5) + 5); // Usamos Math.round para arredondar o resultado para o inteiro mais próximo.
console.log(aleatorio); 

console.log(Math.PI); // A propriedade PI representa a relação entre a circunferência de um círculo e seu diâmetro, aproximadamente igual a 3.14159.
console.log(Math.E); // A propriedade E representa a base do logaritmo natural, aproximadamente igual a 2.71828.

console.log(Math.pow(2, 3)); // O método Math.pow() é usado para calcular a potência de um número. Ele recebe dois argumentos: o primeiro é a base e o segundo é o expoente. No exemplo, ele calcula 2 elevado à potência de 3, resultando em 8.
console.log(2 ** 3); // O operador de exponenciação (**) é uma forma mais concisa de calcular a potência de um número. Ele funciona da mesma maneira que Math.pow(), onde o número à esquerda é a base e o número à direita é o expoente. No exemplo, ele também calcula 2 elevado à potência de 3, resultando em 8.
console.log(Math.sqrt(16)); // O método Math.sqrt() é usado para calcular a raiz quadrada de um número. Ele recebe um argumento, que é o número do qual você deseja obter a raiz quadrada. No exemplo, ele calcula a raiz quadrada de 16, resultando em 4.