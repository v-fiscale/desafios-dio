/**
# 1️⃣ Desafio Classificador de nível de Herói

**O Que deve ser utilizado**
- Variáveis
- Operadores
- Laços de repetição
- Estruturas de decisões

## Objetivo
Crie uma variável para armazenar o nome e a quantidade de experiência (XP) de um herói, depois utilize uma estrutura de decisão para apresentar alguma das mensagens abaixo:
Se XP for menor do que 1.000 = Ferro
Se XP for entre 1.001 e 2.000 = Bronze
Se XP for entre 2.001 e 5.000 = Prata
Se XP for entre 5.001 e 7.000 = Ouro
Se XP for entre 7.001 e 8.000 = Platina
Se XP for entre 8.001 e 9.000 = Ascendente
Se XP for entre 9.001 e 10.000= Imortal
Se XP for maior ou igual a 10.001 = Radiante

## Saída
Ao final deve se exibir uma mensagem:
"O Herói de nome **{nome}** está no nível de **{nivel}**" 
*/

const prompt = require('prompt-sync')();

/**Variáveis */
let nomeDoHeroi=prompt("Qual o nome do herói? ");
let numeroDoHeroi=Number(nomeDoHeroi);
while (nomeDoHeroi==="" || !Number.isNaN(numeroDoHeroi)) {
    nomeDoHeroi=prompt("Isso não é um nome! Qual o nome do herói? ");
    numeroDoHeroi = Number(nomeDoHeroi);
}

let xp=prompt("Quanto XP ele tem? ");
let numeroXp = Number(xp);
while (Number.isNaN(numeroXp) || xp==="" || numeroXp<0) {
    xp=prompt("Isso não é um número! Quanto de XP o herói tem? ");
    numeroXp = Number(xp);
}
let nivel="";

/**
Classificações de nível do herói
 */
if (numeroXp<=1000) {
    nivel="Ferro";
} else if (numeroXp<=2000) {
    nivel="Bronze";
} else if (numeroXp<=5000) {
    nivel="Prata";
} else if (numeroXp<=7000) {
    nivel="Ouro";
} else if (numeroXp<=8000) {
    nivel="Platina";
} else if (numeroXp<=9000) {
    nivel="Ascendente";
} else if (numeroXp<=10000) {
    nivel="Imortal";
} else {
    nivel="Radiante";
}
console.log("O herói de nome " + nomeDoHeroi + " está no nivel " + nivel);
