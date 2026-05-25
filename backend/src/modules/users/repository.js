const db = require("../../config/db");

exports.getUsers = async () => {

    const result = await db.query(

        `
        SELECT
            uuid,
            name,
            email,
            role,
            created_at
        FROM users
        `

    );

    return result.rows;

};

exports.getUser = async (uuid) => {

    const result = await db.query(

        `
        SELECT
            uuid,
            name,
            email,
            role,
            created_at
        FROM users
        WHERE uuid = $1
        `,
        [uuid]

    );

    return result.rows[0];

};