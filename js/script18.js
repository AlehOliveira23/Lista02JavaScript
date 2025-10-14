// Exercício 18 - Saudação por Turno
let nome18 = prompt("Digite o nome do aluno:");
let turno = prompt("Digite o turno (M - Matutino ou V - Vespertino):").toUpperCase();
if (!nome18) {
  alert("💬 INFORMAÇÃO\n\n❌ Nome inválido.");
} else if (turno === 'M') {
  alert("💬 INFORMAÇÃO\n\n☀️ Bom dia, " + nome18 + "!");
} else if (turno === 'V') {
  alert("💬 INFORMAÇÃO\n\n🌇 Boa tarde, " + nome18 + "!");
} else {
  alert("💬 INFORMAÇÃO\n\n❌ Turno inválido.");
}
