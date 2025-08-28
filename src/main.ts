import Aluno from "./Aluno.js";

import livro from "./Livro.js";

import carro from "./carro.js";

let aluno1: Aluno = new Aluno("Felisberto Felis","20251234","economia");
let aluno2: Aluno = new Aluno("Ophelia Silva","20257845","medicina");

aluno1.estudar("juros compostos");
aluno2.estudar("anatomia humana");

aluno1.entregarAtividade();
aluno2.entregarAtividade();

 let livro1 = new livro("o pequeno principe","antoine de saint exupery","1943");
 let Livro2 = new livro ("ao farol","virginia woolf","1927" );

 livro1.terminar();
 Livro2.terminar();

 livro1.ler(45);
 Livro2.ler(100);

    let carro1 = new carro("vermelho","ferrari",2020);  
    let carro2 = new carro("preto","lamborghini",2021);
    carro1.ligar();
    carro2.desligar();
  