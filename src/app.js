const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

//Rota Saudavel com Cybersegurança - Health Check
app.get('/', (req,res) => {
    res.json({
        message:'🚀 Task Manager API funcionando!',
        version:'1.0.0'
    });
});

//Porta 
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log('✅ Servidor rodando na porta ${PORT}');
});

module.exports = app;