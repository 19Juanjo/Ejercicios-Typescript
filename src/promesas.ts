const promesa = new Promise((res, rej) => {
    setTimeout(() => {
        if (Math.random() < 0.5) {
            res("Resolvio la promesa")
        } else {
            rej("Rechazo promesa")
        }
    }, 5000);
});

promesa.then((mensaje) => {
    console.log(mensaje);
}).catch((mensaje) => {
    console.log(mensaje);
})