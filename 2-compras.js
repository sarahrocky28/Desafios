// --- Sistema de compras ---
// O objetivo deste código é simular um sistema de compras simples, onde o usuário pode aplicar um desconto em um produto e atualizar o estoque. Identifique os erros presentes no código e corrija-os para que o sistema funcione corretamente.


//As pontuações estavam incorretas e o preco estava entre aspas e com vírgula em vez de ponto. Tirei as aspas e substitui a vígula por ponto.
const produto = {
  nome: "Teclado Gamer",
  preco: 150.00 ,
  estoque: 10 ,
};

//A equação do código estava errada. precisava de parentêses para isolar a equação que precisa ser resolvida primeira.
// Além disso, como o valor é em porcentagem, foi necessário escrever em decimal.
function aplicarDesconto(valor) {
  return valor - (valor * 0.2);
}

//Precisava colocar a especificação de onde ia ser aplicado o desconto. Adicionei a palavra "produto" antes da palavra preço.
const precoFinal = aplicarDesconto(produto.preco);

//Precisava arrumar como o 1 era colocado, pois ele não calcula palavras, só números
produto.estoque = produto.estoque - 1;

console.log("Produto: " + produto.nome);
console.log("Preço com desconto: " + precoFinal);
console.log("Estoque atual: " + produto.estoque);
