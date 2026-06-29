require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes.js");

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        mensaje: "API funcionando correctamente"
    });
});

app.use("/api/auth", authRoutes);

app.use("/api/usuarios", userRoutes);

app.use("/api/publicaciones", postRoutes);

module.exports = app;