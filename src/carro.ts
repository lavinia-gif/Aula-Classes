class carro {
    private cor: string;
    private modelo: string;
    private ano: number;
    constructor(
        _cor: string,
        _modelo: string,
        _ano: number,
    ) {
        this.cor = _cor;
        this.modelo = _modelo;
        this.ano = _ano;

    }

    public ligar(): void {
        console.log(`o carro ${this.modelo} está ligado.`)
    }
    public acelerar(velocidade:number): void {
        console.log(`o carro ${this.modelo} está desligado.`)
    }   
    
}
export default carro;