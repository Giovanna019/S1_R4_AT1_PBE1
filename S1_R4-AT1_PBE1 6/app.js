const express = require("express");
const app = express();
const PORT = 8081;

app.get("/imc", (req, res) => {
    try {
        const { peso, altura } = req.query;
        const imc = Number(peso) / (Number(altura) * Number(altura));
        let classificacao;

        if (imc < 18.5) {
            classificacao = "Baixo peso";
        }  if (imc < 25) {
            classificacao = "Peso normal";
        } if (imc < 30) {
            classificacao = "Sobrepeso";
        } else {
            classificacao = "Obesidade";
        }

        res.status(200).send(`IMC: ${imc.toFixed(2)} - ${classificacao}`);
    } catch (error) {
        console.error(`Erro no cálculo do IMC: ${error}`);
        res.status(500).send("Erro ao processar requisição!");
    }
});

//SEMPRE SERÁ O ÚLTIMO CÓDIGO
app.listen(PORT, ()=> {
console.log ("servidor rodando em https:localhost:${PORT}");
});