let carrito = [];
let total = 0;

// Función para agregar producto
function agregarAlCarrito(nombre, precio) {
    const index = carrito.findIndex(item => item.nombre === nombre);
    if(index !== -1){
        carrito[index].cantidad += 1;
    } else {
        carrito.push({nombre, precio, cantidad: 1});
    }
    actualizarCarrito();
}

// Función para eliminar producto
function eliminarDelCarrito(index) {
    carrito.splice(index,1);
    actualizarCarrito();
}

// Función para actualizar cantidad desde el carrito
function cambiarCantidad(index, cambio) {
    carrito[index].cantidad += cambio;
    if(carrito[index].cantidad < 1) carrito[index].cantidad = 1;
    actualizarCarrito();
}

// Alterna carrito desplegable
function toggleCarrito() {
    document.getElementById('carrito-desplegable').classList.toggle('active');
}

// Función para actualizar el carrito en pantalla
function actualizarCarrito() {
    const container = document.getElementById('items-carrito');
    container.innerHTML = '';
    total = 0;
    carrito.forEach((item, index) => {
        total += item.precio * item.cantidad;
        const div = document.createElement('div');
        div.classList.add('item-carrito');
        div.innerHTML = `
            <div class="info">
                <p>${item.nombre}</p>
                <p>$${item.precio} x ${item.cantidad} = $${item.precio*item.cantidad}</p>
                <div class="cantidad">
                    <button onclick="cambiarCantidad(${index}, -1)">-</button>
                    <span>${item.cantidad}</span>
                    <button onclick="cambiarCantidad(${index}, 1)">+</button>
                </div>
            </div>
            <button onclick="eliminarDelCarrito(${index})"><i class='bx bx-trash'></i></button>
        `;
        container.appendChild(div);
    });
    document.getElementById('subtotal').innerText = `Subtotal: $${total}`;
    document.getElementById('cart-count').innerText = carrito.reduce((acc, item) => acc + item.cantidad, 0);
}

// Función pagar
function pagar() {
    if(carrito.length === 0){
        alert("El carrito está vacío.");
        return;
    }
    document.getElementById('modal-envio').style.display = 'block';
}

// Cerrar modal
function cerrarModal() {
    document.getElementById('modal-envio').style.display = 'none';
}

// Capturar envío del formulario
document.getElementById('envio-form').addEventListener('submit', function(e){
    e.preventDefault();
    const nombre = document.getElementById('nombre-envio').value;
    const direccion = document.getElementById('direccion-envio').value;
    const correo = document.getElementById('correo-envio').value;
    const telefono = document.getElementById('telefono-envio').value;

    alert(`Gracias ${nombre}, tu pedido ha sido registrado. Ahora puedes ver el seguimiento.`);

    // Resetear carrito y formulario
    carrito = [];
    total = 0;
    actualizarCarrito();
    document.getElementById('envio-form').reset();
    cerrarModal();

    // Iniciar seguimiento automático
    iniciarSeguimiento();
});

// Cerrar modal al hacer clic fuera del contenido
window.onclick = function(event) {
    const modal = document.getElementById('modal-envio');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Función filtrar productos
function filtrarProductos() {
    let input = document.getElementById('buscador').value.toLowerCase();
    let productos = document.getElementById('lista-productos').children;
    for (let producto of productos) {
        let nombre = producto.querySelector('h2').innerText.toLowerCase();
        producto.style.display = nombre.includes(input) ? '' : 'none';
    }
}

// Simulador de seguimiento
const btnSeguimiento = document.getElementById('seguimiento-btn');
const simulador = document.getElementById('simulador-seguimiento');
const pasos = simulador.querySelectorAll('li');
let indicePaso = 0;
let intervaloSeguimiento;

// Mostrar/ocultar simulador al presionar el botón
btnSeguimiento.addEventListener('click', () => {
    simulador.style.display = simulador.style.display === 'block' ? 'none' : 'block';
});

// Función para iniciar seguimiento automático después de la compra
function iniciarSeguimiento() {
    simulador.style.display = 'block';
    indicePaso = 0;
    pasos.forEach((p) => p.classList.remove('activo'));
    pasos[indicePaso].classList.add('activo');

    intervaloSeguimiento = setInterval(() => {
        if(indicePaso < pasos.length - 1){
            indicePaso++;
            pasos[indicePaso].classList.add('activo');
        } else {
            clearInterval(intervaloSeguimiento);
            alert("¡Tu pedido ha sido entregado!");
        }
    }, 2000); // cada 2 segundos avanza un paso
}
const btnCancelar = document.getElementById('cancelar-pedido');
const btnDevolver = document.getElementById('devolver-pedido');

// Cancelar pedido
btnCancelar.addEventListener('click', () => {
    clearInterval(intervaloSeguimiento); // Detener simulador
    pasos.forEach(p => p.classList.remove('activo'));
    indicePaso = 0;
    alert("Tu pedido ha sido cancelado.");
    simulador.style.display = 'none';
});

// Solicitar devolución
btnDevolver.addEventListener('click', () => {
    if(indicePaso < pasos.length - 1){
        alert("Aún no puedes solicitar devolución, tu pedido no ha sido entregado.");
    } else {
        alert("Se ha solicitado la devolución de tu pedido.");
        // Aquí podrías agregar lógica para procesar la devolución
    }
});




