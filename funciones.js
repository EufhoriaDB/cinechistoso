function calcularTotal(cantidad,precio){

return cantidad*precio;

}

function validarCorreo(correo){

return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

}

function validarTarjeta(num){

return /^\d{16}$/.test(num);

}

function validarCVV(cvv){

return /^\d{3}$/.test(cvv);

}