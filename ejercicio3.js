const autos = [
    {
        marca: "Toyota",
        modelo: "Corolla",
        año: 2020,
    },
    {
        marca: "Honda",
        modelo: "Civic", 
        año: 2021,
    },
    {
        marca: "Ford",
        modelo: "Mustang",
        año: 2019,
    },
    {
        marca: "Chevrolet",
        modelo: "Camaro",
        año: 2022
    },
    {
        marca: "Nissan",
        modelo: "Sentra",
        año: 2020,
    }
];

for (let marca in autos){
    console.log("Marca: " + autos[marca].marca);
    console.log("Modelo: " + autos[marca].modelo);
    console.log("Año: " + autos[marca].año);
    console.log("-------------------");
}