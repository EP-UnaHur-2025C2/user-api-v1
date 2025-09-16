const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const userRoute = require("./routes/user.route");

const db = require("./db/models")["sequelize"];
app.use(express.json());
app.use("/user", userRoute);

app.listen(PORT, (err) => {
  if (err) {
    console.error(err.message);
    process.exit(1);
  }
  //db.sync({ force: true });
  console.log(`App iniciada en el puerto ${PORT}`);
});
