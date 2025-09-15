const numeros = [1, 2, 3, 4];

const sumaTotal = numeros.reduce(function(acumulador, numero) {
    return acumulador + numero;
}, 0);

console.log("Suma total:", sumaTotal); // Resultado: 10
