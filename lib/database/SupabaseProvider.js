const DatabaseProvider = require('./DatabaseProvider');
const { supabase } = require('./models/supabaseModels');

class SupabaseProvider extends DatabaseProvider {
  async connect() {
    console.log('Connected to Supabase');
  }

  async getTodos() {
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data;
  }

  async createTodo(todoData) {
    const { data, error } = await supabase
      .from('todos')
      .insert([todoData])
      .select();

    if (error) throw error;
    return data[0];
  }

  async updateTodo(id, updates) {
    const { data, error } = await supabase
      .from('todos')
      .update(updates)
      .eq('id', id)
      .select();

    if (error) throw error;
    return data[0];
  }

  async deleteTodo(id) {
    const { error } = await supabase
      .from('todos')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  }
}

module.exports = SupabaseProvider;