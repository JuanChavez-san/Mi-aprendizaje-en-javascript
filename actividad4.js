const numeros = [1, 2, 3, 4, 5];
const invertido = [];

// Empezamos desde el último elemento y vamos hacia atrás
for (let i = numeros.length - 1; i >= 0; i--) {
invertido.push(numeros[i]);
}

console.log("Original:", numeros);   // [1, 2, 3, 4, 5]
console.log("Invertido:", invertido); // [5, 4, 3, 2, 1]
