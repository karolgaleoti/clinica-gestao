const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const db = new sqlite3.Database('database.db');

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Criar tabela de agendamentos se não existir
db.run(`
  CREATE TABLE IF NOT EXISTS agendamentos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    data TEXT,
    hora TEXT
  )
`);

// Rota para listar todos os agendamentos
app.get('/agendamentos', (req, res) => {
  db.all('SELECT * FROM agendamentos ORDER BY id DESC', (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
});

// Rota para adicionar agendamento
app.post('/agendamentos', (req, res) => {
  const { nome, data, hora } = req.body;
  db.run(
    'INSERT INTO agendamentos (nome, data, hora) VALUES (?, ?, ?)',
    [nome, data, hora],
    function(err) {
      if (err) return res.status(500).send(err.message);
      res.sendStatus(200);
    }
  );
});

// Rota para deletar agendamento
app.delete('/agendamentos/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM agendamentos WHERE id = ?', id, function(err) {
    if (err) return res.status(500).send(err.message);
    res.sendStatus(200);
  });
});

// Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
