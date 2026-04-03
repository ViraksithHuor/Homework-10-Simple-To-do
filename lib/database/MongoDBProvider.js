const mongoose = require('mongoose');
const DatabaseProvider = require('./DatabaseProvider');
const { Todo } = require('./models/mongoModels');

class MongoDBProvider extends DatabaseProvider {
  async connect() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
  }

  async getTodos() {
    return await Todo.find().lean();
  }

  async createTodo(todoData) {
    return await Todo.create(todoData);
  }

  async updateTodo(id, updates) {
    return await Todo.findByIdAndUpdate(id, updates, { returnDocument: 'after' });
  }

  async deleteTodo(id) {
    return await Todo.findByIdAndDelete(id);
  }
}

module.exports = MongoDBProvider;