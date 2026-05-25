const db = require("../../config/db");

exports.createProject = async (data) => {

    const query = `
    
        INSERT INTO projects
        (
            uuid,
            name,
            description,
            budget,
            owner_id
        )

        VALUES ($1,$2,$3,$4,$5)

        RETURNING *
    
    `;

    const values = [

        data.uuid,
        data.name,
        data.description,
        data.budget,
        data.owner_id

    ];

    const result = await db.query(
        query,
        values
    );

    return result.rows[0];

};

exports.getProjects = async () => {

    const result = await db.query(

        `
        SELECT *
        FROM projects
        `

    );

    console.log(result.rows);

    return result.rows;

};