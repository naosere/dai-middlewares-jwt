const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
    res.json("Ruta Usuarios funcionando");
});

module.exports = router;