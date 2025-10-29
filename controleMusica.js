"use strict";
/*
Ana Carolina Santos        - RA: 2506285
Ekaterini Kotsis Milani    - RA: 2510337
Isabeli Rosa de Medeiros   - RA: 2503388
Giovana de Godoy Felisbino - RA: 2507579
*/
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
// Importa a biblioteca readline-sync para capturar entradas do usuário no terminal
var readline = require("readline-sync");
// Importa a conexão com o banco de dados PostgreSQL (configurada no arquivo db.ts)
var db_1 = require("./db");
// Variável que guarda a opção digitada pelo usuário no menu
var opcao = 0;
// Variável de controle usada para encerrar o loop principal
var continuar = 0;
// Mensagem inicial exibida ao abrir o programa
console.log("-------------BANCO DE MÚSICAS-------------");
// Função principal que exibe o menu e executa as opções
function menu() {
    return __awaiter(this, void 0, void 0, function () {
        var _a, nome, banda, produtora, query, listar, musicaProcurada, resultado;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    console.log("");
                    console.log("MENU");
                    console.log(" 1 - Adicionar");
                    console.log(" 2 - Listar ");
                    console.log(" 3 - Procurar");
                    console.log(" 4 - Sair");
                    // Captura a opção digitada pelo usuário e converte para número
                    opcao = Number(readline.question("Digite a opcao: "));
                    _a = opcao;
                    switch (_a) {
                        case 1: return [3 /*break*/, 1];
                        case 2: return [3 /*break*/, 3];
                        case 3: return [3 /*break*/, 5];
                        case 4: return [3 /*break*/, 7];
                    }
                    return [3 /*break*/, 8];
                case 1:
                    nome = readline.question("Nome: ");
                    banda = readline.question("Banda: ");
                    produtora = readline.question("Produtora: ");
                    query = "\n                INSERT INTO musicas (nome, banda, produtora)\n                VALUES ($1, $2, $3)\n                ";
                    // Executa o comando SQL enviando os valores digitados
                    return [4 /*yield*/, db_1.pool.query(query, [nome, banda, produtora])];
                case 2:
                    // Executa o comando SQL enviando os valores digitados
                    _b.sent();
                    // Retorna ao menu após cadastrar
                    return [3 /*break*/, 8];
                case 3: return [4 /*yield*/, db_1.pool.query("SELECT * FROM musicas ORDER BY id")];
                case 4:
                    listar = _b.sent();
                    // Exibe os resultados no console
                    listar.rows.forEach(function (m) {
                        console.log("ID: ".concat(m.id, " | ").concat(m.nome, " - ").concat(m.banda, " (").concat(m.produtora, ")"));
                    });
                    return [3 /*break*/, 8];
                case 5:
                    musicaProcurada = readline.question("Digite o nome da musica: ");
                    return [4 /*yield*/, db_1.pool.query("SELECT * FROM musicas WHERE LOWER(nome) LIKE LOWER($1)", ["%".concat(musicaProcurada, "%")])];
                case 6:
                    resultado = _b.sent();
                    // Verifica se encontrou resultados
                    if (resultado.rows.length === 0) {
                        console.log("Nenhuma música encontrada com esse nome.");
                    }
                    else {
                        // Exibe todas as músicas encontradas
                        console.log("Resultados encontrados:");
                        resultado.rows.forEach(function (m) {
                            console.log("ID: ".concat(m.id, " | ").concat(m.nome, " - ").concat(m.banda, " - Produtora: ").concat(m.produtora));
                        });
                        console.log();
                    }
                    return [3 /*break*/, 8];
                case 7:
                    console.log("Encerrando Sistema");
                    // Muda a variável de controle para encerrar o loop
                    continuar = 1;
                    return [3 /*break*/, 8];
                case 8:
                    if (continuar != 1) return [3 /*break*/, 0];
                    _b.label = 9;
                case 9: return [2 /*return*/];
            }
        });
    });
}
// Chama a função principal para iniciar o programa
menu();
