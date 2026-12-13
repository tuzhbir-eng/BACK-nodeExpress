const createError = require('http-errors');
const { TaskDB } = require('./../models');

//req.query
module.exports.getTasks = (req, res, next) => {
  const { page = 1, results = 5 } = req.query;

  const initialPage = Number(page ?? 1);
  const initialResults = Number(results ?? 5);

  if (
    !Number.isInteger(initialPage) ||
    page < 1 ||
    !Number.isInteger(initialResults)
  ) {
    return next(createError(400, 'Invalid page or results'));
  }

  const tasks = TaskDB.getTasks(page, results);

  res.status(200).send(tasks);
};

module.exports.createTask = (req, res) => {
  const { body } = req;

  const createdTask = TaskDB.createTask(body);
  res.status(201).send(createdTask);
};

module.exports.getTaskById = (req, res, next) => {
  const { id } = req.params;
  const foundTask = TaskDB.getTaskById(id);
  if (foundTask) {
    return res.status(200).send(foundTask);
  }
  next(createError(404, ' Task not found'));
  // res.status(404).send('Task not found');
};

module.exports.changeTask = (req, res, next) => {
  const {
    params: { id },
    body,
  } = req;

  const updatedTask = TaskDB.updateTask(id, body);
  if (updatedTask) {
    return res.status(200).send(updatedTask);
  }
  next(createError(404, ' Task not found'));
  // res.status(404).send('Task not found');
};

module.exports.deleteTask = (req, res) => {
  const { id } = req.params;

  const deleteTask = TaskDB.deleteTask(id);

  if (deleteTask) {
    return res.status(204).send();
  }
  next(createError(404, ' Task not found'));
  // res.status(404).send('Task not found');
};
