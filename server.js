const http = require('http');

const servidor = http.createServer((req, res) => {
    // Define o cabeçalho com o status 200 (OK) e o tipo de conteúdo
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    
    // Escreve a mensagem que aparecerá na tela
    res.end('Hello World');
});

// O servidor vai "ouvir" na porta 3000
servidor.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});