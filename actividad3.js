const palabras = ["casa", "árbol", "sol", "computadora", "mar", "elefante", "esternocleidomadstoideo"];
let palabraLarga = "";

for (let i = 0; i < palabras.length; i++) {
if (palabras[i].length > palabraLarga.length) {
    palabraLarga = palabras[i];
}
}

console.log("La palabra más larga es: " + palabraLarga);
console.log("Longitud de la palabra más larga: " + palabraLarga.length);

