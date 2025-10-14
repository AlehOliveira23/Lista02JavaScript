// Exercício 07 - Par ou Ímpar
let num = parseInt(prompt("Digite um número inteiro:"));
if (isNaN(num)) {
  alert("📊 ANÁLISE DE DADOS\n\n❌ Entrada inválida.");
} else {
  let tipo = (num % 2 === 0) ? "PAR" : "ÍMPAR";
  alert("📊 ANÁLISE DE DADOS\n\n🔢 Número: " + num + "\n✅ Resultado: " + tipo);
}
