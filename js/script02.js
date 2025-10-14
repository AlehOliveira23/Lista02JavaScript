// Exercício 02 - Pessoa Mais Velha
let nome1 = prompt("Digite o nome da primeira pessoa:");
let idade1 = parseInt(prompt("Digite a idade de " + nome1 + ":"));
let nome2 = prompt("Digite o nome da segunda pessoa:");
let idade2 = parseInt(prompt("Digite a idade de " + nome2 + ":"));
if (isNaN(idade1) || isNaN(idade2)) {
  alert("📊 ANÁLISE DE DADOS\n\n❌ Idades inválidas. Digite números inteiros.");
} else if (idade1 > idade2) {
  alert("📊 ANÁLISE DE DADOS\n\n✅ " + nome1 + " é mais velho(a).\nIdade: " + idade1 + " anos.");
} else if (idade2 > idade1) {
  alert("📊 ANÁLISE DE DADOS\n\n✅ " + nome2 + " é mais velho(a).\nIdade: " + idade2 + " anos.");
} else {
  alert("📊 ANÁLISE DE DADOS\n\n⚠️ " + nome1 + " e " + nome2 + " têm a mesma idade: " + idade1 + " anos.");
}
