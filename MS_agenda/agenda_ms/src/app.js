require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const turnosRoutes = require("./routes/turnosRoutes");

const app = express();

// CORS mejorado
app.use(cors({
  origin: "*",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["*"]
}));

app.use(express.json());

// Middleware de logging
app.use((req, res, next) => {
  console.log(req.method + " " + req.path);
  next();
});

// Si viene de un proxy sin /turnos, agrégalo
app.use((req, res, next) => {
  if (!req.path.startsWith("/turnos") && !req.path.startsWith("/auth") && req.path !== "/") {
    req.url = "/turnos" + req.path;
  }
  next();
});

app.use("/auth", authRoutes);
app.use("/turnos", turnosRoutes);

// Ruta raíz
app.get("/", (req, res) => {
  res.json({ mensaje: "API Agenda corriendo", disponible: true });
});

// Manejo de rutas no encontradas (debe estar al final)
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada", path: req.path });
});

app.listen(3000, () => {
  console.log("Servidor Agenda corriendo en puerto 3000");
});
