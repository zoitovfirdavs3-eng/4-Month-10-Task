const { Router } = require("express");
const authRouter = require("./auth.routes");
const todoRouter = require("./todos.routes");
const checkTokenGuard = require("../guards/check.token.guard");

const mainRouter = Router();

mainRouter.use("/auth", authRouter);

mainRouter.use(checkTokenGuard);

mainRouter.use("/todos", todoRouter);

module.exports = mainRouter;