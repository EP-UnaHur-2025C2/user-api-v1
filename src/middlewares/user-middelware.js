const { user } = require("../db/models");
const existsUserName = async (req, res, next) => {
  const u = await user.findOne({
    where: { userName: req.body.userName },
  });
  if (u) {
    res.status(400).json({
      error: `el ${req.body.userName} ya se encuentra registrado`,
    });
    return;
  }
  next();
};

module.exports = { existsUserName };
