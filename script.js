let carrito = [];

function formatearPrecio(numero) {
  return "$" + numero.toLocaleString("es-AR");
}

/* MOSTRAR PRODUCTOS */

function mostrarProductos() {
  filtrarProductos("todos");
}

/* PANEL CATEGORÍAS */

function abrirPanelCategorias() {

  cerrarCarrito();

  document
    .getElementById("panel-categorias")
    .classList.add("abierto");

  document
    .getElementById("fondo-panel")
    .classList.add("abierto");
}

function cerrarPanelCategorias() {
  document.getElementById("panel-categorias").classList.remove("abierto");
  document.getElementById("fondo-panel").classList.remove("abierto");
}

function filtrarProductos(categoria) {
  const seccionProductos = document.getElementById("productos");
  seccionProductos.classList.remove("oculto");

  const productos = document.querySelectorAll(".producto-card");

  productos.forEach(producto => {
    const categoriaProducto = producto.dataset.categoria;

    if (categoria === "todos" || categoriaProducto === categoria) {
      producto.style.display = "grid";
    } else {
      producto.style.display = "none";
    }
  });

  const botonVolver = document.getElementById("btn-volver");

  if (categoria === "todos") {
    botonVolver.classList.add("oculto");
  } else {
    botonVolver.classList.remove("oculto");
  }

  cerrarPanelCategorias();

  seccionProductos.scrollIntoView({
    behavior: "smooth"
  });
}

/* PANEL CARRITO */

function abrirCarrito() {
  cerrarPanelCategorias();

  const productos = document.getElementById("productos");
  productos.classList.remove("oculto");

  document.getElementById("panel-carrito").classList.add("abierto");
  document.getElementById("fondo-panel").classList.add("abierto");
}

function cerrarCarrito() {
  document.getElementById("panel-carrito").classList.remove("abierto");
  document.getElementById("fondo-panel").classList.remove("abierto");
}

function cerrarPaneles() {
  cerrarPanelCategorias();
  cerrarCarrito();
}

/* LÓGICA DEL CARRITO */

function agregarAlCarrito(nombre, precio) {
  const productoExistente = carrito.find(producto => producto.nombre === nombre);

  if (productoExistente) {
    productoExistente.cantidad++;
  } else {
    carrito.push({
      nombre: nombre,
      precio: precio,
      cantidad: 1
    });
  }

  actualizarCarrito();
  abrirCarrito();
}

function sumarUnidad(nombre) {
  const producto = carrito.find(producto => producto.nombre === nombre);

  if (!producto) return;

  producto.cantidad++;
  actualizarCarrito();
}

function restarUnidad(nombre) {
  const producto = carrito.find(producto => producto.nombre === nombre);

  if (!producto) return;

  if (producto.cantidad > 1) {
    producto.cantidad--;
  } else {
    carrito = carrito.filter(producto => producto.nombre !== nombre);
  }

  actualizarCarrito();
}

function calcularSubtotal() {
  let subtotal = 0;

  carrito.forEach(producto => {
    subtotal += producto.precio * producto.cantidad;
  });

  return subtotal;
}

function calcularDescuento(subtotal) {
  if (subtotal >= 25000) {
    return subtotal * 0.10;
  }

  return 0;
}

function actualizarCarrito() {
  const lista = document.getElementById("lista-carrito");
  const contador = document.getElementById("contador-carrito");

  lista.innerHTML = "";

  let cantidadTotal = 0;

  carrito.forEach(producto => {
    cantidadTotal += producto.cantidad;

    const item = document.createElement("div");
    item.className = "item-carrito";

    item.innerHTML = `
      <h4>${producto.nombre}</h4>
      <p>${formatearPrecio(producto.precio)} x ${producto.cantidad}</p>
      <p><strong>${formatearPrecio(producto.precio * producto.cantidad)}</strong></p>

      <div class="controles-cantidad">
        <button onclick="restarUnidad('${producto.nombre}')">−</button>
        <span>${producto.cantidad}</span>
        <button onclick="sumarUnidad('${producto.nombre}')">+</button>
      </div>
    `;

    lista.appendChild(item);
  });

  const subtotal = calcularSubtotal();
  const descuento = calcularDescuento(subtotal);
  const total = subtotal - descuento;

  document.getElementById("subtotal-carrito").textContent = formatearPrecio(subtotal);
  document.getElementById("descuento-carrito").textContent = formatearPrecio(descuento);
  document.getElementById("total-carrito").textContent = formatearPrecio(total);

  contador.textContent = cantidadTotal;
}

