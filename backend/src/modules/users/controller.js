const service = require("./service");

exports.getUsers = async (req, res) => {

    try {

        const users = await service.getUsers();

        res.json(users);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

exports.getUser = async (req, res) => {

    try {

        const user = await service.getUser(
            req.params.uuid
        );

        res.json(user);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};