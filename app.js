import { Grafo } from './grafo.js';

document.addEventListener('DOMContentLoaded', () => {
  const producao = new Grafo();

  // === Etapas ajustadas ===
  producao.adicionarEtapa('Recepção de Matéria-Prima');
  producao.adicionarEtapa('Armazenagem');
  producao.adicionarEtapa('Montagem');
  producao.adicionarEtapa('Pintura');
  producao.adicionarEtapa('Controle de Qualidade');
  producao.adicionarEtapa('Embalagem');
  producao.adicionarEtapa('Expedição');

  // === Fluxos ===
  producao.adicionarFluxo('Recepção de Matéria-Prima', 'Armazenagem');
  producao.adicionarFluxo('Armazenagem', 'Montagem');
  producao.adicionarFluxo('Montagem', 'Pintura');
  producao.adicionarFluxo('Pintura', 'Controle de Qualidade');
  producao.adicionarFluxo('Controle de Qualidade', 'Embalagem');
  producao.adicionarFluxo('Embalagem', 'Expedição');

  // === Renderizar no HTML ===
  const container = document.getElementById('rede');

  if (!container) {
    console.error('Elemento #rede não encontrado no HTML!');
    return;
  }

  for (const etapa in producao.adj) {
    const grauEntrada = producao.grau(etapa); // número de etapas que chegam aqui
    const proximasEtapas = producao.adj[etapa].length > 0
      ? producao.adj[etapa].join(', ')
      : 'Fim do processo';

    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
      <div class="card-header">
        <img src="https://api.dicebear.com/7.x/icons/svg?seed=${encodeURIComponent(etapa)}" alt="${etapa}">
        <strong>${etapa}</strong>
      </div>
      <div class="card-body">
        <p><b>Etapas anteriores:</b> ${grauEntrada}</p>
        <p><b>Próximas etapas:</b> ${proximasEtapas}</p>
      </div>
    `;

    container.appendChild(card);
  }
});
