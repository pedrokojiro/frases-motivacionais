const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

export const MODELO_PADRAO = "openai/gpt-oss-20b";

const INSTRUCAO =
  "Você escreve frases motivacionais curtas em português do Brasil, " +
  "com no máximo 20 palavras, sem aspas, sem emojis e sem explicações. " +
  "Responda somente com a frase.";

/** Remove aspas, espaços extras e quebras de linha que o modelo possa devolver. */
export function limparFrase(bruta: string): string {
  return bruta
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^["'“”‘’]+|["'“”‘’]+$/g, "")
    .trim();
}

export interface OpcoesGroq {
  apiKey: string;
  modelo?: string;
  anterior?: string;
  fetchFn?: typeof fetch;
}

/** Pede uma frase motivacional à API do Groq. Lança erro em caso de falha. */
export async function gerarFraseGroq(opcoes: OpcoesGroq): Promise<string> {
  const fetchFn = opcoes.fetchFn ?? fetch;
  const pedido = opcoes.anterior
    ? `Crie uma frase diferente de: "${opcoes.anterior}"`
    : "Crie uma frase motivacional.";

  const resposta = await fetchFn(GROQ_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${opcoes.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: opcoes.modelo ?? MODELO_PADRAO,
      messages: [
        { role: "system", content: INSTRUCAO },
        { role: "user", content: pedido },
      ],
      temperature: 1,
      max_completion_tokens: 300,
    }),
  });

  if (!resposta.ok) {
    throw new Error(`Groq respondeu com status ${resposta.status}`);
  }

  const dados = (await resposta.json()) as {
    choices?: { message?: { content?: string | null } }[];
  };
  const conteudo = dados.choices?.[0]?.message?.content;
  const frase = limparFrase(conteudo ?? "");
  if (!frase) {
    throw new Error("Groq devolveu uma resposta vazia");
  }
  return frase;
}
