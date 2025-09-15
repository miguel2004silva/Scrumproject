import { atualizarStatusSala } from './salas.js';

export function reservarSala(id, data, horario, motivo) {
  if (!data || !horario || !motivo) {
    return { sucesso: false, erro: "Preencha todos os campos." };
  }

  atualizarStatusSala(id, 'ocupada', `${data} ${horario}`);

  return {
    sucesso: true,
    mensagem: `Sala reservada com sucesso para o dia ${data} às ${horario}. Motivo: ${motivo}`
  };
}

export function cancelarReserva(id) {
  atualizarStatusSala(id, 'livre', '');
}
