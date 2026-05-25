const repository = require("./repository");

const { v4: uuidv4 } = require("uuid");

exports.createTask = async (
    data,
    user
) => {

    return await repository.createTask({

        uuid: uuidv4(),

        project_uuid: data.project_uuid,

        assigned_to: data.assigned_to,

        title: data.title,

        description: data.description,

        priority: data.priority || "MEDIUM",

        status: data.status || "TODO",

        due_date: data.due_date,

        created_by: user.id

    });

};

exports.getProjectTasks = async (
    projectUuid,
    user
) => {

    return await repository.getProjectTasks(
        projectUuid
    );

};

exports.getTask = async (
    uuid,
    user
) => {

    return await repository.getTask(
        uuid
    );

};

exports.updateTask = async (
    uuid,
    data,
    user
) => {

    return await repository.updateTask(
        uuid,
        data
    );

};

exports.deleteTask = async (
    uuid,
    user
) => {

    return await repository.deleteTask(
        uuid
    );

};

exports.getAllTasks = async (user) => {

    return await repository.getAllTasks(
        user.id
    );

};