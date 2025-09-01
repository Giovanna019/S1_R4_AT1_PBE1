const express = require('express');
const app = express();
const PORT = 8081;

//QUERY PARAMETERS
app.get("/calculadora", (req, res) => {
    try {
        const { operacao, numUm, numDois } = req.query;
        const a = Number(numUm);
        const b = Number(numDois);
        let resultado;

        if (operacao === "soma") {
            resultado = a + b;
        } else if (operacao === "subtracao") {
            resultado = a - b;
        } else if (operacao === "multiplicacao") {
            resultado = a * b;
        } else if (operacao === "divisao") {
            if (b === 0) return res.status(400).send("Erro: divisão por zero!");
            resultado = a / b;
        } else {
            return res.status(400).send("Operação inválida!");
        }
        
// Retorna o resultado
        res.status(200).send(`Resultado: ${resultado}`);
    } catch (error) {
        console.error(`Erro na calculadora: ${error}`);
        res.status(500).send("Erro ao processar requisição!");
    }
});

//SEMPRE SERÁ O ÚLTIMO CÓDIGO
app.listen(PORT, ()=> {
console.log ("servidor rodando em https:localhost:${PORT}");
});
