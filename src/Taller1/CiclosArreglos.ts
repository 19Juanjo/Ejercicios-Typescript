function multiplicarPorDos(numeros: number[]): void {
    for (let i: number = 0; i < numeros.length; i++) {
        console.log(numeros[i] * 2);
    }
}

let numeros: number[] = [1, 2, 3, 4];
multiplicarPorDos(numeros);