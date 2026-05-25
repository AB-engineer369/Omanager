const repository = require("./repository");

const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");

const { v4: uuidv4 } = require("uuid");

exports.register = async (data) => {

    const hashedPassword = await bcrypt.hash(
        data.password,
        10
    );

    const user = await repository.createUser({

        uuid: uuidv4(),

        name: data.name,

        email: data.email,

        password: hashedPassword,

        role: "USER"

    });

    return {
        message: "Usuario creado",
        user
    };

};

exports.login = async (data) => {

    console.log("DATA LOGIN:");
    console.log(data);

    const user = await repository.findByEmail(
        data.email
    );

    if (!user) {
        throw new Error("Usuario no existe");
    }

    const validPassword = await bcrypt.compare(
        data.password,
        user.password
    );

    if (!validPassword) {
        throw new Error("Contraseña incorrecta");
    }

    const token = jwt.sign({

        id: user.id,
        uuid: user.uuid,
        role: user.role

    },
    process.env.JWT_SECRET,
    {
        expiresIn: "7d"
    });

    return {

        token,

        user: {

            id: user.id,

            uuid: user.uuid,

            name: user.name,

            email: user.email,

            role: user.role

        }

    };

};