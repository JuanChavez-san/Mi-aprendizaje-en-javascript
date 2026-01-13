const numeros= [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
let pares = [];
let impares = [];

for (const numero of numeros) 
if (numero %2 === 0) {
    pares.push(numero);
} else {
    impares.push(numero);
}   

console.log("Números pares: " + pares); 
console.log("Números impares: " + impares);


