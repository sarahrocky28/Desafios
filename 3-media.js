// --- Sistema de média de alunos ---
// O objetivo deste código é calcular a média de um aluno com base em suas notas e determinar se ele foi aprovado ou reprovado. Identifique os erros presentes no código e corrija-os para que o sistema funcione corretamente.

const nomeAluno = "Mariana";
const nota1 = 8;
const nota2 = 5;


//Troquei a saída para return
function calcularMedia() {
  return (nota1 + nota2) / 2;
}
//Também adicionei o conts media para "chamar" a função.
//Também coloquei let status para criar uma variável válida para as informações abaixo.
const media = calcularMedia();
let status;

if (media >= 7) {
  status = "Aprovado";
} else  {
  status = "Reprovado";
}

//Troquei status por resultado.
console.log("O(A) aluno(a) " + nomeAluno + " está: " + status);
