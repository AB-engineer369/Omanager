const service = require("./service");

exports.createTask = async (req, res) => {

    try {

        const task = await service.createTask(
            req.body,
            req.user
        );

        res.json(task);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

exports.getProjectTasks = async (req, res) => {

    try {

        const tasks = await service.getProjectTasks(
            req.params.projectUuid,
            req.user
        );

        res.json(tasks);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

exports.getTask = async (req, res) => {

    try {

        const task = await service.getTask(
            req.params.uuid,
            req.user
        );

        res.json(task);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

exports.updateTask = async (req, res) => {

    try {

        const task = await service.updateTask(
            req.params.uuid,
            req.body,
            req.user
        );

        res.json(task);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

exports.deleteTask = async (req, res) => {

    try {

        const result = await service.deleteTask(
            req.params.uuid,
            req.user
        );

        res.json(result);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

exports.getAllTasks = async (req, res) => {

    try {

        const tasks = await service.getAllTasks(
            req.user
        );

        res.json(tasks);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};