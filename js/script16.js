// Exercício 16 - Preço das Maçãs
let qtd = parseInt(prompt("Digite o número de maçãs compradas:"));
if (isNaN(qtd) || qtd < 0) {
  alert("🛒 INFORMAÇÃO\n\n❌ Quantidade inválida.");
} else {
  let preco = qtd >= 12 ? 0.40 : 0.50;
  let total = qtd * preco;
  alert("🛒 INFORMAÇÃO\n\n🔢 Quantidade: " + qtd + "\n💲 Preço unitário: R$ " + preco.toFixed(2) + "\n💰 Total: R$ " + total.toFixed(2));
}
