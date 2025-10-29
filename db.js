"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pool = void 0;
// Importa a classe Pool do pacote 'pg' (PostgreSQL para Node.js).
// O Pool gerencia múltiplas conexões com o banco de dados de forma eficiente.
var pg_1 = require("pg");
// Cria e exporta uma instância do Pool, configurando os parâmetros de conexão.
// Assim, outros arquivos podem importar essa conexão e executar comandos SQL.
exports.pool = new pg_1.Pool({
    // Usuário do PostgreSQL (o mesmo usado para acessar o banco)
    user: "aluno",
    // Endereço do servidor onde o PostgreSQL está rodando
    // Se for local, normalmente é "localhost"
    host: "localhost",
    // Nome do banco de dados que você criou no PostgreSQL
    database: "banco_dados",
    // Senha do usuário configurado no PostgreSQL
    password: "102030",
    // Porta padrão do PostgreSQL (5432 é a mais comum)
    port: 5432,
});
