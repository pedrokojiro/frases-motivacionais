export const FRASES: readonly string[] = [
  "Você é mais forte do que imagina.",
  "Cada passo pequeno ainda é um passo à frente.",
  "Hoje é um ótimo dia para começar de novo.",
  "Seus limites são construídos por você, e você também pode derrubá-los.",
  "Acredite no seu processo e não desista antes do resultado.",
  "O esforço de hoje é o orgulho de amanhã.",
  "Não espere a motivação: a disciplina leva você até lá.",
  "Erros são aprendizado disfarçado. Siga em frente.",
  "Você já superou desafios difíceis antes, e vai superar este também.",
  "Sonhe grande, comece pequeno, mas comece agora.",
];

export type RandomFn = () => number;

/**
 * Gera uma frase motivacional aleatória.
 * Se `anterior` for informada, a frase retornada é sempre diferente dela
 * (quando a lista tem mais de uma frase).
 */
export function gerarFrase(
  random: RandomFn = Math.random,
  anterior?: string,
  frases: readonly string[] = FRASES,
): string {
  if (frases.length === 0) {
    throw new Error("A lista de frases não pode estar vazia.");
  }

  const candidatas =
    anterior !== undefined && frases.length > 1
      ? frases.filter((f) => f !== anterior)
      : frases;

  const indice = Math.floor(random() * candidatas.length);
  // Protege contra random() retornando exatamente 1.
  return candidatas[Math.min(indice, candidatas.length - 1)];
}
