const { taskController, tasksController } = require('./controllers');
const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Main page');
});

app.get('/tasks', tasksController.getTasks);

app.post('/tasks', tasksController.createTask);

app.get('/tasks/:id', tasksController.getTaskById);

app.patch('/tasks/:id', tasksController.changeTask);

app.delete('/tasks/:id', tasksController.deleteTask);

module.exports = app;
