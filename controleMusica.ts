/*
Ana Carolina Santos        - RA: 2506285
Ekaterini Kotsis Milani    - RA: 2510337
Isabeli Rosa de Medeiros   - RA: 2503388
Giovana de Godoy Felisbino - RA: 2507579
*/

// Importa a biblioteca readline-sync para capturar entradas do usuário no terminal
import * as readline from "readline-sync";

// Importa a conexão com o banco de dados PostgreSQL (configurada no arquivo db.ts)
import { pool } from "./db";

// Interface que define o formato (estrutura) de uma música
// Cada música deve ter nome, banda e produtora
interface Musica {
    nome: String,
    banda: String,
    produtora: String
}

// Variável que guarda a opção digitada pelo usuário no menu
let opcao: number = 0;

// Variável de controle usada para encerrar o loop principal
let continuar = 0;

// Mensagem inicial exibida ao abrir o programa
console.log("-------------BANCO DE MÚSICAS-------------");

// Função principal que exibe o menu e executa as opções
async function menu(){
    // Estrutura de repetição que mantém o menu funcionando até o usuário escolher sair
    do{
        console.log("");
        console.log("MENU");
        console.log(" 1 - Adicionar");
        console.log(" 2 - Listar ");
        console.log(" 3 - Procurar");
        console.log(" 4 - Sair");

        // Captura a opção digitada pelo usuário e converte para número
        opcao = Number(readline.question("Digite a opcao: "));

        // Verifica qual opção foi escolhida e executa o código correspondente
        switch(opcao){

            // ------------------ OPÇÃO 1 - ADICIONAR MÚSICA ------------------
            case 1:
                // Solicita os dados da nova música
                const nome: String =  readline.question("Nome: ");
                const banda: String =  readline.question("Banda: ");
                const produtora: String =  readline.question("Produtora: ");  
                
                // Monta o comando SQL de inserção
                const query = `
                INSERT INTO musicas (nome, banda, produtora)
                VALUES ($1, $2, $3)
                `;

                // Executa o comando SQL enviando os valores digitados
                await pool.query(query, [nome, banda, produtora]);

                // Retorna ao menu após cadastrar
                break;

            // ------------------ OPÇÃO 2 - LISTAR TODAS AS MÚSICAS ------------------
            case 2:
                // Executa o comando SQL que busca todas as músicas ordenadas pelo ID
                const listar = await pool.query("SELECT * FROM musicas ORDER BY id");

                // Exibe os resultados no console
                listar.rows.forEach((m: any )=> {
                    console.log(`ID: ${m.id} | ${m.nome} - ${m.banda} (${m.produtora})`);
                });
                break;

            // ------------------ OPÇÃO 3 - PROCURAR MÚSICA POR NOME ------------------
            case 3:
                // Solicita o nome (ou parte dele) a ser pesquisado
                const musicaProcurada = readline.question("Digite o nome da musica: ");
                    
                // Executa o comando SQL com filtro (usando LIKE e ignorando maiúsculas/minúsculas)
                const resultado = await pool.query(
                    "SELECT * FROM musicas WHERE LOWER(nome) LIKE LOWER($1)", 
                    [`%${musicaProcurada}%`]
                );

                // Verifica se encontrou resultados
                if (resultado.rows.length === 0) {
                    console.log("Nenhuma música encontrada com esse nome.");
                } else {
                    // Exibe todas as músicas encontradas
                    console.log("Resultados encontrados:");
                    resultado.rows.forEach((m: any) => {
                        console.log(`ID: ${m.id} | ${m.nome} - ${m.banda} - Produtora: ${m.produtora}`);
                    });
                    console.log();
                }
                break;
            
            // ------------------ OPÇÃO 4 - SAIR DO PROGRAMA ------------------
            case 4:
                console.log("Encerrando Sistema");
                
                // Muda a variável de controle para encerrar o loop
                continuar = 1;
                break;
        }

    // O loop continua executando enquanto "continuar" for diferente de 1
    } while(continuar != 1);
}

// Chama a função principal para iniciar o programa
menu();
