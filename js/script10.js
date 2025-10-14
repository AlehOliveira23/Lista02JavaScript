// Exercício 10 - Ordem Crescente
let x1 = parseInt(prompt("Digite o primeiro número:"));
let x2 = parseInt(prompt("Digite o segundo número:"));
let x3 = parseInt(prompt("Digite o terceiro número:"));
if (isNaN(x1) || isNaN(x2) || isNaN(x3)) {
  alert("📊 ANÁLISE DE DADOS\n\n❌ Entrada inválida.");
} else {
  let arr = [x1, x2, x3];
  arr.sort(function(a,b){return a-b;});
  alert("📊 ANÁLISE DE DADOS\n\n🔢 Ordem crescente: " + arr.join(", "));
}
