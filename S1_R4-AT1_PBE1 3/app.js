const express = require('express');
const app = express();
const PORT = 8081;

//QUERY PARAMENTER
app.get("/operacao/:tipo", (req, res) => {
    try {
        const { tipo } = req.params;
        const { numUm, numDois } = req.query;
        const a = Number(numUm);
        const b = Number(numDois);
        let resultado;

        if (tipo === "soma") {
            resultado = a + b;
        } else if (tipo === "subtracao") {
            resultado = a - b;
        } else if (tipo === "multiplicacao") {
            resultado = a * b;
        } else if (tipo === "divisao") {
            if (b === 0) return res.status(400).send("Erro: divisão por zero!");
            resultado = a / b;
        } else {
            return res.status(400).send("Operação inválida!");
        }

        res.status(200).send(`Resultado: ${resultado}`);
    } catch (error) {
        console.error(`Erro na operação: ${error}`);
        res.status(500).send("Erro ao processar requisição!");
    }
});

//SEMPRE A ÚLTIMA LINHA DO CÓDIGO
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)})