function vaciarCarrito() {
  carrito = [];
  actualizarCarrito();
}

function enviarPedidoWhatsApp() {
  if (carrito.length === 0) {
    alert("El carrito está vacío.");
    return;
  }

  let mensaje = "Hola, quiero hacer este pedido:%0A%0A";

  carrito.forEach(producto => {
    mensaje += `• ${producto.nombre} x ${producto.cantidad} = ${formatearPrecio(producto.precio * producto.cantidad)}%0A`;
  });

  const subtotal = calcularSubtotal();
  const descuento = calcularDescuento(subtotal);
  const total = subtotal - descuento;

  mensaje += `%0ASubtotal: ${formatearPrecio(subtotal)}`;
  mensaje += `%0ADescuento: ${formatearPrecio(descuento)}`;
  mensaje += `%0ATotal: ${formatearPrecio(total)}`;

  const url = `https://wa.me/5491176157023?text=${mensaje}`;
  window.open(url, "_blank");
}

function entrarExperiencia(){

  const video =
    document.getElementById("video-fondo");

  video.muted = false;

  video.volume = 1;

  video.play();

  document
    .getElementById("acciones-catalogo")
    .classList.remove("oculto");
  
 document
  .getElementById("controles-audio")
  .classList.remove("oculto");   
}

function toggleAudio(){

  const video =
    document.getElementById("video-fondo");

  const boton =
    document.getElementById("btn-audio");

  if(video.paused){

    video.play();

    boton.textContent =
      "Pausar música";

  }else{

    video.pause();

    boton.textContent =
      "Reproducir música";
  }
}

function cambiarVolumen(valor){

  const video =
    document.getElementById("video-fondo");

  video.volume = valor;
}

/* ============ BOTI: ASISTENTE FLOTANTE ============ */

const respuestasBoti = {
  categorias: "Tenemos 5 líneas: Rostro, Cabello, Cuerpo, Ritual & Spa y Limpieza Natural. Podés verlas todas tocando 'Categorías' arriba, o mirar el catálogo completo con 'Todos los productos'.",
  comprar: "Elegís tus productos y tocás 'Agregar al carrito' en cada uno. Cuando termines, abrís el carrito 🛒 y tocás 'Enviar pedido por WhatsApp' — ahí armamos tu pedido juntas.",
  envios: "¡Sí! Hacemos envíos a todo el país 🌿",
  pagos: "Aceptamos efectivo, transferencia bancaria y todas las tarjetas de crédito y débito."
};

function inicializarBoti(){

  const launcher = document.getElementById("botiLauncher");
  const panel = document.getElementById("botiPanel");
  const cerrar = document.getElementById("botiCerrar");
  const cuerpo = document.getElementById("botiCuerpo");
  const opciones = document.getElementById("botiOpciones");

  launcher.addEventListener("click", () => {
    panel.classList.add("abierto");
    launcher.style.display = "none";
  });

  cerrar.addEventListener("click", () => {
    panel.classList.remove("abierto");
    launcher.style.display = "flex";
  });

  opciones.addEventListener("click", (e) => {
    const boton = e.target.closest(".boti-opcion");
    if(!boton) return;

    const burbujaUsuario = document.createElement("div");
    burbujaUsuario.className = "boti-burbuja usuario";
    burbujaUsuario.textContent = boton.textContent;
    cuerpo.appendChild(burbujaUsuario);

    const burbujaBot = document.createElement("div");
    burbujaBot.className = "boti-burbuja bot";
    burbujaBot.textContent = respuestasBoti[boton.dataset.r] || "Gracias por tu consulta, te respondemos a la brevedad.";

    setTimeout(() => {
      cuerpo.appendChild(burbujaBot);
      cuerpo.scrollTop = cuerpo.scrollHeight;
    }, 400);
  });
}

document.addEventListener("DOMContentLoaded", inicializarBoti);