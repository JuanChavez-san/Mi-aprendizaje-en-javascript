const numeros = [10, 25, 5, 40, 15, 30];
const limite = 20;
let mayores = [];

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] > limite) {
        mayores.push(numeros[i]);
    }
}

console.log("Números:", numeros);
console.log("Límite:", limite);
console.log("Mayores:", mayores);


