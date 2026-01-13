
const numeros = [10, 25, 5, 30, 15, 8];
const limite = 10;
const mayores = [];

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] > limite) {
        mayores.push(numeros[i]);
    }
}

console.log("Números mayores a", limite + ":", mayores); 


