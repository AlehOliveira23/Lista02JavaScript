// Exercício 04 - Faixa Etária
let idade04 = parseInt(prompt("Digite a idade da pessoa:"));
if (isNaN(idade04) || idade04 < 0) {
  alert("📊 ANÁLISE DE DADOS\n\n❌ Idade inválida.");
} else {
  let faixa = "";
  if (idade04 <= 12) faixa = "Criança";
  else if (idade04 <= 17) faixa = "Adolescente";
  else if (idade04 <= 59) faixa = "Adulto";
  else faixa = "Idoso";
  alert("📊 ANÁLISE DE DADOS\n\n📋 Faixa etária: " + faixa + "\n📅 Idade: " + idade04 + " anos.");
}
