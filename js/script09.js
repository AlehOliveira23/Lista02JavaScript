// Exercício 09 - Dias do Mês
let mes = prompt("Digite o nome do mês:").toLowerCase();
let dias = 0;
switch(mes) {
  case "janeiro": case "março": case "maio": case "julho": case "agosto": case "outubro": case "dezembro": dias = 31; break;
  case "abril": case "junho": case "setembro": case "novembro": dias = 30; break;
  case "fevereiro": dias = 28; break;
  default: alert("📅 INFORMAÇÃO\n\n❌ Mês inválido!"); dias = 0;
}
if (dias > 0) alert("📅 INFORMAÇÃO\n\n📌 Mês: " + mes.charAt(0).toUpperCase() + mes.slice(1) + "\n🗓️ Dias: " + dias);
