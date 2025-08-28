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
        console.log(`o Livro ${this.titulo} do autor ${this.autor} está sendo lido .`);
    }
    terminar() {
        console.log(`o livro ${this.titulo} do autor ${this.autor} foi terminado de ler.`);
    }
}
export default Livro;
//# sourceMappingURL=Livro.js.map