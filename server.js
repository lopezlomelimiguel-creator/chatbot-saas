require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 👉 PRUEBA BÁSICA
app.get("/", (req, res) => {
  res.send("🚀 Servidor funcionando");
});

// 👉 CHAT SIMPLIFICADO (sin IA aún)
app.post("/chat", (req, res) => {
  const { message } = req.body;

  let reply = "Hola 👋 soy tu asistente";

  if (message.toLowerCase().includes("precio")) {
    reply = "Nuestros precios empiezan desde $100 💰";
  }

  if (message.toLowerCase().includes("hola")) {
    reply = "Hola 😄 ¿en qué puedo ayudarte?";
  }

  res.json({ reply });
});

// PUERTO
app.listen(3000, () => {
  console.log("🚀 Servidor corriendo en puerto 3000");
});