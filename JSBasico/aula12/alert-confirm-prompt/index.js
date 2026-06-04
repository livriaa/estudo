// ALERT, CONFIRM E PROMPT (NAVEGADOR)

// Window é o objeto global do navegador, nele estão todas as funções globais, como alert, confirm e prompt.
window.alert('Olá mundo'); // Exibe uma caixa de alerta com a mensagem, retorna undefined - sem valor
window.confirm('Deseja realmente apagar?'); // Retorna um valor booleano - true ou false
window.prompt('Digite o seu nome:'); // Retorna o valor digitado ou null se cancelar
// Quando uma função está dentro de um objeto, chamamos de método. Se estiver fora do objeto, chamamos de função.
// Podemos chamar as funções diretamente, sem o window, pois ele é o objeto global.

// Forma de armazenar o valor retornado pelas funções em uma variável:
const confirma = confirm('Deseja realmente apagar?');
console.log(confirma); // true ou false

let num1 = prompt('Digite um número:'); // 500
let num2 = prompt('Digite outro número:') // 10
console.log(num1 + num2); // 50010 (concatenação)
// O valor retornado pelo prompt é sempre uma string, mesmo que o usuário digite um número.
// Para converter a string para número, usamos a função Number():
num1 = Number(num1);
num2 = Number(num2);
console.log(num1 + num2); // 510