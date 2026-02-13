function procesarNotas(notas) {
    return new Promise(function (res, rej) {
        var suma = 0;
        for (var i = 0; i < notas.length; i++) {
            suma += notas[i];
        }
        var promedio = suma / notas.length;
        if (promedio >= 3) {
            res("Aprobado y su promedio es: " + promedio);
        }
        else {
            rej("Reprobado y su promedio es: " + promedio);
        }
    });
}
procesarNotas([4, 3.5, 2.8, 5])
    .then(function (mensaje) {
    console.log("Bien:", mensaje);
})
    .catch(function (error) {
    console.log("Mal:", error);
});
