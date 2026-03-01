// --- Conversor de Moedas ---
//  O objetivo deste código é simular um conversor de moedas simples, onde o usuário pode converter um valor em dólares para reais usando uma taxa de câmbio fixa. Identifique os erros presentes no código e corrija-os para que o conversor funcione corretamente.

//Tirei as aspas e troquei a virgula por ponto.
const taxaDolar = 5.50 ;

function converterParaReal(valorDolar) {
  let resultado = valorDolar * taxaDolar;
  return resultado;
}

//console.log("O valor convertido é de : R$ " + resultado);*Coloquei esse console.log apenas como comentado.
//Tirei as aspas e troquei o ponto e vírgula.
//Troquei de "true" para "sim"
const transacao = {
  usuario: "Carlos",
  valor: 100.00 ,
  concluida: "sim",
};

//Aqui coloquei transacao.valor para especificar o que precisava ser convertido.
//Também adicionei um let resultado para criar uma variável.
const valorFinal = converterParaReal(transacao.valor);
let resultado;
if (transacao.concluida == "sim") {
  console.log("O valor convertido para " + transacao.usuario + " é: " + valorFinal);
}
if (transacao.concluida == "não") {
  console.log("Erro no processamento.");
}
