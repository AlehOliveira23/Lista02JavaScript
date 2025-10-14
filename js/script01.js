// Exercício 01 - Maior ou Menor de Idade
let idade = parseInt(prompt("Digite a idade da pessoa:"));
if (isNaN(idade)) {
  alert("📊 ANÁLISE DE DADOS\n\n❌ Entrada inválida. Por favor, digite um número inteiro para a idade.");
} else if (idade >= 18) {
  alert("📊 ANÁLISE DE DADOS\n\n✅ MAIOR DE IDADE\n📅 Idade informada: " + idade + " anos.");
} else {
  alert("📊 ANÁLISE DE DADOS\n\n⚠️ MENOR DE IDADE\n📅 Idade informada: " + idade + " anos.");
}
