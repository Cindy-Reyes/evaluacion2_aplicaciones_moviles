import mysql from "mysql2";
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { v4 as uuid } from "uuid";

const app = express();
const port = 5000;

const db = mysql.createPool({
  host: "localhost",
  user: "usuario",
  password: "usuario",
  database: "universidad",
});

app.use(bodyParser.json());
app.use(cors());

app.get("/alumnos", (req, res) => {
  const sql = "SELECT * FROM alumnos";
  db.query(sql, (err, result) => {
    if (!err) {
      res.status(200).send(result); // 🔥 enviamos directo el arreglo
    } else {
      res.status(500).send(err);
    }
  });
});

// ✅ AGREGAR
app.post("/alumnos/agregar", (req, res) => {
  const { nombre, direccion, telefono } = req.body;
  const identificador = uuid();

  const sql =
    "INSERT INTO alumnos (id, nombre, direccion, telefono) VALUES (?, ?, ?, ?)";

  db.query(
    sql,
    [identificador, nombre, direccion, telefono],
    (err, result) => {
      if (!err) {
        res.status(200).send(result);
      } else {
        res.status(500).send(err);
      }
    }
  );
});

// ✅ ELIMINAR
app.post("/alumnos/eliminar", (req, res) => {
  const { id } = req.body;

  const sql = "DELETE FROM alumnos WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (!err) {
      res.status(200).send(result);
    } else {
      res.status(500).send(err);
    }
  });
});

// ✅ EDITAR
app.post("/alumnos/editar", (req, res) => {
  const { id, nombre, direccion, telefono } = req.body;

  const sql =
    "UPDATE alumnos SET nombre=?, direccion=?, telefono=? WHERE id=?";

  db.query(
    sql,
    [nombre, direccion, telefono, id],
    (err, result) => {
      if (!err) {
        res.status(200).send(result);
      } else {
        res.status(500).send(err);
      }
    }
  );
});

app.listen(port, () => {
  console.log(`Servidor corriendo en puerto ${port}`);
});