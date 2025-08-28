class Livro {
    titulo;
    autor;
    paginas;
    constructor(_titulo, _autor, _paginas) {
        this.titulo = _titulo;
        this.autor = _autor;
        this.paginas = _paginas;
    }
    ler(paginaslidas) {
        console.log(`o Livro ${this.titulo} do autor ${this.autor} está sendo lido e já forma lidos ${this.paginas}.`);
    }
    terminar() {
        console.log(`o livro ${this.titulo} do autor ${this.autor} foi terminadi de ler.`);
    }
}
export default Livro;
//# sourceMappingURL=Livro.js.map