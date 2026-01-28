const TodoItem = require("../models/todoitem");

exports.createTodoItems = async (req, res, next) => {
  const { task, date } = req.body;
  const todoitem = new TodoItem({ task: task, date: date });
  await todoitem.save();
  res.status(201).json(todoitem);
};

exports.getTodoItems = async (req, res, next) => {
  const todoitems = await TodoItem.find();
  res.status(200).json(todoitems);
};
exports.deleteTodoItem = async (req, res, next) => {
  const { id } = req.params;
  await TodoItem.findByIdAndDelete(id);
  res.status(200).json({ _id: id });
};

exports.markCompleted = async (req, res, next) => {
  const { id } = req.params;
  const item = await TodoItem.findById(id);
  item.completed = true;
  await item.save();
  res.status(200).json(item);
};
