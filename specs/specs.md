objetivo: criar uma aplicação web motivacional que exibe frases de incentivo geradas automaticamente, como uma "alexa" simples que anima o usuário a cada clique.

# requisitos funcionais
- A página exibe uma frase motivacional ao ser carregada.
- Um botão "Nova frase" gera e exibe outra frase motivacional sem recarregar a página.
- O gerador de frases escolhe frases de uma lista interna de forma aleatória.
- A frase exibida não se repete em duas gerações seguidas.
- A aplicação expõe a rota GET /api/frase que retorna uma frase em JSON ({ "frase": "..." }).

# requisitos não funcionais
- A aplicação deve ser implementada em TypeScript rodando sobre Node.js.
- A página deve carregar sem dependências externas (sem frameworks de front-end).
- A geração de uma frase deve responder em menos de 100 ms.
- O layout deve funcionar em telas de celular e de computador.
- O código deve ter testes automatizados para o gerador de frases.
