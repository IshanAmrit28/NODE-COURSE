const express = require("express");
const todoitemController = require("../controllers/todoitemController");
const todoItemRouter = express.Router();

todoItemRouter.get("/", todoitemController.getTodoItems);
todoItemRouter.post("/", todoitemController.createTodoItems);
todoItemRouter.delete("/:id", todoitemController.deleteTodoItem);
todoItemRouter.put("/:id/completed", todoitemController.markCompleted);

module.exports = todoItemRouter;
