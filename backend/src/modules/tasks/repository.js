const db = require("../../config/db");

exports.createTask = async (data) => {

    const projectResult = await db.query(

        `
        SELECT id
        FROM projects
        WHERE uuid = $1
        `,
        [data.project_uuid]

    );

    if (!projectResult.rows[0]) {
        throw new Error("Proyecto no encontrado");
    }

    const projectId = projectResult.rows[0].id;

    const query = `
    
        INSERT INTO tasks
        (
            uuid,
            project_id,
            assigned_to,
            title,
            description,
            priority,
            status,
            due_date,
            created_by
        )

        VALUES
        ($1,$2,$3,$4,$5,$6,$7,$8,$9)

        RETURNING *
    
    `;

    const values = [

        data.uuid,

        projectId,

        data.assigned_to,

        data.title,

        data.description,

        data.priority,

        data.status,

        data.due_date,

        data.created_by

    ];

    const result = await db.query(
        query,
        values
    );

    return result.rows[0];

};

exports.getProjectTasks = async (
    projectUuid
) => {

    const result = await db.query(

        `
        SELECT

            tasks.uuid,
            tasks.title,
            tasks.description,
            tasks.priority,
            tasks.status,
            tasks.due_date,
            tasks.created_at,

            users.name as assigned_user

        FROM tasks

        INNER JOIN projects
        ON projects.id = tasks.project_id

        LEFT JOIN users
        ON users.id = tasks.assigned_to

        WHERE projects.uuid = $1

        ORDER BY tasks.created_at DESC

        `,
        [projectUuid]

    );

    return result.rows;

};

exports.getTask = async (uuid) => {

    const result = await db.query(

        `
        SELECT *
        FROM tasks
        WHERE uuid = $1
        `,
        [uuid]

    );

    return result.rows[0];

};

exports.updateTask = async (
    uuid,
    data
) => {

    const query = `

        UPDATE tasks

        SET

            title = $1,
            description = $2,
            priority = $3,
            status = $4,
            due_date = $5,
            assigned_to = $6

        WHERE uuid = $7

        RETURNING *

    `;

    const values = [

        data.title,

        data.description,

        data.priority,

        data.status,

        data.due_date,

        data.assigned_to,

        uuid

    ];

    const result = await db.query(
        query,
        values
    );

    return result.rows[0];

};

exports.deleteTask = async (
    uuid
) => {

    await db.query(

        `
        DELETE FROM tasks
        WHERE uuid = $1
        `,
        [uuid]

    );

    return {
        message: "Tarea eliminada"
    };

};
exports.getAllTasks = async (userId) => {

    const result = await db.query(

        `
        SELECT tasks.*
        FROM tasks
        INNER JOIN projects
        ON tasks.project_id = projects.id
        WHERE projects.owner_id = $1
        ORDER BY tasks.id DESC
        `,
        [userId]

    );

    return result.rows;

};