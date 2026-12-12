import { test } from "node:test";
import assert from "node:assert/strict";
import { gerarFraseGroq, limparFrase } from "../src/groq";

test("limparFrase remove aspas e espaços extras", () => {
  assert.equal(limparFrase('  "Vá em frente.\n"  '), "Vá em frente.");
  assert.equal(limparFrase("“Acredite  em você.”"), "Acredite em você.");
});

test("gerarFraseGroq envia a chave e devolve a frase do modelo", async () => {
  let url = "";
  let headers: Record<string, string> = {};
  const fakeFetch = (async (u: string, init: RequestInit) => {
    url = u;
    headers = init.headers as Record<string, string>;
    return new Response(
      JSON.stringify({ choices: [{ message: { content: '"Siga em frente."' } }] }),
      { status: 200 },
    );
  }) as typeof fetch;

  const frase = await gerarFraseGroq({ apiKey: "chave-teste", fetchFn: fakeFetch });
  assert.equal(frase, "Siga em frente.");
  assert.match(url, /api\.groq\.com/);
  assert.equal(headers.Authorization, "Bearer chave-teste");
});

test("gerarFraseGroq lança erro quando a API responde com falha", async () => {
  const fakeFetch = (async () => new Response("nope", { status: 401 })) as typeof fetch;
  await assert.rejects(gerarFraseGroq({ apiKey: "x", fetchFn: fakeFetch }), /401/);
});

test("gerarFraseGroq lança erro com resposta vazia", async () => {
  const fakeFetch = (async () =>
    new Response(JSON.stringify({ choices: [{ message: { content: "  " } }] }), {
      status: 200,
    })) as typeof fetch;
  await assert.rejects(gerarFraseGroq({ apiKey: "x", fetchFn: fakeFetch }), /vazia/);
});
