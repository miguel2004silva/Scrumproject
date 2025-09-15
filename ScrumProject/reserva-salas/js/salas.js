const STORAGE_KEY = 'salasReserva';

// Exporta o array de salas (sempre o mesmo objeto)
export const salas = [];

function carregarSalas() {
  const dados = localStorage.getItem(STORAGE_KEY);
  if (dados) {
    const salasSalvas = JSON.parse(dados);
    salas.length = 0;
    salas.push(...salasSalvas);
  } else {
    salas.length = 0;
    salas.push(
      { id: 1, nome: "Sala A", capacidade: 10, status: "livre", horario: "" },
      { id: 2, nome: "Sala B", capacidade: 20, status: "livre", horario: "" },
      { id: 3, nome: "Sala C", capacidade: 8, status: "livre", horario: "" }
    );
    salvarSalas();
  }
}

function salvarSalas() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(salas));
}

export function atualizarStatusSala(id, status, horario = "") {
  const sala = salas.find(s => s.id === id);
  if (sala) {
    sala.status = status;
    sala.horario = horario;
    salvarSalas();
  }
}

carregarSalas();
