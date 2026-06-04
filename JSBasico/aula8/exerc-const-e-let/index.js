/*
Lívia Maria Tavares tem 22 anos, pesa 57 kg
tem 1.54 de altura e seu IMC é de 24,03
Lívia Maria nasceu em 2003
*/

const nome = 'Lívia Maria';
const sobrenome = 'Tavares';
const idade = '22';
const peso = '57';
const alturaEmM = '1.54';
let imc; // peso / (altura * altura)
let anoNascimento;

imc = peso / (alturaEmM * alturaEmM);
anoNascimento = 2026 - idade - 1;

console.log(nome, sobrenome, 'tem', idade, 'anos, pesa', peso, 'kg');
console.log('tem', alturaEmM, 'de altura e seu IMC é de', imc);
console.log(nome, 'nasceu em', anoNascimento, '.');

// Template strings
console.log(`${nome} ${sobrenome} tem ${idade} anos, pesa ${peso} kg`);
console.log(`tem ${alturaEmM} de altura e seu IMC é de ${imc}`);
console.log(`${nome} nasceu em ${anoNascimento}.`);

