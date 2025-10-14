// Exercício 03 - Positivo, Negativo ou Zero
let numero = parseFloat(prompt("Digite um número:"));
if (isNaN(numero)) {
  alert("📊 ANÁLISE DE DADOS\n\n❌ Entrada inválida.");
} else if (numero > 0) {
  alert("📊 ANÁLISE DE DADOS\n\n✅ O número é POSITIVO.\nValor: " + numero);
} else if (numero < 0) {
  alert("📊 ANÁLISE DE DADOS\n\n⚠️ O número é NEGATIVO.\nValor: " + numero);
} else {
  alert("📊 ANÁLISE DE DADOS\n\nℹ️ O valor é ZERO.");
}
