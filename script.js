let alunos = [
    { nome: "Yasmim",  ra: "12345", idade: 20, sexo: "F", media: 8.5, resultado: "Aprovado" },
    { nome: "Gabriel", ra: "54321", idade: 22, sexo: "M", media: 4.0, resultado: "Reprovado" },
    { nome: "Lucas",   ra: "11111", idade: 19, sexo: "M", media: 7.2, resultado: "Aprovado" },
    { nome: "Ana",     ra: "22222", idade: 21, sexo: "F", media: 5.5, resultado: "Reprovado" },
    { nome: "Bruna",   ra: "33333", idade: 20, sexo: "F", media: 9.0, resultado: "Aprovado" },
    { nome: "Carlos",  ra: "44444", idade: 23, sexo: "M", media: 6.0, resultado: "Aprovado" },
    { nome: "Eduardo", ra: "55555", idade: 18, sexo: "M", media: 3.8, resultado: "Reprovado" },
    { nome: "Fernanda",ra: "66666", idade: 22, sexo: "F", media: 8.0, resultado: "Aprovado" },
    { nome: "Isabela", ra: "77777", idade: 20, sexo: "F", media: 7.5, resultado: "Aprovado" },
    { nome: "João",    ra: "88888", idade: 21, sexo: "M", media: 5.0, resultado: "Reprovado" }
];

function cadastrarAluno(nome, ra, idade, sexo, media) {
    let aluno = {
        nome: nome,
        ra: ra,
        idade: idade,
        sexo: sexo,
        media: media,
        resultado: (media < 6) ? "Reprovado" : "Aprovado"
    };
    alunos.push(aluno);
    console.log('Aluno cadastrado com sucesso!');
}

function OrdemCrescenteNome(vetor) {
    let trocou;
    do {
        trocou = false;
        for(let i = 0; i < vetor.length - 1; i++) {
            if(vetor[i].nome > vetor[i + 1].nome) {
                [ vetor[i], vetor[i + 1] ] = [ vetor[i + 1], vetor[i] ];
                trocou = true;
            }
        }
    } while(trocou);
}

function OrdemDecrescenteRA(vetor) {
    let trocou;
    do {
        trocou = false;
        for(let i = 0; i < vetor.length - 1; i++) {
            if(vetor[i].ra > vetor[i + 1].ra) {
                [ vetor[i], vetor[i + 1] ] = [ vetor[i + 1], vetor[i] ];
                trocou = true;
            }
        }
    } while(trocou);
}

function OrdemCrescenteNomeAprovados(vetor) {
    let aprovados = vetor.filter(aluno => aluno.resultado === "Aprovado");
    aprovados.sort((a, b) => a.nome.localeCompare(b.nome));
    return aprovados;
}

let aprovadosOrdenados = OrdemCrescenteNomeAprovados(alunos);
console.log(aprovadosOrdenados);


//OrdemDecrescenteRA(alunos);
//console.log(alunos);

//OrdemCrescenteNome(alunos);
//console.log(alunos);


