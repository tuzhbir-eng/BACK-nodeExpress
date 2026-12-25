const express = require('express');
const { validate, errorHandler, pagination } = require('./middleware');
const { tasksController } = require('./controllers');

const app = express();

app.use(express.json());

app.get('/', (_req, res) => {
  res.send('Main page');
});

app.get('/tasks', pagination, tasksController.getTasks);

app.post('/tasks', validate.validateTaskOnCreate, tasksController.createTask);

app.get('/tasks/:id', tasksController.getTaskById);

app.patch(
  '/tasks/:id',
  validate.validateTaskOnUpdate,
  tasksController.changeTask
);

app.delete('/tasks/:id', tasksController.deleteTask);

app.use(errorHandler.validationErrorHandler, errorHandler.errorHandler);

module.exports = app;
