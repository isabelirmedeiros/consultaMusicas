# Sistema de Gerenciamento de Músicas

Este projeto é um **sistema simples de gerenciamento de músicas** utilizando **TypeScript** e **PostgreSQL**. Ele permite adicionar, listar e buscar músicas por nome em um banco de dados.

---

## Autores

- **Ana Carolina Santos** - RA: 2506285  
- **Ekaterini Kotsis Milani** - RA: 2510337  
- **Isabeli Rosa de Medeiros** - RA: 2503388  
- **Giovana de Godoy Felisbino**- RA: 2507579

---

## Descrição do Projeto

O sistema é um CRUD simples (Create, Read, Search) que interage com um banco de dados PostgreSQL.  
Ele permite:

- Adicionar uma nova música (nome, banda e produtora);
- Listar todas as músicas cadastradas;
- Procurar músicas pelo nome (usando busca parcial);
- Encerrar o sistema.

A aplicação é executada via terminal, utilizando o pacote **readline-sync** para entrada de dados.

---

## Tecnologias Utilizadas

- [Node.js](https://nodejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [pg](https://www.npmjs.com/package/pg) (driver PostgreSQL para Node.js)
- [readline-sync](https://www.npmjs.com/package/readline-sync)

---

## Estrutura do Projeto
```
controleMusica/
├── db.ts               # Configuração da conexão com o PostgreSQL
├── controleMusica.ts   # Lógica principal do menu e operações com músicas
├── tsconfig.json       # Configuração do TypeScript
├── package.json        # Dependências do projeto
└── README.md 
```
---

## Configuração do Banco de Dados
Para saber mais sobre como montar um contêiner com postgre usando Docker, acesse: https://www.eduardopopovici.com/2025/09/como-montar-um-conteiner-com-postgre.html

```sql
CREATE TABLE musicas (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100),
  banda VARCHAR(100),
  produtora VARCHAR(100)
);
```
---

## Instalação do Projeto

- Clone ou baixe o repositório.
   ```bash
   git clone https://github.com/seuusuario/boletim-escolar-typescript.git
   cd boletim-escolar-typescript
   ```
- Abra a pasta do projeto no terminal.
- Instale as dependências:
  ```bash
   npm install
   ```

---

## Execução do projeto:

Compile o TypeScript (se estiver usando arquivos `.ts`):
   ```bash
   npx tsc
   ```

Execute o código usando `ts-node`:

```bash
npx ts-node controleMusica.ts
```

Ou, se compilado para JavaScript:

```bash
node controleMusica.js
```

---

*Projeto desenvolvido para fins educacionais, com foco em prática de lógica, TypeScript e manipulação de dados.*
