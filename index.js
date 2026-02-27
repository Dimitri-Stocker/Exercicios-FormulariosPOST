import express from 'express';

//Configura o servidor
const server = express();

//Testando pra ver se o servidor escuta
const PORT = process.env.PORT || 3000;
server.listen(PORT, () =>{
    console.log(`Servidor rodando na porta ${PORT}`);
})

//Middleware para interpretar dados URL-encoded
server.use(express.urlencoded({extended:true}));

//Servir arquivos estáticos
server.use(express.static("publico"));

//Rota para lidar com requisição POST
server.post('/submit', (requisicao, resposta) => {
    const nome = requisicao.body.nome;
    const email = requisicao.body.email;
    resposta.send(`Nome: ${nome}. <br> Email: ${email}`);
});

