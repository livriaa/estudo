// VALORES PRIMITIVOS E VALORES POR REFERÊNCIA

// Valores primitivos são imutáveis e são armazenados diretamente na variável. Exemplos: string, number, boolean, null, undefined, symbol.
// Exemplo de valor primitivo:
let a = 10;
let b = a; // A variável 'b' recebe o valor de 'a', que é 10. Nesse caso, 'b' é uma cópia do valor de 'a', e ambos são independentes um do outro.
console.log(a); // Imprime 10
console.log(b); // Imprime 10

a = 20; // Modificando o valor de 'a' para 20. Isso não afeta o valor de 'b', que permanece 10, pois 'b' é uma cópia independente do valor original de 'a'.
console.log(a); // Imprime 20
console.log(b); // Imprime 10

// Valores por referência são objetos que armazenam uma referência para um local na memória onde os dados estão armazenados. Exemplos: arrays, objetos, funções.
// Exemplo de valor por referência:
a = [1, 2, 3];
b = a; // A variável 'b' recebe a referência do array 'a', ou seja, ambas as variáveis apontam para o mesmo local na memória onde o array está armazenado. Portanto, 'a' e 'b' são referências ao mesmo array.
console.log(a); // Imprime [1, 2, 3]
console.log(b); // Imprime [1, 2, 3]

a.push(4); // Modificando o array referenciado por 'a' adicionando o número 4. Como 'b' é uma referência ao mesmo array, essa modificação também afeta 'b', pois ambos apontam para o mesmo local na memória.
console.log(a); // Imprime [1, 2, 3, 4]
console.log(b); // Imprime [1, 2, 3, 4]

b.pop(); // Modificando o array referenciado por 'b' removendo o último elemento. Como 'a' é uma referência ao mesmo array, essa modificação também afeta 'a', pois ambos apontam para o mesmo local na memória.
console.log(a); // Imprime [1, 2, 3]
console.log(b); // Imprime [1, 2, 3]

// Para criar uma cópia independente de um array (ou objeto), podemos usar métodos como slice(), spread operator (...), ou Object.assign() para objetos. Isso garante que as modificações em uma variável não afetem a outra, pois elas apontarão para locais diferentes na memória.
// Exemplo de cópia independente usando spread operator:
const c = [...a]; // Criando uma cópia independente do array 'a' usando o spread operator. Agora 'c' é um novo array que contém os mesmos elementos de 'a', mas é uma referência diferente na memória.
console.log(c); // Imprime [1, 2, 3]

a.push(5); // Modificando o array 'a' adicionando o número 5. Isso não afeta o array 'c', pois 'c' é uma cópia independente de 'a'.
console.log(a); // Imprime [1, 2, 3, 5]
console.log(c); // Imprime [1, 2, 3]

// Exemplo de cópia independente para objetos:
a = {
    nome: "Lívia",
    sobrenome: "Tavares",
};
b = {...a}; // Criando uma cópia independente do objeto 'a' usando o spread operator. Agora 'b' é um novo objeto que contém as mesmas propriedades de 'a', mas é uma referência diferente na memória.

a.nome = "Maria"
console.log(a); // Imprime { nome: "Maria", sobrenome: "Tavares" }
console.log(b); // Imprime { nome: "Lívia", sobrenome: "Tavares" }


