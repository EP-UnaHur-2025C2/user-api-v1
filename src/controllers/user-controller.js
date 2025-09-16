const { user } = require("../db/models");

const getUsers = async (_, res) => {
  const users = await user.findAll({});
  res.status(200).json(users);
};

const createUser = async (req, res) => {
  const newUuser = await user.create(req.body);
  res.status(201).json(newUuser);
};

module.exports = { getUsers, createUser };
