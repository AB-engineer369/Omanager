const service = require("./service");

exports.createProject = async (req, res) => {

    try {

        const project = await service.createProject(
            req.body,
            req.user
        );

        res.json(project);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

exports.getProjects = async (req, res) => {

    try {

        const projects = await service.getProjects(
            req.user
        );

        res.json(projects);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};