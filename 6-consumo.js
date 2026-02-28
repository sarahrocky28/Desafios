// --- Calculadora de Consumo de Combustível ---

//O valor do diesel estava entre aspas. Tirei elas.
const precos = {
  gasolina: 5.8,
  alcool: 3.9,
  diesel: 6.20,
};

function calcularGasto(distancia, consumoKml, tipoCombustivel) {
  let precoUnitario = tipoCombustivel;

  let litrosNecessarios = distancia / consumoKml;
  let custoTotal = litrosNecessarios * precoUnitario;

  return custoTotal;
}

//A distancia estava entre aspas. Tirei elas.
const viagem = {
  destino: "Litoral",
  distancia: 200,
  veiculo: "Corsa",
};

const resultadoGasolina = calcularGasto(viagem.distancia, 10, precos.gasolina);

//Aqui faltava um console.log para informar qual era o valor do álcool. Sem esse resultado, não era possível saber se o álcool realmente estava compensando.
//Adiocionei o console.log e troquei o final de preços.diesel para preços.álcool
console.log("Viagem para: " + viagem.destino);
console.log("Custo estimado no Diesel: R$ " + calcularGasto(200, 15, precos.diesel));
console.log("Custo estimado na Gasolina: R$ " + resultadoGasolina);
console.log("Custo estimado no álcool: R$ " + calcularGasto(200, 15, precos.alcool));

//A mensagem foi criada com o const dentro do bloco if, o que faz ela existir só ali.
//Tirei o const antes de mensagem e coloquei um let do lado de fora do bloco para ser válidado.
let mensagem = "";

if (precos.alcool < 4) {
   mensagem = "O álcool está compensando!";
}

console.log(mensagem);
