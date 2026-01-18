const { Router } = require("express");
const todoController = require("../controller/todo.controller");

const todoRouter = Router();

todoRouter
  .route("/:id")
  .put(todoController.UPDATE_TODOS)
  .delete(todoController.DELETE_TODOS)
  .get(todoController.GET_TODOS);

todoRouter.post("/create", todoController.CREATE_TODO);

todoRouter.get("/all", todoController.GET_TODOS);

module.exports = todoRouter;
