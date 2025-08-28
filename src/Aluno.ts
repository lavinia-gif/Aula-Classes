class Aluno{
    
private nome :string;
private curso : string;
private matricula : string;


constructor(
_nome:string,
_curso:string,
_matricula:string,
){
    this.nome = _nome;
    this.curso =_curso;
    this.matricula =_matricula;
}

public estudar(materia:string):void{
    console.log(`o aluno ${this.nome} está estudando sobre ${materia}.`);
} 

public entregarAtividade():void{
    console.log(`o aluno ${this.nome} entrgou a atividade.`)
}
}
export default Aluno;
