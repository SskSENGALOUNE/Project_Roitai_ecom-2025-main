require("dotenv").config();

const express = require("express");
const app = express();
const morgan = require("morgan");
const { readdirSync } = require("fs");
const cors = require("cors");

// const authRouter = require('./routes/auth')
// const category = require('./routes/category')

app.use(morgan("dev"));
app.use(express.json({ limit: "20mb" }));
app.use(cors());
app.use(express.urlencoded({ extended: true, limit: "20mb" }));

readdirSync("./routes").map((c) => app.use("/api", require("./routes/" + c)));

app.listen(5001, () => console.log("Server is running on port 5001"));
