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

    public ligar(): boolean {
        const numeroAleatorio = Math.random();
        if (numeroAleatorio >= 0.5) {
            return true;
        }else{
            return false;
        }
    }
    public acelerar(velocidade:number): void {
        console.log(`o carro ${this.modelo} está acelerando.`)
    }   
    
}
export default carro;