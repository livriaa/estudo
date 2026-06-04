// ARRAY - Estrutura de dados que armazena uma coleção de elementos, onde cada elemento é identificado por um índice. Os arrays são usados para armazenar múltiplos valores em uma única variável, facilitando o acesso e a manipulação desses valores.

//                 0        1        2       3         4
const alunos = ['Lívia', 'Maria', 'João', 'Luiza', 'Eduardo'];
console.log(alunos);
console.log(alunos[0]); // Para acessar um elemento específico do array, usamos o índice correspondente. O índice começa em 0, então alunos[0] retorna 'Lívia'.

// Podemos modificar um elemento do array atribuindo um novo valor ao índice correspondente:
alunos[1] = 'Murilo';
console.log(alunos); // Agora o array é ['Lívia', 'Murilo', 'João', 'Luiza', 'Eduardo'].

// Podemos adicionar novos elementos ao final do array usando o método push():
alunos.push('Pedro');
console.log(alunos);

// Para adicionar um elemento no início do array, podemos usar o método unshift():
alunos.unshift('Ana');
console.log(alunos);

// Para remover o último elemento do array, podemos usar o método pop():
alunos.pop();
console.log(alunos);
// Podemos também armazenar o valor retornado pelo método pop() para saber o que foi removido:
const alunoRemovido = alunos.pop();
console.log(alunoRemovido);
console.log(alunos);

// Para remover o primeiro elemento do array, podemos usar o método shift():
alunos.shift();
console.log(alunos);

// Para acessar o número de elementos em um array, usamos a propriedade length:
console.log(alunos.length); // Retorna 3, pois há três elementos no array.

// Usamos o método slice() para criar um novo array a partir de uma parte do array original. O método slice() recebe dois argumentos: o índice de início (inclusivo) e o índice de fim (exclusivo). Por exemplo, alunos.slice(0, 2) retorna um novo array contendo os elementos do índice 0 ao 1, ou seja, ['Lívia', 'Murilo', 'João'].
console.log(alunos.slice(0, 3));
// Ou podemos usar índices negativos para contar a partir do final do array. Nesse caso, alunos.slice(0, -1) retorna um novo array contendo todos os elementos do índice 0 até o penúltimo elemento, ou seja, ['Lívia', 'Murilo', 'João'].
console.log(alunos.slice(0, -1)); 

// Delete é um operador que remove um elemento de um array, mas não altera o comprimento do array. Em vez disso, ele deixa um "buraco" no array, onde o elemento removido estava localizado. Por exemplo, se usarmos delete alunos[2], o elemento no índice 2 (que é 'João') será removido, mas o índice 2 ainda existirá no array, embora agora seja undefined.
delete alunos[2];
console.log(alunos)

// Para verificar se uma variável é um array, podemos usar o operador instanceof. Ele retorna true se a variável for um array e false caso contrário.
console.log(alunos instanceof Array)