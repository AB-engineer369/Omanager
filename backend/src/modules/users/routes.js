const express = require("express");

const router = express.Router();

const controller = require("./controller");

const authMiddleware = require("../../middleware/authMiddleware");

router.get(
    "/",
    authMiddleware,
    controller.getUsers
);

router.get(
    "/:uuid",
    authMiddleware,
    controller.getUser
);

module.exports = router;