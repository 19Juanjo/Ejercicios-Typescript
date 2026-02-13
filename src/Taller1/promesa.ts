function NumeroMayor(numero: number): Promise<number> {
    return new Promise((res, rej) => {
        if (numero > 0) {
            res(numero * 5);
        } else {
            rej("El número debe ser mayor a 0");
        }

    });
}

NumeroMayor(4)
    .then((resultado: number) => {
        console.log("Resultado:", resultado);
    })
    .catch((error: string) => {
        console.log("Error:", error);
    });