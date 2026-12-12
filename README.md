# Frases Motivacionais

Aplicação web que exibe frases de incentivo e gera uma nova a cada clique em **"Nova frase"**, sem recarregar a página. Feita com Node.js e TypeScript, seguindo a abordagem SDD (Spec-Driven Development).

## Como funciona

- As frases são geradas pela API do [Groq](https://groq.com/).
- Se a chave não estiver configurada ou a API falhar, o servidor usa um gerador local com uma lista interna de frases.
- A mesma frase não aparece duas vezes seguidas.
- Servidor HTTP com o módulo nativo `http` do Node, sem framework. Front-end em HTML, CSS e JavaScript puros.

## Requisitos

- Node.js 22 ou superior (usa `fetch` nativo e o runner `node:test`)

## Como rodar

```bash
npm install
npm run build
npm start
```

Acesse http://localhost:3000.

## Configuração

Variáveis de ambiente, todas opcionais:

| Variável       | Descrição                                   | Padrão                |
|----------------|---------------------------------------------|-----------------------|
| `GROQ_API_KEY` | Chave da API do Groq                        | vazio (usa o gerador local) |
| `GROQ_MODEL`   | Modelo usado no Groq                        | `openai/gpt-oss-20b`  |
| `PORT`         | Porta do servidor                           | `3000`                |

Exemplo:

```bash
GROQ_API_KEY=sua_chave npm start
```

Nunca coloque a chave no código nem a commite no repositório.

## API

`GET /api/frase` retorna uma frase em JSON:

```json
{ "frase": "Cada passo conta, continue." }
```

## Testes

```bash
npm test
```

Compila o projeto e roda os testes do gerador local e da integração com o Groq (com `fetch` simulado, sem chamar a API de verdade).

## Estrutura

```
src/        servidor, gerador local e cliente do Groq
public/     página, estilos e script do front-end
test/       testes automatizados
specs/      requisitos da aplicação
design.md   decisões de projeto
tasks.md    lista de tarefas
```
