const { v4: uuidv4 } = require('uuid');

const tasksDB = [
  {
    id: uuidv4(),
    body: 'do homework',
    isDone: false,
  },
  {
    id: uuidv4(),
    body: 'watch video lessons ',
    isDone: false,
  },
];

class TasksDB {
  constructor (arr) {
    this.tasks = [...arr];
  }

  getTasks () {
    return [...this.tasks];
  }
  createTask (newTask) {
    this.tasks.push({ id: uuidv4(), isDone: false, ...newTask });
    return this.tasks[this.tasks.length - 1];
  }

  getTaskById (id) {
    const foundIndex = this.tasks.findIndex(t => t.id === id);
    return foundIndex === -1 ? null : this.tasks[foundIndex];
  }

  updateTask (id, values) {
    const foundIndex = this.tasks.findIndex(t => t.id === id);
    if (foundIndex !== -1) {
      this.tasks[foundIndex] = { ...this.tasks[foundIndex], ...values };
    }
    return foundIndex === -1 ? null : this.tasks[foundIndex];
  }

  deleteTask (id) {
    const foundIndex = this.tasks.findIndex(t => t.id === id);  
    return foundIndex === -1 ? null : this.tasks.splice(foundIndex, 1);
  }
}

const tasksDbInstance = new TasksDB(tasksDB);

module.exports = tasksDbInstance;
