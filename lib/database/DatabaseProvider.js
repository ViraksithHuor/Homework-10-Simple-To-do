class DatabaseProvider {
  async connect() {
    throw new Error('connect() needs implementation');
  }

  async getTodos() {
    throw new Error('getTodos() needs implementation');
  }

  async createTodo(todoData) {
    throw new Error('createTodo() needs implementation');
  }

  async updateTodo(id, updates) {
    throw new Error('updateTodo() needs implementation');
  }

  async deleteTodo(id) {
    throw new Error('deleteTodo() needs implementation');
  }
}

module.exports = DatabaseProvider;