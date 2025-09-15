const nombres2 = ['Carlos', 'Daniel', 'Laura', 'Ana'];

const encontrado = nombres2.find(function(nombre) {
    return nombre === 'Laura';
});

console.log(encontrado); // Laura
