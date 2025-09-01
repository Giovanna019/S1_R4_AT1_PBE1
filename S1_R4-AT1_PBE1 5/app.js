const express = require('express');
const app = express();
const PORT = 8081;

app.get("/saudacao/:nome", (req, res) => {
    try {
        const { nome } = req.params;
        const { hora } = req.query;
        let saudacao;

        if (hora >= 6 && hora < 12) {
            saudacao = "Bom dia";
        } else if (hora >= 12 && hora < 18) {
            saudacao = "Boa tarde";
        } else {
            saudacao = "Boa noite";
        }

        res.status(200).send(`${saudacao}, ${nome}!`);
    } catch (error) {
        console.error(`Erro na saudação: ${error}`);
        res.status(500).send("Erro ao processar requisição!");
    }
});

//SEMPRE SERÁ O ÚLTIMO CÓDIGO
app.listen(PORT, ()=> {
console.log ("servidor rodando em https:localhost:${PORT}");
});