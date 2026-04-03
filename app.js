require('dotenv').config();

const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');
const methodOverride = require('method-override');

const createDatabaseProvider = require('./lib/database/createDatabaseProvider');

const app = express();
const PORT = process.env.PORT || 3000

const db = createDatabaseProvider();

// Handlebars
app.engine('hbs', engine({
    extname: '.hbs',
    defaultLayout: 'main'
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

app.locals.db = db;

// Routes
app.get('/', async (req, res) => {
    try {
        const todos = await db.getTodos();
        res.render('home', { todos });
    } catch (error) {
        res.status(500).send('Error fetching todos');
    }
});

app.post('/todos', async (req, res) => {
    try {
        const text = req.body.text?.trim();

        if (!text) {
            return res.status(400).send('Todo text is required');
        }

        await db.createTodo({
            text,
            completed: false
        });

        res.redirect('/');
    } catch (error) {
        res.status(500).send('Error creating todo');
    }
});

app.put('/todos/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const completed = req.body.completed === 'true';

    await db.updateTodo(id, { completed });

    res.redirect('/');
  } catch (error) {
    console.error('Update error:', error);
    res.status(500).send('Error updating todo list');
  }
});

app.delete('/todos/:id', async (req, res) => {
    try {
        const id = req.params.id;
        await db.deleteTodo(id);
        res.redirect('/');
    } catch (error) {
        res.status(500).send('Error deleting todo');
    }
});

app.listen(PORT, async () => {
    try {
        if (db.connect) {
            await db.connect();
        }
        console.log(`Server is running on http://localhost:${PORT}`);
    } catch (error) {
        console.error('Error connecting to database:', error);
    }
});