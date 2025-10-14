// Exercício 11 - Situação por Faltas
let faltas = parseInt(prompt("Digite o número de faltas do aluno:"));
if (isNaN(faltas) || faltas < 0) {
  alert("📚 INFORMAÇÃO\n\n❌ Número de faltas inválido.");
} else if (faltas > 15) {
  alert("📚 INFORMAÇÃO\n\n❌ Reprovado por falta.\nFaltas: " + faltas);
} else {
  alert("📚 INFORMAÇÃO\n\n✅ Situação normal.\nFaltas: " + faltas);
}
