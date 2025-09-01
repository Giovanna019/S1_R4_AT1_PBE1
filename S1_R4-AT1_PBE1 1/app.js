const express = require("express");
const app = express();
const PORT = 8081;

// PATH PARAMETER

// Rota para SOMA
app.get("/soma/:numUm/:numDois", (req, res) => {
    try {

        const { numUm, numDois } = req.params;
        const resultado = Number(numUm) + Number(numDois);
        res.status(200).send(`Resultado da soma: ${resultado}`);
    } catch (error) {
        console.error(`Erro na soma: ${error}`);
        res.status(500).send("Erro ao processar requisição!");
    }
});

// Rota para SUBTRAÇÃO
app.get("/subtracao/:numUm/:numDois", (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        const resultado = Number(numUm) - Number(numDois);
        res.status(200).send(`Resultado da subtração: ${resultado}`);
    } catch (error) {
        console.error(`Erro na subtração: ${error}`);
        res.status(500).send("Erro ao processar requisição!");
    }
});

// Rota para MULTIPLICAÇÃO
app.get("/multiplicacao/:numUm/:numDois", (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        const resultado = Number(numUm) * Number(numDois);
        res.status(200).send(`Resultado da multiplicação: ${resultado}`);
    } catch (error) {
        console.error(`Erro na multiplicação: ${error}`);
        res.status(500).send("Erro ao processar requisição!");
    }
});

// Rota para DIVISÃO
app.get("/divisao/:numUm/:numDois", (req, res) => {
    try {
        const { numUm, numDois } = req.params;

        if (Number(numDois) === 0) {
            return res.status(400).send("Erro: divisão por zero!");
        }

        const resultado = Number(numUm) / Number(numDois);
        res.status(200).send(`Resultado da divisão: ${resultado}`);
    } catch (error) {
        console.error(`Erro na divisão: ${error}`);
        res.status(500).send("Erro ao processsar requisição!");
    }
});

// SEMPRE SERÁ POR ÚLTIMO
app.listen(PORT, ()=> {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
