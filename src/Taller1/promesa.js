function NumeroMayor(numero) {
    return new Promise(function (res, rej) {
        if (numero > 0) {
            res(numero * 5);
        }
        else {
            rej("El número debe ser mayor a 0");
        }
    });
}
NumeroMayor(4)
    .then(function (resultado) {
    console.log("Resultado:", resultado);
})
    .catch(function (error) {
    console.log("Error:", error);
});
