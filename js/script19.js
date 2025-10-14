// Exercício 19 - Direito ao Voto
let idade19 = parseInt(prompt("Digite a idade da pessoa:"));
if (isNaN(idade19) || idade19 < 0) {
  alert("📊 INFORMAÇÃO\n\n❌ Idade inválida.");
} else {
  let msg = "";
  if (idade19 >= 18 && idade19 <= 70) msg = "VOTO OBRIGATÓRIO";
  else if ((idade19 >= 16 && idade19 < 18) || idade19 > 70) msg = "VOTO FACULTATIVO";
  else msg = "NÃO PODE VOTAR";
  alert("📊 INFORMAÇÃO\n\n📅 Idade: " + idade19 + "\n➡️ " + msg);
}
