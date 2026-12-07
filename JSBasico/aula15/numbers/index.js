// MAIS SOBRE NUMBERS
// IEEE 754-2008 é o padrão para representação de números em computadores, incluindo JavaScript. Ele define como os números são armazenados e manipulados, incluindo a precisão e o comportamento de operações matemáticas. Em JavaScript, todos os números são representados como 64 bits de ponto flutuante, o que pode levar a algumas peculiaridades, como a imprecisão em cálculos com números decimais.

let num1 = 1; // number
let num2 = 2.5; // number
console.log(num1 + num2); // Aqui, num1 e num2 são somados como números, resultando em 3.5.
console.log(num1.toString() + num2); // toString() é um método que converte um número em uma string. Neste caso, num1 é convertido para a string "1", e quando concatenado com num2 (que é 2.5), o resultado é a string "12.5".
console.log(typeof num1); // num1 continua sendo do tipo 'number', mesmo após a conversão para string, porque o método toString() não altera o tipo original da variável num1.
// Para alterar o tipo de num1 para string, seria necessário atribuir o resultado da conversão a uma nova variável ou à própria variável num1.
num1 = num1.toString(); // Agora num1 é do tipo string.
console.log(typeof num1); // string
num1 = 1500;
console.log(num1.toString(2)); // O método toString() pode receber um argumento que especifica a base numérica para a conversão. O '2' indica que queremos a representação binária do número. 

num1 = 10.578926574;
console.log(num1.toFixed(2)); // O método toFixed() é usado para formatar um número com um número específico de casas decimais. No exemplo, num1 é formatado para ter 2 casas decimais, resultando em "10.58". O resultado é uma string.
console.log(num1.toFixed(4)); // Aqui, num1 é formatado para ter 4 casas decimais, resultando em "10.5789". O resultado também é uma string.

console.log(Number.isInteger(num1)); // O método Number.isInteger() é usado para verificar se um valor é um número inteiro. No exemplo, num1 é um número decimal, então o resultado é false.
console.log(Number.isNaN(num1)); // O método Number.isNaN() é usado para verificar se um valor é NaN (Not-a-Number). No exemplo, num1 é um número válido, então o resultado é false.

// Devido à forma como os números de ponto flutuante são representados em JavaScript, a soma de 0.1 e 0.7 pode resultar em um valor ligeiramente impreciso, como 0.7999999999999999, em vez de exatamente 0.8. Isso é uma consequência do padrão IEEE 754-2008 e é importante estar ciente disso ao trabalhar com números decimais em JavaScript.
num1 = 0.7;
num2 = 0.1;
console.log(num1 + num2); // 0.799999999999

// Para lidar com essa imprecisão, podemos usar o método parseFloat() ou Number() para arredondar o resultado e o método toFixed() para limitar o número de casas decimais, garantindo que o resultado seja mais preciso.
num1 += num2
num1 = Number(num1.toFixed(2));
console.log(num1); // 0.8
num1 += num2; // 0.9
num1 += num2; // 1.0
console.log(num1);
console.log(Number.isInteger(num1));