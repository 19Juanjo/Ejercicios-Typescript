function multiplicacion(numero, callback) {
    var multi = numero * 2;
    callback(multi);
}
multiplicacion(17, function (multi) {
    console.log("El resultado de la multipliacion es" + multi);
});
