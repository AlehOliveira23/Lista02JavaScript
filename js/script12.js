// Exercício 12 - Valor Total por Código
let codigo = parseInt(prompt("Digite o código do produto (1,2 ou 3):"));
let quantidade = parseInt(prompt("Digite a quantidade comprada:"));
let preco = 0;
switch(codigo) {
  case 1: preco = 10; break;
  case 2: preco = 15; break;
  case 3: preco = 20; break;
  default: alert("🛒 INFORMAÇÃO\n\n❌ Código inválido!"); preco = 0;
}
if (preco > 0) {
  let total = preco * quantidade;
  alert("🛒 INFORMAÇÃO\n\n📦 Código: " + codigo + "\n🔢 Quantidade: " + quantidade + "\n💲 Total: R$ " + total.toFixed(2));
}
