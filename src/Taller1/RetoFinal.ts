function procesarNotas(notas: number[]): Promise<string> {
    return new Promise<string>((res, rej) => {
        let suma: number = 0;

        for (let i: number = 0; i < notas.length; i++) {
            suma += notas[i];
        }

        const promedio: number = suma / notas.length;

        if (promedio >= 3) {
            res("Aprobado y su promedio es: " + promedio);
        } else {
            rej("Reprobado y su promedio es: " + promedio);
        }
    });
}

procesarNotas([4, 3.5, 2.8, 5])
    .then((mensaje: string) => {
        console.log("Bien:", mensaje);
    })
    .catch((error: string) => {
        console.log("Mal:", error);
    });