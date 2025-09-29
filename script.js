function ex01() {
    let list = [3, 4, 10, 2, 3];
    console.log("1 - Imprimir os números")
    list.forEach(num => console.log(num))
}

function ex02() {
    let frutas = ["Banana", "Maçã", "Morango"];
    console.log("2 - Frutas: push() e shift()");
    console.log(frutas)

    frutas.push("Abacate");
    frutas.shift();

    console.log(frutas);
}

function ex03() {
    console.log("3 - Filter");
    let array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    let result = array.filter(par => par % 2 === 0);

    console.log(result);
}

function ex04() {
    console.log("4 - Maior valor do array (sem Math.max())");

    let list = [10, 33, 12, 55, 13, 11, 54, 78, 32, 1, 4, 8];

    let max = -Infinity;

    list.forEach(num => {
        if (num > max)
            max = num;
    });

    console.log(max);
}

function ex05() {
    console.log("5 - Somar números do array");

    let list = [13, 11, 22, 33, 9];

    function soma(array) {
        if (array.length === 1)
            return array[0];
        return array[0] + soma(array.slice(1));
    }

    console.log(soma(list));
}

function ex06() {
    console.log("6 - Acessar um objeto");

    const pessoa = {
        nome: "Cassiano",
        idade: 9000,
        profissao: "Clt lascado"
    }

    console.log(`Nome: ${pessoa.nome}`);
    console.log(`Idade: ${pessoa.idade}`);
    console.log(`Profissão: ${pessoa.profissao}`);
}

function ex07() {
    console.log("7 - Modificando o ano do carro");

    const carro = {
        marca: "Nem sei qual é",
        modelo: "Marea",
        ano: 1993
    }

    console.log(`Ano antes da mudança: ${carro.ano}`)

    carro.ano = 2025;

    console.log(`Ano depois da mudança: ${carro.ano}`);
}

function ex08() {
    console.log("8 - Adicionano propriedade ao livro");

    const livro = {
        titulo: "A volta dos que não foram",
        autor: "Mago"
    }

    livro.anoDePublicacao = 2300;

    console.log(livro);
}

function ex09() {
    console.log("9 - Iterar sobre propriedades");
    const produto = {
        nome: "Dova",
        preco: "Zói da cara",
        quantidade: 1
    }

    for (let prop in produto) {
        console.log(`${prop}: ${produto[prop]}`);
    }
}

function ex10() {
    console.log("10 - Função de mostrar o estudante");

    let estudante = {
        nome: "Magozinho",
        idade: 1000,
        curso: "Frontend Proa Serasa"
    }

    function showString(obj) {
        console.log(`O estudante ${obj.nome} tem ${obj.idade} anos e está cursando ${obj.curso}`)
    }

    showString(estudante);
}

function ex11() {
    console.log("11 - Titulo dos livros");
    let livros = [
        {
            nome: "A volta dos que não foram",
            autor: "Mago",
            anoDePublicacao: 2300
        }, {
            nome: "Trapo vei e esquisito",
            autor: "Melissa",
            anoDePublicacao: 2021
        }, {
            nome: "Caguei e joguei da janela",
            autor: "Cassiano",
            anoDePublicacao: 2024
        }
    ]

    livros.forEach(livro => console.log(`Nome do Livro: ${livro.nome}`));
}

function ex12() {
    console.log("12 - Atualizar o ano de todos os arrays");
    let carros = [
        {
            nome: "Toyota",
            ano: 2020,
            modelo: "Corolla"
        }, {
            nome: "Honda",
            ano: 2019,
            modelo: "Civic"
        }, {
            nome: "Ford",
            ano: 2021,
            modelo: "Mustang"
        }, {
            nome: "Chevrolet",
            ano: 2018,
            modelo: "Camaro"
        }, {
            nome: "Volkswagen",
            ano: 2022,
            modelo: "Golf"
        }
    ];

    carros.forEach(carro => {
        carro.ano = 2025;
        console.log(carro);
    });
}

function ex13() {
    console.log("13 - Encontrar a pessoa maior de 30 anos");
    let pessoas = [
        { nome: "Ana", idade: 25, cidade: "São Paulo" },
        { nome: "Carlos", idade: 32, cidade: "Rio de Janeiro" },
        { nome: "Beatriz", idade: 28, cidade: "Curitiba" },
        { nome: "Marcos", idade: 35, cidade: "Salvador" },
        { nome: "Fernanda", idade: 29, cidade: "Belo Horizonte" }
    ];

    let pessoa = pessoas.find(pessoa => pessoa.idade > 30);

    console.log(pessoa);
}

ex01();
ex02();
ex03();
ex04();
ex05();
ex06();
ex07();
ex08();
ex09();
ex10();
ex11();
ex12();
ex13();
