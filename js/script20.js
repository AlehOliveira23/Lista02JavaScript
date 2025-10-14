// Exercício 20 - Média Aritmética e Situação
let a1 = parseFloat(prompt("Digite o primeiro número:"));
let a2 = parseFloat(prompt("Digite o segundo número:"));
let a3 = parseFloat(prompt("Digite o terceiro número:"));
if (isNaN(a1) || isNaN(a2) || isNaN(a3)) {
  alert("📏 CÁLCULO\n\n❌ Entrada inválida.");
} else {
  let media = (a1 + a2 + a3) / 3;
  let sit = media >= 7 ? "APROVADO" : "REPROVADO";
  alert("📏 CÁLCULO\n\n📊 Média: " + media.toFixed(2) + "\n✅ Situação: " + sit);
}
