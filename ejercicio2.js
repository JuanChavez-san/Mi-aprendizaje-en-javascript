
const personas = [
    {
        nombre: "Juan",
        edad: 28, 
        estudiando: "Ingeniero civil",
        ciudad : "Barcelona"
    },
    {
        nombre: "Alexis",
        edad: 19, 
        estudiando: "Estudiante",
        ciudad : "Madrid"
    },
    {
        nombre: "Maria",
        edad: 35,
        estudiando: "Doctora",
        ciudad : "Mexico DF"
    },
    {
        nombre: "Luisa",
        edad: 42,
        estudiando: "Abogada",
        ciudad: "Estados unidos"
    }
];

for (let i = 0; i < personas.length; i++){


    console.log("Nombre: " + personas[i].nombre);
    console.log("Edad: " + personas[i].edad);
    console.log("Carrera que estudia: " + personas[i].estudiando);
    console.log("Ciudad: " + personas[i].ciudad);
    console.log("-------------------");
}
    

