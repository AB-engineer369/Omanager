const repository = require("./repository");

exports.getUsers = async () => {

    return await repository.getUsers();

};

exports.getUser = async (uuid) => {

    return await repository.getUser(uuid);

};