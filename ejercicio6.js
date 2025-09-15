const palabras = ['hola', 'mundo', 'javascript'];

const conSignos = palabras.map(function(palabra) {
    return '¡' + palabra + '!';
});

console.log(conSignos); // ['¡hola!', '¡mundo!', '¡javascript!']
