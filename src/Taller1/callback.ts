function multiplicacion(numero : number, callback : (num : number) => void): void{
    const multi = numero * 2;
    callback(multi);    
}

multiplicacion(17,(multi)=>{
    console.log("El resultado de la multipliacion es" + multi);
})