import { salas } from './salas.js';
import { reservarSala, cancelarReserva } from './reserva.js';

const listaSalas = document.getElementById('lista-salas');
const filtroCapacidade = document.getElementById('filtroCapacidade');
const formReserva = document.getElementById('form-reserva');
const reservaForm = document.getElementById('reserva-form');
const salaIdInput = document.getElementById('sala-id');
const confirmacao = document.getElementById('confirmacao');
const mensagemConfirmacao = document.getElementById('mensagem-confirmacao');

function renderSalas(salasExibir) {
  listaSalas.innerHTML = '';
  salasExibir.forEach(sala => {
    const salaDiv = document.createElement('div');
    salaDiv.className = 'sala';

    salaDiv.classList.toggle('ocupada', sala.status === 'ocupada');

    salaDiv.innerHTML = `
      <h5>${sala.nome}</h5>
      <p><strong>Capacidade:</strong> ${sala.capacidade}</p>
      <p><strong>Status:</strong> ${sala.status === 'livre' ? 'Livre' : 'Ocupada'}</p>
      <p><strong>Horário:</strong> ${sala.horario || '-'}</p>
      ${
        sala.status === 'livre'
          ? `<button class="btn btn-outline-success" data-id="${sala.id}">Reservar</button>`
          : `<button class="btn btn-outline-danger" data-id="${sala.id}">Cancelar Reserva</button>`
      }
    `;

    listaSalas.appendChild(salaDiv);
  });

  listaSalas.querySelectorAll('button').forEach(btn => {
    if (btn.classList.contains('btn-outline-success')) {
      btn.onclick = () => abrirFormulario(Number(btn.dataset.id));
    } else {
      btn.onclick = () => {
        cancelar(Number(btn.dataset.id));
      };
    }
  });
}

window.abrirFormulario = function(id) {
  salaIdInput.value = id;
  formReserva.classList.remove('hidden');
  confirmacao.classList.add('hidden');
}

reservaForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const id = parseInt(salaIdInput.value);
  const data = document.getElementById('data').value;
  const horario = document.getElementById('horario').value;
  const motivo = document.getElementById('motivo').value;

  // Verificação de data/hora
  const dataAtual = new Date();
  const dataSelecionada = new Date(`${data}T${horario}`);

  if (dataSelecionada <= dataAtual) {
    alert("A data e hora selecionadas devem ser futuras.");
    return;
  }

  const resultado = reservarSala(id, data, horario, motivo);

  if (resultado.sucesso) {
    formReserva.classList.add('hidden');
    mensagemConfirmacao.textContent = resultado.mensagem;
    confirmacao.classList.remove('hidden');
    renderSalas(salas);
  } else {
    alert(resultado.erro);
  }
});


window.cancelar = function(id) {
  cancelarReserva(id);
  alert("Reserva cancelada com sucesso.");
  renderSalas(salas);
  confirmacao.classList.add('hidden');
  formReserva.classList.add('hidden');
};

filtroCapacidade.addEventListener('input', () => {
  const capacidade = parseInt(filtroCapacidade.value);
  const filtradas = isNaN(capacidade)
    ? salas
    : salas.filter(s => s.capacidade >= capacidade);
  renderSalas(filtradas);
});

document.addEventListener('DOMContentLoaded', () => {
  renderSalas(salas);
});
