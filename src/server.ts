import { createServer, IncomingMessage, ServerResponse } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { gerarFrase } from "./generator";
import { gerarFraseGroq, MODELO_PADRAO } from "./groq";

const PORT = Number(process.env.PORT ?? 3000);
// trim() remove espaços e quebras de linha que podem vir ao colar a chave.
const GROQ_API_KEY = (process.env.GROQ_API_KEY ?? "").trim();
const GROQ_MODELO = process.env.GROQ_MODEL ?? MODELO_PADRAO;
// Compilado em dist/src/, então public/ fica dois níveis acima.
const PUBLIC_DIR = path.resolve(__dirname, "..", "..", "public");

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
};

let ultimaFrase: string | undefined;

function enviarJson(res: ServerResponse, status: number, corpo: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(corpo));
}

async function servirArquivo(res: ServerResponse, urlPath: string): Promise<void> {
  const relativo = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  const caminho = path.resolve(PUBLIC_DIR, relativo);

  // Impede acesso a arquivos fora da pasta public/.
  if (!caminho.startsWith(PUBLIC_DIR + path.sep)) {
    enviarJson(res, 403, { erro: "Acesso negado." });
    return;
  }

  try {
    const conteudo = await readFile(caminho);
    const tipo = MIME[path.extname(caminho)] ?? "application/octet-stream";
    res.writeHead(200, { "Content-Type": tipo });
    res.end(conteudo);
  } catch {
    enviarJson(res, 404, { erro: "Arquivo não encontrado." });
  }
}

/** Usa o Groq quando há chave configurada; se falhar, cai no gerador local. */
async function responderFrase(res: ServerResponse): Promise<void> {
  if (GROQ_API_KEY) {
    try {
      const frase = await gerarFraseGroq({
        apiKey: GROQ_API_KEY,
        modelo: GROQ_MODELO,
        anterior: ultimaFrase,
      });
      ultimaFrase = frase;
      enviarJson(res, 200, { frase, fonte: "groq" });
      return;
    } catch (erro) {
      console.error("Falha no Groq, usando gerador local:", erro);
    }
  }

  ultimaFrase = gerarFrase(Math.random, ultimaFrase);
  enviarJson(res, 200, { frase: ultimaFrase, fonte: "local" });
}

const servidor = createServer((req: IncomingMessage, res: ServerResponse) => {
  const url = new URL(req.url ?? "/", `http://localhost:${PORT}`);

  if (req.method !== "GET") {
    enviarJson(res, 405, { erro: "Método não permitido." });
    return;
  }

  if (url.pathname === "/api/frase") {
    void responderFrase(res);
    return;
  }

  void servirArquivo(res, url.pathname);
});

servidor.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
