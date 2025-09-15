const numerosPares = [1,2,3,4,5,6];
const pares=numerosPares.filter(function(par){
    return par%2===0;

});

console.log(pares);