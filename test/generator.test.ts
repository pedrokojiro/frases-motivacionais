import { test } from "node:test";
import assert from "node:assert/strict";
import { FRASES, gerarFrase } from "../src/generator";

test("retorna uma frase que pertence à lista", () => {
  const frase = gerarFrase(() => 0.5);
  assert.ok(FRASES.includes(frase));
});

test("usa o gerador aleatório para escolher a frase", () => {
  assert.equal(gerarFrase(() => 0, undefined, ["a", "b", "c"]), "a");
  assert.equal(gerarFrase(() => 0.99, undefined, ["a", "b", "c"]), "c");
});

test("não repete a frase anterior", () => {
  const lista = ["a", "b", "c"];
  for (let i = 0; i < 100; i++) {
    const frase = gerarFrase(Math.random, "a", lista);
    assert.notEqual(frase, "a");
  }
});

test("com uma única frase, retorna a própria frase mesmo sendo a anterior", () => {
  assert.equal(gerarFrase(() => 0.3, "a", ["a"]), "a");
});

test("protege contra random() retornando 1", () => {
  assert.equal(gerarFrase(() => 1, undefined, ["a", "b"]), "b");
});

test("lança erro com lista vazia", () => {
  assert.throws(() => gerarFrase(() => 0, undefined, []));
});
