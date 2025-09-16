const { Router } = require("express");
const route = Router();
const { existsUserName } = require("../middlewares/user-middelware");
const { getUsers, createUser } = require("../controllers/user-controller");

route.get("/", getUsers);

route.post("/", existsUserName, createUser);

module.exports = route;
