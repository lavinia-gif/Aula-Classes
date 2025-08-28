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

    let carro1 = new carro("ferrari","vermelho",2020);  
    let carro2 = new carro("lamborghini","preto",2021);

    let ligado1:boolean = carro1.ligar();
    let ligado2:boolean = carro2.ligar();
      if(ligado1){
         carro1.acelerar (200);
      }
      else{
        console.log("o carro não ligou");
      }
    
      if(ligado2){
        carro2.acelerar (250);   
       }
         else{
            console.log("o carro não ligou");
         }