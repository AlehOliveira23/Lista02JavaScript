// Exercício 13 - Aposentadoria por Idade e Sexo
let idade13 = parseInt(prompt("Digite a idade da pessoa:"));
let sexo = prompt("Digite o sexo (M ou F):").toUpperCase();
if (isNaN(idade13) || (sexo !== 'M' && sexo !== 'F')) {
  alert("📊 ANÁLISE DE DADOS\n\n❌ Entrada inválida.");
} else {
  let pode = (sexo === 'M' && idade13 >=65) || (sexo === 'F' && idade13 >=60);
  alert("📊 ANÁLISE DE DADOS\n\n📌 Idade: " + idade13 + "\n👤 Sexo: " + sexo + "\n✅ Pode se aposentar? " + (pode ? "SIM" : "NÃO"));
}
