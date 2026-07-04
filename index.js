//Escolha o nome do seu personagem.
let nome = "Galahad";

let nivel = ["Ferro" , "Bronze" , "Prata" , "Ouro" , "Platina" , "Ascendente" , "Imortal" , "Radiante"]

//Escolha a quantidade de experiência que deseja colocar para seu herói.
let experiencia = 0;

if (experiencia <= 1000){
    console.log("O herói " + nome + " está no nivel " + nivel[0])
} else if (experiencia <= 2000){
    console.log("O herói " + nome + " está no nivel " + nvel[1])
} else if (experiencia <= 5000){
    console.log("O herói " + nome + " está no nivel " + nivel[2])
} else if (experiencia <= 7000){
    console.log("O herói " + nome + " está no nivel " + nivel[3])
} else if (experiencia <= 8000){
    console.log("O herói " + nome + " está no nivel " + nivel[4])
} else if (experiencia <= 9000){
    console.log("O herói " + nome + " está no nivel " + nivel[5])
} else if (experiencia <= 10000){
    console.log("O herói " + nome + " está no nivel " + nivel[6])
} else if (experiencia >= 10000){
    console.log("O herói " + nome + " está no nivel " + nivel[7])
}