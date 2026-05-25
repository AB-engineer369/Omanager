const express = require("express");

const router = express.Router();

const controller = require("./controller");

const authMiddleware = require("../../middleware/authMiddleware");

router.post(
    "/",
    authMiddleware,
    controller.createProject
);

router.get(
    "/",
    authMiddleware,
    controller.getProjects
);

module.exports = router;