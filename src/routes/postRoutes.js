const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
    res.json("Ruta Publicaciones funcionando");
});

module.exports = router;