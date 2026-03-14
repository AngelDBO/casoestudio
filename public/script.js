async function obtenerSaludo() {
    const res = await fetch("http://localhost:3000/api/saludo");
    const data = await res.json();
    document.getElementById("mensaje").textContent = data.mensaje;
}

async function cargarServicios() {
    const res = await fetch("http://localhost:3000/api/servicios");
    const data = await res.json();
    const lista = document.getElementById("lista");
    data.forEach(servicio => {
        const li = document.createElement("li");
        li.textContent = `${servicio.nombre} - $${servicio.precio}`;
        lista.appendChild(li);
    });
}

async function enviarFormulario() {
    const datos = {
        nombre: "Ana Pérez",
        email: "ana@correo.com",
        mensaje: "Interesada en un sitio web"
    };
    const res = await fetch("http://localhost:3000/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos)
    });
    const data = await res.json();

    if (data.status === "ok") {
        document.getElementById("mensaje-contacto").textContent = "Sí";
    } else {
        document.getElementById("mensaje-contacto").textContent = "No";
    }
}


obtenerSaludo();
cargarServicios();
enviarFormulario();