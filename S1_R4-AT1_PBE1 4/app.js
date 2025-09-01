const express = require('express');
const app = express();
const PORT = 8081;


app.get("/ano/:ano", (req, res) => {
    try {
        const { ano } = req.params;
        if ((ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0)) {
            res.status(200).send(`O ano ${ano} é bissexto`);
        } else {
            res.status(200).send(`O ano ${ano} não é bissexto`);
        }
    } catch (error) {
        console.error(`Erro ao verificar ano: ${error}`);
        res.status(500).send("Erro ao processar requisição!");
    }
});

//SEMPRE SERÁ O ÚLTIMO CÓDIGO
app.listen(PORT, ()=> {
console.log ("servidor rodando em https:localhost:${PORT}");
});