// Exercício 05 - Maior Número
let a = parseInt(prompt("Digite o primeiro número inteiro:"));
let b = parseInt(prompt("Digite o segundo número inteiro:"));
if (isNaN(a) || isNaN(b)) {
  alert("📊 ANÁLISE DE DADOS\n\n❌ Entrada inválida.");
} else if (a > b) {
  alert("📊 ANÁLISE DE DADOS\n\n✅ O maior número é: " + a);
} else if (b > a) {
  alert("📊 ANÁLISE DE DADOS\n\n✅ O maior número é: " + b);
} else {
  alert("📊 ANÁLISE DE DADOS\n\n⚠️ Os dois números são iguais: " + a);
}
