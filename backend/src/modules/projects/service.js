const repository = require("./repository");

const { v4: uuidv4 } = require("uuid");

exports.createProject = async (
    data,
    user
) => {

    return await repository.createProject({

        uuid: uuidv4(),

        name: data.name,

        description: data.description,

        budget: data.budget,

        owner_id: user.id

    });

};

exports.getProjects = async (user) => {

    return await repository.getProjects();

};