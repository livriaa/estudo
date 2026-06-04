// OBJETOS (BÁSICO) - Objetos são estruturas de dados que permitem armazenar múltiplos valores em uma única variável. Eles são compostos por pares de chave-valor, onde a chave é uma string que identifica o valor associado a ela. Os objetos são amplamente utilizados em JavaScript para representar entidades do mundo real, como pessoas, carros, produtos, etc.

// Criação de um objeto
const pessoa = {
    nome: "Lívia",
    sobrenome: "Tavares",
    idade: 22,
    profissao: "Desenvolvedor",
    hobbies: ["programar", "jogar", "viajar"]
};

// Acessando propriedades do objeto
console.log(pessoa.nome); // Acessa a propriedade 'nome' do objeto 'pessoa', retornando "Lívia".
console.log(pessoa.sobrenome); // Acessa a propriedade 'sobrenome', retornando "Tavares".

// Criando objeto com função
function criarPessoa(nome, sobrenome, idade, profissao) {
    return {
        nome: nome,
        sobrenome: sobrenome,
        idade: idade,
        profissao: profissao
    };
}

const pessoa1 = criarPessoa("João", "Silva", 30, "Engenheiro"); // Cria um novo objeto 'pessoa1' usando a função 'criarPessoa' e exibe suas propriedades no console.
const pessoa2 = criarPessoa("Maria", "Souza", 25, "Designer");
console.log(pessoa1, pessoa2); 

// Adicionando função dentro do objeto
const pessoa3 = {
    nome: "Carlos",
    sobrenome: "Pereira",
    idade: 28,

    fala() {
        console.log(`Olá, meu nome é ${this.nome} ${this.sobrenome} e tenho ${this.idade} anos.`);
    },

    incrementaIdade() {
        this.idade++;
    }
};
// A palavra-chave 'this' é usada dentro do método 'fala' para acessar as propriedades do próprio objeto 'pessoa3', permitindo que a mensagem exibida no console seja personalizada com os valores das propriedades 'nome', 'sobrenome' e 'idade'.

pessoa3.fala(); // Chama o método 'fala' do objeto 'pessoa3', que utiliza a palavra-chave 'this' para acessar as propriedades do próprio objeto e exibir uma mensagem personalizada no console.
pessoa3.incrementaIdade(); // Chama o método 'incrementaIdade' do objeto 'pessoa3', que incrementa a propriedade 'idade' em 1.
pessoa3.fala(); // Chama novamente o método 'fala' para mostrar a idade atualizada após o incremento.