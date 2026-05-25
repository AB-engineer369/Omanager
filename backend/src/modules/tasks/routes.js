const express = require("express");

const router = express.Router();

const controller = require("./controller");

const authMiddleware = require("../../middleware/authMiddleware");

router.post(
    "/",
    authMiddleware,
    controller.createTask
);

router.get(
    "/",
    authMiddleware,
    controller.getAllTasks
);

router.get(
    "/project/:projectUuid",
    authMiddleware,
    controller.getProjectTasks
);

router.get(
    "/:uuid",
    authMiddleware,
    controller.getTask
);

router.put(
    "/:uuid",
    authMiddleware,
    controller.updateTask
);

router.delete(
    "/:uuid",
    authMiddleware,
    controller.deleteTask
);

module.exports = router;