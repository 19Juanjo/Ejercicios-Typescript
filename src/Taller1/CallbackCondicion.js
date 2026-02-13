function posiOnega(numero, callback) {
    if (numero > 0) {
        callback(numero);
    }
    else {
        console.log("Numero negativo");
    }
}
posiOnega(19, function (resultado) {
    console.log("El resultado es " + resultado);
});
