function Calificacion(nota) {
    if (nota >= 4.5) {
        console.log("Excelente");
    }
    else if (nota >= 3 && nota < 4.5) {
        console.log("Aprobado");
    }
    else {
        console.log("Reprobado");
    }
}
Calificacion(4.9);
Calificacion(3.9);
Calificacion(2.5);
