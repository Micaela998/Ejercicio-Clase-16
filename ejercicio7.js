const nombres = ['Ana', 'Luis', 'Andrea', 'María'];

const nombresConA = nombres.filter(function(nombre) {
    return nombre.startsWith('A');
});

console.log(nombresConA); // ['Ana', 'Andrea']
