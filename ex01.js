const readline = require('readline-sync')

let quantidade = readline.questionInt('Quantos numeros deseja cadastrar?')

let pares = []
let impares = []

for(let i = 0; i < quantidade; i++){
    let numero = readline.questionInt('Digite um numero:')

if(numero % 2 == 0){
    pares.push(numero)
}else{
    impares.push(numero)
    }
}
console.log(`Numeros pares: ${pares}`)
console.log(`Numeros impares: ${impares}`)