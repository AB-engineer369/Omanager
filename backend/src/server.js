require("dotenv").config();

const express = require("express");

const cors = require("cors");

const helmet = require("helmet");

const bcrypt = require("bcrypt");

const app = express();

app.use(cors());

app.use(helmet());

app.use(express.json());

app.use((req, res, next) => {

    res.setHeader(
        "Cache-Control",
        "no-store"
    );

    next();

});

const authRoutes = require(
    "./modules/auth/routes"
);

const usersRoutes = require(
    "./modules/users/routes"
);

const projectsRoutes = require(
    "./modules/projects/routes"
);

const tasksRoutes = require(
    "./modules/tasks/routes"
);

app.use("/api/auth", authRoutes);

app.use("/api/users", usersRoutes);

app.use("/api/projects", projectsRoutes);

app.use("/api/tasks", tasksRoutes);

app.use(cors({

    origin: "http://localhost:5173",

    credentials: true

}));

app.listen(3000, () => {

    console.log(
        "Servidor ejecutándose en puerto 3000"
    );

});