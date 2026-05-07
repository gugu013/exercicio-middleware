const express = require('express');
const app = express();

app.use(express.json());

const logger = (req, res, next) => {
    console.log(`[${req.method}] ${req.url}`);
    next();
};

const auth = (req, res, next) => {
    const token = req.headers['token'];

    if (token === '123') {
        next();
    } else {
        res.status(401).json({ erro: 'Acesso negado. Token inválido.' });
    }
};

const validarUsuario = (req, res, next) => {
    // A correção está aqui: se o body vier vazio, ele cria um objeto vazio para não quebrar
    const { nome, email } = req.body || {};

    if (!nome || !email) {
        return res.status(400).json({ erro: 'Dados incompletos. Nome e email são obrigatórios.' });
    }

    next();
};

app.post('/usuarios', logger, auth, validarUsuario, (req, res) => {
    res.status(201).json({
        mensagem: 'Usuário cadastrado com sucesso!'
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});