const palabras2 = ['sol', 'luna', 'estrella'];

const totalLetras = palabras2.reduce(function(acumulador, palabra) {
    return acumulador + palabra.length;
}, 0);

console.log("Cantidad total de letras:", totalLetras); // Resultado: 15
