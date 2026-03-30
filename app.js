require('dotenv').config();

const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

// IMPORTA AS ROTAS
const cursoRoutes = require('./src/routes/cursoRoute');

const alunoRoutes = require('./src/routes/alunoRoute')

const turmaRoutes = require('./src/routes/turmaRoute')

// USA AS ROTAS
app.use('/cursos', cursoRoutes);

app.use('/alunos', alunoRoutes);

app.use('/turmas', turmaRoutes);

// ROTA BASE
app.get('/', (req, res) => {
  res.json({ 
    mensagem: 'API de Escola com PostgreSQL',
    versao: '1.0'
  });
});


app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('🚀 Servidor rodando!');
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`💾 Banco: PostgreSQL (${process.env.DB_NAME})`);
  console.log(`🌍 Ambiente: ${process.env.NODE_ENV || 'development'}`);
  console.log('='.repeat(50));
});
