const boton = document.getElementById("btnCargar");
const lista = document.getElementById("listaProductos");
const mensaje = document.getElementById("mensaje");
const buscador = document.getElementById("buscador");
const filtroCategoria = document.getElementById("filtroCategoria");

let productos = [];

boton.addEventListener("click", cargarProductos);
buscador.addEventListener("input", mostrarProductos);
filtroCategoria.addEventListener("change", mostrarProductos);

async function cargarProductos(){

mensaje.textContent = "Cargando productos...";
lista.innerHTML = "";

try{

const respuesta = await fetch("/api/productos");
productos = await respuesta.json();

mensaje.textContent = "Productos cargados correctamente";

mostrarProductos();

}
catch(error){

mensaje.textContent = "Error al cargar productos";
console.error(error);

}

}

function mostrarProductos(){

lista.innerHTML="";

const texto = buscador.value.toLowerCase();
const categoria = filtroCategoria.value;

const filtrados = productos.filter(producto => {

const coincideNombre = producto.nombre.toLowerCase().includes(texto);
const coincideCategoria = categoria === "todos" || producto.categoria === categoria;

return coincideNombre && coincideCategoria;

});

if(filtrados.length === 0){

mensaje.textContent = "No se encontraron productos";
return;

}

mensaje.textContent = "";

filtrados.forEach(producto => {

const tarjeta = document.createElement("div");
tarjeta.classList.add("tarjeta");

tarjeta.innerHTML = `
<h3>${producto.nombre}</h3>
<p>Precio: $${producto.precio}</p>
<p>Categoría: ${producto.categoria}</p>
`;

lista.appendChild(tarjeta);

});

}