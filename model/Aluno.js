import Pessoa from "./Pessoa.js"; // Adicionado .js
    
class Aluno extends Pessoa {
    #rm; // Definindo o campo privado
    constructor(nome, idade, curso, rm = 0) {
        super(nome, idade);
        this.curso = curso;
        this.#rm = rm;
    }
}
export default Aluno;