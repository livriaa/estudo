const numero = Number(prompt('Digite um número:'));
const numeroTitulo = document.getElementById('numero-titulo');
const texto = document.getElementById('texto');
// getElementById é um método do objeto document que retorna o elemento HTML que possui o id especificado. Nesse caso, ele está sendo usado para obter os elementos com os ids 'numero-titulo' e 'texto', que são usados para exibir o número digitado e as informações relacionadas a ele, respectivamente.

numeroTitulo.innerHTML = numero;
texto.innerHTML = `<p>Raiz quadrada: <strong>${Math.sqrt(numero)}</strong></p>`
texto.innerHTML += `<p><strong>${numero}</strong> é inteiro: <strong>${Number.isInteger(numero)}</strong></p>`
texto.innerHTML += `<p>É NaN: <strong>${Number.isNaN(numero)}</strong></p>`
texto.innerHTML += `<p>Arredondando para baixo: <strong>${Math.floor(numero)}</strong></p>`
texto.innerHTML += `<p>Arredondando para cima: <strong>${Math.ceil(numero)}</strong></p>`
texto.innerHTML += `<p>Com duas casas decimais: <strong>${numero.toFixed(2)}</strong></p>`