class Livro{
  private titulo: string;
  private paginas: number;
  private autor: string;

  constructor(
    _titulo: string,
    _paginas: number,
    _autor: string,
  ){
    this.titulo =_titulo;
    this.paginas =_paginas;
    this.autor =_autor;
  }

  public ler(titulo: string): void{
    console.log(`A pessoa leu ${titulo}`);
  }

  public exibirDetalhes(): void{
    console.log(`O livro ${this.titulo} é bem detalhado .`);
  }
}

export default Livro;