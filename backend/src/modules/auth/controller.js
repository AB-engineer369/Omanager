const service = require("./service");

exports.login = async (req, res) => {

    try {

        console.log("BODY:");
        console.log(req.body);

        const result = await service.login(
            req.body
        );

        res.json(result);

    } catch (error) {

        console.log("ERROR LOGIN:");
        console.log(error);

        res.status(500).json({
            error: error.message
        });

    }

};

exports.register = async (req, res) => {

    try {

        console.log(req.body);

        const result = await service.register(
            req.body
        );

        res.json(result);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: error.message
        });

    }

};