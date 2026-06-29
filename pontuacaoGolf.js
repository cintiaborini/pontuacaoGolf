//Objetivo: Construir um tradutor de pontuação de golf. Cada buraco tem um "par", que sugnifica um número médio de "strokes" que um golfista espera dar para encaçapar a bola no buraco e completar a jogada. Dependendo da distância acima ou abaixo de par que seu número de strokes estiver, há diferentes apelidos.

const names = ["Hole-in-one!", "Eagle", "Birdie", "Par", "Bogey", "Double Bogey", "Go Home!"];

function golfScore(par, strokes) {
  if (strokes === 1) {
    return "Hole-in-one!";
  } else if (strokes <= (par - 2)) {
    return "Eagle";
  } else if (strokes === (par - 1)) {
    return "Birdie";
  } else if (strokes === par) {
    return "Par";
  } else if (strokes === (par + 1)) {
    return "Bogey";
  } else if (strokes === (par + 2)) {
    return "Double Bogey";
  } else if (strokes >= (par + 3)) {
    return "Go Home!";
  }
}
