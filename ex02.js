const readline = require ("readline-sync")

let numero = readline.question ('Numeros Cadastrados: ')
let positivos = []
let negativos = []

for (let i = 1; i <= numero; i++){
    let pn = readline.questionInt(`${i} Numeros positivos ou negativos: `)

if(pn > 0){
 positivos.push (pn)
}else if (pn < 0){
    negativos.push(pn)
}else{
    console.log ('erro')
}

}

console.log ('Positivos')
console.log(positivos)
console.log ('Negativos')
console.log (negativos)