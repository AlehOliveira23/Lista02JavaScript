// Exercício 14 - IMC e Classificação
let peso = parseFloat(prompt("Digite o peso da pessoa (kg):"));
let altura = parseFloat(prompt("Digite a altura da pessoa (m):"));
if (isNaN(peso) || isNaN(altura) || altura <= 0) {
  alert("📏 CÁLCULO\n\n❌ Entrada inválida.");
} else {
  let imc = peso / (altura * altura);
  let cls = "";
  if (imc < 18.5) cls = "Abaixo do peso";
  else if (imc < 25) cls = "Peso normal";
  else if (imc < 30) cls = "Sobrepeso";
  else cls = "Obesidade";
  alert("📏 CÁLCULO\n\n📊 IMC: " + imc.toFixed(2) + "\n📂 Classificação: " + cls);
}
