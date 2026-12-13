/**
 * Projetos — Mateus Filipe Marreiros Cordão
 *
 * OBSERVAÇÃO: Não invente projetos nem resultados.
 * Preencha este array somente com projetos reais dos quais você participou.
 * Cada objeto representa um projeto. Os campos 'imagem' e 'github' são opcionais.
 *
 * Status: 'concluido' | 'em-desenvolvimento' | 'estudo'
 * Categorias: 'desenvolvimento' | 'ia' | 'automacao' | 'ciberseguranca' | 'investigacao-digital'
 */

const PROJETOS = [
  {
    id: 'exemplo-estudo-pessoal',
    nome: 'Exemplo — Estrutura de projeto',
    descricao: 'Este é um item de exemplo administrativo. Substitua por um projeto real.',
    problema: 'Não definido.',
    solucao: 'Não definido.',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
    arquitetura: 'Não definido.',
    participacao: 'Não definido.',
    resultados: 'Não definido.',
    imagem: 'assets/images/projetos/placeholder.svg', // caminho para assets/images/projetos/nomedoarquivo.jpg
    github: null, // URL do repositório GitHub, quando disponível
    status: 'estudo',
    categoria: 'desenvolvimento',
    destaque: false,
  },
];

/**
 * Renderiza os projetos na grade #projetos-grid
 */
function renderizarProjetos() {
  const grid = document.getElementById('projetos-grid');
  if (!grid) return;

  if (!PROJETOS || PROJETOS.length === 0) {
    grid.innerHTML = `
      <div class="projeto-card">
        <p style="color: var(--color-text-muted); text-align: center;">
          Nenhum projeto cadastrado ainda. Adicione os dados em <code>projetos.js</code>.
        </p>
      </div>
    `;
    return;
  }

  grid.innerHTML = PROJETOS.map(p => {
    const temImagem = p.imagem;
    const imagemHtml = temImagem
      ? `<div class="projeto-imagem-wrapper"><img src="${p.imagem}" alt="${p.nome}" class="projeto-imagem" loading="lazy"></div>`
      : `<div class="projeto-imagem-wrapper"><div class="projeto-imagem-placeholder">Sem imagem</div></div>`;
    return `
    <article class="projeto-card reveal">
      ${imagemHtml}
      <span class="projeto-tag">${p.categoria}</span>
      <h3>${p.nome}</h3>
      <p>${p.descricao}</p>
      <div class="projeto-tech">
        ${p.tecnologias.map(t => `<span>${t}</span>`).join('')}
      </div>
      <div class="projeto-meta">
        <strong>Status:</strong> ${p.status}<br>
        <strong>Participação:</strong> ${p.participacao}<br>
        ${p.github ? `<strong>Repositório:</strong> <a href="${p.github}" target="_blank" rel="noopener" style="color: var(--color-primary);">Ver no GitHub</a><br>` : ''}
      </div>
    </article>
  `;
  }).join('');

  // Aplicar animação de reveal nos novos cards
  document.querySelectorAll('#projetos-grid .reveal').forEach(el => {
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

document.addEventListener('DOMContentLoaded', renderizarProjetos);
