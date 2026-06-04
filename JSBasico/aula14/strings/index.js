// MAIS SOBRE STRINGS

let umaString = "Um \"texto\""; // O caractere de escape \ é usado para incluir caracteres especiais em uma string, como aspas, barras, ou para representar caracteres que não podem ser digitados diretamente.
console.log(umaString);
umaString = 'Um \texto' // \t vira um tab, ou seja, um espaço maior.
console.log(umaString);

// Strings são indexadas, ou seja, cada caractere tem um índice, começando do 0
//           01234567
umaString = 'Um texto';
console.log(umaString[4]); // Usando colchetes e o índice, podemos acessar um caractere específico da string. No exemplo, o caractere no índice 4 é 'e'.
console.log(umaString.charAt(4)); // O método charAt() também pode ser usado para acessar um caractere específico da string.
console.log(umaString.concat(' em um lindo dia.')); // O método concat() é usado para concatenar strings.
console.log(`${umaString} em um lindo dia.`); // Outra forma de concatenar usando template strings.
console.log(umaString.indexOf('texto')); // O método indexOf() retorna o índice da primeira ocorrência de uma substring. No exemplo, 'texto' começa no índice 3.
console.log(umaString.indexOf('o', 3)); // O segundo argumento é o índice a partir do qual a busca deve começar. No exemplo, a busca por 'o' começa no índice 3.
console.log(umaString.lastIndexOf('t')); // O método lastIndexOf() retorna o índice da última ocorrência de uma substring, ou seja, a busca é feita de trás para frente. No exemplo, o último 't'está no índice 6.
console.log(umaString.match(/[a-z]/)); // O método match() é usado para encontrar correspondências com uma expressão regular. A expressão /[a-z]/ procura por qualquer letra minúscula  de 'a' a 'z'. No exemplo, ele retorna a primeira letra minúscula 'm'.
console.log(umaString.match(/[a-z]/g)); // Com a flag 'g' (global), o método match() retorna todas as correspondências encontradas. No exemplo, ele retorna um array de todas as letras minúsculas na string.
console.log(umaString.search(/x/)); // O método search() é usado para procurar uma correspondência com uma expressão regular e retorna o índice da primeira ocorrência. No exemplo, ele procura por 'x' e retorna seu índice.
console.log(umaString.replace('Um', 'Outro')); // O método replace() é usado para substituir uma substring por outra. No exemplo, ele substitui 'Um' por 'Outro'.
console.log(umaString.replace(/t/g, 'T')); // Com a expressão regular /t/g, o método replace() substitui todas as ocorrências de 't' por 'T'.
console.log(umaString.length); // A propriedade length retorna o número total de caracteres em uma string. No exemplo, a string 'Um texto' tem 8 caracteres.
console.log(umaString.slice(3, 8)); // O método slice() é usado para extrair uma parte da string. Ele recebe dois argumentos: o índice de início (inclusivo) e o índice de fim (exclusivo) que não é incluído.
console.log(umaString.slice(-5, -1)); // Com índices negativos, o método slice() conta a partir do final da string, ou seja, de trás para frente.
console.log(umaString.split(' ')); // O método split() é usado para dividir uma string em um array de substrings, usando um separador especificado. No exemplo, a string é dividida em palavras usando o espaço como separador.
console.log(umaString.toUpperCase()); // O método toUpperCase() é usado para converter todos os caracteres de uma string para maiúsculas.
console.log(umaString.toLowerCase()); // O método toLowerCase() é usado para converter todos os caracteres de uma string para minúsculas.
