Decisões de projeto:

- Use typescript + node para implementar a aplicação
- Servidor HTTP com o módulo nativo `http` do Node, sem framework, para manter o projeto simples.
- Front-end em HTML, CSS e JavaScript puros, servidos pelo próprio servidor a partir da pasta `public/`.
- As frases são geradas pela API do Groq (`src/groq.ts`), usando o modelo definido em `GROQ_MODEL` (padrão `openai/gpt-oss-20b`). A chave é lida da variável de ambiente `GROQ_API_KEY`, nunca escrita no código.
- Se a chave não estiver configurada ou a API falhar, o servidor usa o gerador local (`src/generator.ts`), uma função pura com gerador de números aleatórios injetável, para facilitar os testes.
- Testes automatizados com o runner nativo `node:test`.
- Código TypeScript compilado para `dist/` com `tsc`.
