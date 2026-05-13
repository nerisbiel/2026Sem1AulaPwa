import Pessoa from "./model/Pessoa.js";
import Usuario from "./model/Usuario.js";
import Aluno from "./model/Aluno.js";


let meuarraydeusuarios = [];
let u1 = new Usuario ("Gabriel Neris", "1234")
let u2 = new Usuario ("Ada Lovalace", "4321")
let u3 = new Usuario ("Bill Gates", "1233")

meuarraydeusuarios[0] = u1;
meuarraydeusuarios[1] = u2;
meuarraydeusuarios[2] = u3;

let pAlan = new Pessoa("Alan Turing", 41);
let aAlan = new Aluno("Alan  Turing", 41, "Ciencia da Computação");

if( `serviceWorker` in navigator ){
    navigator.serviceWorker.register(`./meuserviceworker.js`)
    .then( reg => {
        console.log(`Service Worker registrado com sucesso!`, reg);
    })
    .catch( err => {
        console.error(`Erro ao registrar Service Worker:`, err);
    });
}else{
    console.warn(`Service Worker não é suportado neste navegador.`);
}

