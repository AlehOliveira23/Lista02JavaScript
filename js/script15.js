// Exercício 15 - Situação do Aluno pela Nota
let nome15 = prompt("Digite o nome do aluno:");
let nota15 = parseFloat(prompt("Digite a nota do aluno:"));
if (isNaN(nota15)) {
  alert("📚 INFORMAÇÃO\n\n❌ Nota inválida.");
} else {
  let sit = nota15 >= 7 ? "APROVADO" : "EM RECUPERAÇÃO";
  alert("📚 INFORMAÇÃO\n\n📌 Aluno: " + nome15 + "\n📊 Nota: " + nota15.toFixed(2) + "\n✅ Situação: " + sit);
}
