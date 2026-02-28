// --- Conversor de Medidas de Fábrica ---

const mlPorLitro = 1000;

function converterMlParaLitro(quantidadeMl) {
  const resultado = quantidadeMl / mlPorLitro;
  return resultado;
}

function converterLitroParaMl(quantidadeLitros) {
  const resultado = quantidadeLitros * mlPorLitro;
  return resultado;
}

const producaoDia = {
  lote1: 0 , // ml
  lote2: 0 , // litros
};

const calculoLote1 = converterMlParaLitro(producaoDia.lote1);
const calculoLote2 = converterLitroParaMl(producaoDia.lote2);

console.log("--- Relatório de Produção ---");
console.log("Lote 1 (5000ml em Litros): " + calculoLote1 + "L");
console.log("Lote 2 (2L em Mililitros): " + calculoLote2 + "ml");

const estoqueBaixo = true;

if ((producaoDia.lote1 == 0 && producaoDia.lote2 == 0)) {
  console.log("Atenção: Estoque zerado!");
}
