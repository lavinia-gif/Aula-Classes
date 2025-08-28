class carro {
    cor;
    modelo;
    ano;
    constructor(_cor, _modelo, _ano) {
        this.cor = _cor;
        this.modelo = _modelo;
        this.ano = _ano;
    }
    ligar() {
        const numeroAleatorio = Math.random();
        if (numeroAleatorio >= 0.5) {
            return true;
        }
        else {
            return false;
        }
    }
    acelerar(velocidade) {
        console.log(`o carro ${this.modelo} está acelerando.`);
    }
}
export default carro;
//# sourceMappingURL=carro.js.map