const express = require("express");
const router = express.Router();

const userController = require(
"../controllers/userController"
);

router.get(
"/users",
userController.listar
);

router.post(
"/users",
userController.criar
);

module.exports = router;
