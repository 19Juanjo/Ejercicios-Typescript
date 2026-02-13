function posiOnega(numero : number, callback : (num: number)=>void):void{
    if(numero > 0){
        callback(numero);
    }else{
        console.log("Numero negativo")
    }
}

posiOnega(19, (resultado: number): void => {
    console.log("El resultado es " + resultado);
});