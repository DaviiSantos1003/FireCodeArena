let numeros = [67,25,94,10,9]

let maiorNumero = 0

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] > maiorNumero) {
        maiorNumero = numeros[i]
    }
}

console.log('O maior numero é: ' + maiorNumero);