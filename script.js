const peliculas={

Platakong:{

horarios:["14:00","17:00","20:00"],

descripcion:"En una ciudad donde nadie recuerda a los olvidados, Platakong, un mono marcado por una vida de burlas y pérdidas, despierta para descubrir que le han arrebatado lo único que le daba felicidad: su preciado plátano dorado. Entre callejones oscuros, traiciones inesperadas y enemigos absurdos, emprenderá una búsqueda desesperada que pondrá a prueba cuánto está dispuesto a perder para recuperar aquello que le daba sentido a su existencia."

},

Bonifacio:{

horarios:["15:00","18:00","21:00"],

descripcion:"Bonifacio siempre creyó conocer el mundo que lo rodeaba, hasta que la aparición de un misterioso oso amarillo cambia todo lo que creía entender sobre sí mismo. Entre dudas, miedo al rechazo y momentos inesperadamente tiernos, iniciará un viaje emocional donde descubrirá que el amor puede aparecer en los lugares más improbables."

},

AyComoSufro:{

horarios:["16:00","19:00","22:00"],

descripcion:"Tras una traición que destroza su corazón, una persona común termina atrapada en las sombras de la mafia italiana, donde el amor y la violencia caminan de la mano. Mientras intenta sobrevivir entre secretos, deudas y enemigos ocultos, descubrirá que algunas heridas jamás sanan."

}

};

const PRECIO=5000;

const MAXIMO=5;

const CUPONES={

quemenchile:0.20,

Adminparenelabuso:0.35

};

let peliculaActual="";

let seleccionados=[];

function mostrar(id){

document.querySelectorAll(".pantalla")

.forEach(

x=>x.classList.remove("activa")

);

document.getElementById(id)

.classList.add("activa");

}

document.querySelectorAll(".pelicula")

.forEach(card=>{

card.addEventListener(

"click",

()=>{

peliculaActual=card.dataset.pelicula;

descripcion.textContent=

peliculas[peliculaActual]

.descripcion;

resPelicula.textContent=

peliculaActual;

horario.innerHTML="";

peliculas[peliculaActual]

.horarios

.forEach(h=>{

let op=document.createElement("option");

op.textContent=h;

horario.appendChild(op);

});

}

);

});

btnAsientos.addEventListener(

"click",

()=>{

if(peliculaActual===""){

alert("Seleccione película");

return;

}

resHorario.textContent=

horario.value;

mostrar("pantalla2");

}

);

for(let i=1;i<=25;i++){

let a=document.createElement("div");

a.classList.add("asiento");

if(i===3||i===7||i===18){

a.classList.add("ocupado");

}

a.addEventListener(

"click",

()=>{

if(a.classList.contains("ocupado"))

return;

if(

!a.classList.contains("seleccionado")

&&

seleccionados.length>=MAXIMO

){

alert("Máximo 5");

return;

}

a.classList.toggle("seleccionado");

if(a.classList.contains("seleccionado")){

seleccionados.push(i);

}else{

seleccionados=

seleccionados.filter(x=>x!==i);

}

resCantidad.textContent=

seleccionados.length;

resTotal.textContent=

calcularTotal(

seleccionados.length,

PRECIO

);

}

);

sala.appendChild(a);

}

btnResumen.addEventListener(

"click",

()=>{

if(seleccionados.length===0){

alert("Seleccione asientos");

return;

}

mostrar("pantalla3");

}

);

btnCupon.addEventListener(

"click",

()=>{

totalCupon.textContent=

resTotal.textContent;

mostrar("pantalla4");

}

);

mostrarCupon.addEventListener(

"click",

()=>{

zonaCupon.style.display="block";

}

);

aplicarCupon.addEventListener(

"click",

()=>{

const codigo=

codigoCupon.value.trim();

let total=

seleccionados.length*PRECIO;

if(CUPONES[codigo]){

total=

Math.round(

total-

(total*CUPONES[codigo])

);

mensajeCupon.textContent=

"Cupón aplicado";

}else{

mensajeCupon.textContent=

"Cupón inválido";

}

totalCupon.textContent=total;

resTotal.textContent=total;

}

);

btnIrPago.addEventListener(

"click",

()=>mostrar("pantalla5")

);

formPago.addEventListener(

"submit",

e=>{

e.preventDefault();

if(

!validarCorreo(correo.value)

){

alert("Correo inválido");

return;

}

if(

!validarTarjeta(

tarjeta.value

)

){

alert("Tarjeta inválida");

return;

}

if(

!validarCVV(

cvv.value

)

){

alert("CVV inválido");

return;

}

alert("Compra realizada");

location.reload();

}

);