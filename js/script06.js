// Exercício 06 - Média de três notas (aprovado/reprovado)
let n1 = parseFloat(prompt("Digite a primeira nota:"));
let n2 = parseFloat(prompt("Digite a segunda nota:"));
let n3 = parseFloat(prompt("Digite a terceira nota:"));

if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
  alert("📏 CÁLCULO\n\n❌ Notas inválidas.");
} else {
  let media = (n1 + n2 + n3) / 3;
  let situ = media >= 7 ? "APROVADO" : "REPROVADO";
  let emoji = media >= 7 ? "✅" : "❌";

  alert(
    "📏 CÁLCULO\n\n📊 Média: " +
      media.toFixed(2) +
      "\n" +
      emoji +
      " Situação: " +
      situ
  );
}
