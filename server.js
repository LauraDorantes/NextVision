const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const db = require('./db');
const path = require ('path');

app.use(express.static(path.join(__dirname, 'public')));

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Rutas de prueba
app.get('/', (req, res) => {
  res.send('Servidor funcionando');
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

//Registro
app.post ("/register", (req, res) => {
    const {rol, nombres, apellidos, email, password } = req.body;
    const sqlUser = `INSERT INTO usuario (email, password, rol) VALUES (?, ?, ?) `;

    db.query(sqlUser, [email, password, rol], (err, result) => {
        if(err) return res.status(500).json(err);
        const idUsuario = result.insertId;
        let sqlRol;
        if (rol == "Cliente"){
            sqlRol = `INSERT INTO cliente (nombres, apellidos, id_usuario)
                VALUES (?, ?, ?)`;
        } else {
            sqlRol = `INSERT INTO empleado (nombres, apellidos, id_usuario)
                VALUES (?, ?, ?)`;
        }

        db.query(sqlRol, [nombres, apellidos, idUsuario], err => {
            if(err) return res.status(500).json(err);
            res.json({message: "Usuario registrado correctamente"});
        });
    });
});

//Login
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sqlUser = `
    SELECT * FROM usuario
    WHERE email = ? AND password = ?
  `;

  db.query(sqlUser, [email, password], (err, results) => {
    if (err || results.length === 0) {
      return res.status(401).json({ message: "Credenciales incorrectas" });
    }

    const user = results[0];

    // Consulta según rol
    let sqlPerfil;
    if (user.rol === "Cliente") {
      sqlPerfil = `
        SELECT nombres FROM cliente
        WHERE id_usuario = ?
      `;
    } else {
      sqlPerfil = `
        SELECT nombres FROM empleado
        WHERE id_usuario = ?
      `;
    }

    db.query(sqlPerfil, [user.id_usuario], (err, perfil) => {
      if (err || perfil.length === 0) {
        return res.status(500).json({ message: "Error al obtener perfil" });
      }

      res.json({
        message: "Login exitoso",
        rol: user.rol,
        id_usuario: user.id_usuario,
        nombre: perfil[0].nombres
      });
    });
  });
});
