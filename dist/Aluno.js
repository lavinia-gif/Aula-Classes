class Aluno {
    nome;
    curso;
    matricula;
    constructor(_nome, _curso, _matricula) {
        this.nome = _nome;
        this.curso = _curso;
        this.matricula = _matricula;
    }
    estudar(materia) {
        console.log(`o aluno ${this.nome} está estudando sobre ${materia}.`);
    }
    entregarAtividade() {
        console.log(`o aluno ${this.nome} entrgou a atividade.`);
    }
}
export default Aluno;
//# sourceMappingURL=Aluno.js.map