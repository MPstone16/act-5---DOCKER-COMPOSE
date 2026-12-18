const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");

const db = mysql.createPool({
  host: "db",
  user: "root",
  password: "root",
  database: "appdb",
});

const app = express();
app.use(cors());
app.use(express.json());

// Leer todos
app.get("/api/contactos", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM contactos");
  res.json(rows);
});

// Leer uno
app.get("/api/contactos/:id", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM contactos WHERE id = ?", [req.params.id]);
  if (rows.length === 0) return res.status(404).json({ error: "no existe" });
  res.json(rows[0]);
});

// Crear
app.post("/api/contactos", async (req, res) => {
  const { nombre, email } = req.body;
  const [result] = await db.query("INSERT INTO contactos (nombre, email) VALUES (?, ?)", [nombre, email]);
  res.status(201).json({ id: result.insertId, nombre, email });
});

// Actualizar
app.put("/api/contactos/:id", async (req, res) => {
  const { nombre, email } = req.body;
  await db.query("UPDATE contactos SET nombre = ?, email = ? WHERE id = ?", [nombre, email, req.params.id]);
  res.json({ id: Number(req.params.id), nombre, email });
});

// Eliminar
app.delete("/api/contactos/:id", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM contactos WHERE id = ?", [req.params.id]);
  await db.query("DELETE FROM contactos WHERE id = ?", [req.params.id]);
  res.json(rows[0]);
});

app.listen(3000, () => console.log("Backend en puerto 3000"));
