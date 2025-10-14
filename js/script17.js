// Exercício 17 - Quantidade de Salários Mínimos
let salarioMin = parseFloat(prompt("Digite o valor do salário mínimo (R$):"));
let salarioFunc = parseFloat(prompt("Digite o salário do funcionário (R$):"));
if (isNaN(salarioMin) || isNaN(salarioFunc) || salarioMin <= 0) {
  alert("💼 INFORMAÇÃO\n\n❌ Entrada inválida.");
} else {
  let qtd = salarioFunc / salarioMin;
  alert("💼 INFORMAÇÃO\n\n📌 Salário do funcionário: R$ " + salarioFunc.toFixed(2) + "\n📌 Salário mínimo: R$ " + salarioMin.toFixed(2) + "\n➡️ Recebe: " + qtd.toFixed(2) + " salários mínimos.");
}
