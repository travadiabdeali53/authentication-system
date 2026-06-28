require("dotenv").config();

const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");

const connectDB = require("./config/dbconnection");

const authRoutes = require("./routes/auth.routes");

const app = express();

connectDB();

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use(express.static("public"));

app.set("view engine", "ejs");

app.use("/", authRoutes);

app.listen(process.env.PORT, () => {
    console.log(
        `Server Running On Port ${process.env.PORT}`
    );
});