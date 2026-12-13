/**
 * Cursos e treinamentos — Área comercial independente
 *
 * OBSERVAÇÃO: Não confunda certificados possuídos com cursos ministrados.
 * Não invente cursos, preços, turmas ou inscrições.
 * Esta estrutura está preparada para receber informações administrativas editáveis.
 * Nenhuma oferta fictícia é publicada.
 */

const CURSOS = [
  {
    id: 'curso-exemplo-estrutura',
    nome: 'Exemplo — Estrutura de curso',
    descricao: 'Este é um item de exemplo administrativo. Substitua por um curso real.',
    conteudoProgramatico: 'Não definido.',
    publicoAlvo: 'Não definido.',
    cargaHoraria: 'Não definido.',
    modalidade: 'Não definido.',
    prerequisitos: 'Não definido.',
    valor: null, // ex: 'R$ 0,00' ou null para gratuito
    inscricao: null, // link de inscrição ou contato, quando disponível
    destaque: false,
  },
];

/**
 * Renderiza os cursos na grade #cursos-grid
 */
function renderizarCursos() {
  const grid = document.getElementById('cursos-grid');
  if (!grid) return;

  if (!CURSOS || CURSOS.length === 0) {
    grid.innerHTML = `
      <div class="curso-card">
        <p style="color: var(--color-text-muted); text-align: center;">
          Nenhum curso cadastrado ainda. Adicione os dados em <code>cursos.js</code>.
        </p>
      </div>
    `;
    return;
  }

  grid.innerHTML = CURSOS.map(c => `
    <article class="curso-card reveal">
      <h3>${c.nome}</h3>
      <p>${c.descricao}</p>
      <div class="curso-meta">
        <div class="curso-meta-item"><strong>Conteúdo programático:</strong> ${c.conteudoProgramatico}</div>
        <div class="curso-meta-item"><strong>Público-alvo:</strong> ${c.publicoAlvo}</div>
        <div class="curso-meta-item"><strong>Carga horária:</strong> ${c.cargaHoraria}</div>
        <div class="curso-meta-item"><strong>Modalidade:</strong> ${c.modalidade}</div>
        <div class="curso-meta-item"><strong>Pré-requisitos:</strong> ${c.prerequisitos}</div>
        ${c.valor ? `<div class="curso-meta-item"><strong>Valor:</strong> ${c.valor}</div>` : ''}
        ${c.inscricao ? `<div class="curso-meta-item"><strong>Inscrição/contato:</strong> <a href="${c.inscricao}" target="_blank" rel="noopener">${c.inscricao}</a></div>` : ''}
      </div>
    </article>
  `).join('');

  document.querySelectorAll('#cursos-grid .reveal').forEach(el => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    observer.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', renderizarCursos);
