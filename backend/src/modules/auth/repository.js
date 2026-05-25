const db = require("../../config/db");

exports.createUser = async (data) => {

    const query = `
    
        INSERT INTO users
        (
            uuid,
            name,
            email,
            password,
            role
        )

        VALUES ($1,$2,$3,$4,$5)

        RETURNING *
    
    `;

    const values = [

        data.uuid,
        data.name,
        data.email,
        data.password,
        data.role

    ];

    const result = await db.query(
        query,
        values
    );

    return result.rows[0];

};

exports.findByEmail = async (email) => {

    const result = await db.query(

        `
        SELECT * FROM users
        WHERE email = $1
        `,
        [email]

    );

    return result.rows[0];

};