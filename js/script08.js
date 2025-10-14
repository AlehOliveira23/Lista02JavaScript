// Exercício 08 - Bônus Salarial
let salario = parseFloat(prompt("Digite o salário do funcionário (R$):"));
if (isNaN(salario) || salario < 0) {
  alert("💼 CÁLCULO\n\n❌ Salário inválido.");
} else {
  let bonus = salario > 2000 ? salario * 0.10 : salario * 0.05;
  alert("💼 CÁLCULO\n\n📌 Salário: R$ " + salario.toFixed(2) + "\n🎁 Bônus: R$ " + bonus.toFixed(2));
}
