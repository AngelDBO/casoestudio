import express from "express";
const app = express();
const PORT = 3000;
import cors from "cors";

// Middleware para interpretar JSON
app.use(express.json());


app.use(cors());

// Ruta de prueba
app.get("/api/saludo", (req, res) => {
    res.json({ mensaje: "Hola desde el servidor Node.js-  Para la unidad q2" });
});

app.get("/api/servicios", (req, res) => {
    const servicios = [
        { id: 1, nombre: "Diseño Web", precio: 200 },
        { id: 2, nombre: "SEO", precio: 150 },
        { id: 3, nombre: "Branding", precio: 100 }
    ];
    res.json(servicios);
});

app.post("/api/contacto", (req, res) => {
    const { nombre, email, mensaje } = req.body;
    console.log("Nuevo mensaje:", nombre, email, mensaje);
    res.json({ status: "ok", recibido: true });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});