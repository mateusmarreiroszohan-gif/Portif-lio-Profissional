/**
 * Certificações e cursos concluídos — Mateus Filipe Marreiros Cordão
 *
 * OBSERVAÇÃO: Não utilize imagens genéricas no lugar dos certificados originais.
 * Adicione as imagens originais em: assets/images/certificados/
 * Em seguida, preencha o campo 'imagem' com o caminho do arquivo.
 *
 * Formato da data: DD/MM/AAAA (conforme indicado no certificado original)
 */

const CERTIFICADOS = [
  {
    id: 'cisco-introducao-ciberseguranca',
    instituicao: 'Cisco Networking Academy',
    categoria: 'Cisco Networking Academy',
    titulo: 'Introdução à Cibersegurança',
    data: '20/06/2025',
    imagem: 'assets/images/certificados/cisco-ciberseguranca.jpg',
  },
  {
    id: 'cisco-greenhouse-gas',
    instituicao: 'Cisco Networking Academy',
    categoria: 'Cisco Networking Academy',
    titulo: 'Introduction to Greenhouse Gas Accounting for IT',
    data: '21/06/2025',
    imagem: 'assets/images/certificados/cisco-greenhouse-gas.jpg',
  },
  {
    id: 'cisco-hardware',
    instituicao: 'Cisco Networking Academy',
    categoria: 'Cisco Networking Academy',
    titulo: 'Fundamentos do Hardware do Computador',
    data: '22/06/2025',
    imagem: 'assets/images/certificados/cisco-hardware.jpg',
  },
  {
    id: 'cisco-modern-ai',
    instituicao: 'Cisco Networking Academy',
    categoria: 'Cisco Networking Academy',
    titulo: 'Introduction to Modern AI',
    data: '07/03/2026',
    imagem: 'assets/images/certificados/cisco-modern-ai.jpg',
  },
  {
    id: 'cisco-conceitos-redes',
    instituicao: 'Cisco Networking Academy',
    categoria: 'Cisco Networking Academy',
    titulo: 'Conceitos Básicos de Redes',
    data: '08/03/2026',
    imagem: 'assets/images/certificados/cisco-conceitos-redes.jpg',
  },
  {
    id: 'cisco-iot',
    instituicao: 'Cisco Networking Academy',
    categoria: 'Cisco Networking Academy',
    titulo: 'Introdução à IoT e à Transformação Digital',
    data: '08/03/2026',
    imagem: 'assets/images/certificados/cisco-iot.jpg',
  },
  {
    id: 'bradesco-microsoft-ia-pme',
    instituicao: 'Fundação Bradesco / Microsoft',
    categoria: 'Fundação Bradesco / Microsoft',
    titulo: 'Inteligência Artificial para Pequenas e Médias Empresas',
    data: 'junho de 2025',
    imagem: 'assets/images/certificados/bradesco-microsoft-ia.jpg',
  },
  {
    id: 'kultivi-participacao',
    instituicao: 'Kultivi',
    categoria: 'Kultivi',
    titulo: 'Alemão Básico e Intermediário',
    data: '21/03/2026',
    imagem: 'assets/images/certificados/kultivi-participacao.jpg',
    observacao: 'Carga horária de 24 horas. Curso de alemão básico e intermediário.',
  },
  {
    id: 'mec-matematica',
    instituicao: 'Ministério da Educação / Governo Federal',
    categoria: 'MEC / Governo Federal — Conquista de proficiência',
    titulo: 'Matrizes de Referência de Matemática',
    data: '20/05/2026',
    imagem: 'assets/images/certificados/mec-matematica.png',
    tipo: 'proficiencia',
    competencias: ['Matemática', 'Geometria', 'Probabilidade e estatística', 'Grandezas e medidas'],
  },
  {
    id: 'mec-ciencias-natureza',
    instituicao: 'Ministério da Educação / Governo Federal',
    categoria: 'MEC / Governo Federal — Conquista de proficiência',
    titulo: 'Matrizes de Referência de Ciências da Natureza e suas Tecnologias',
    data: '20/05/2026',
    imagem: 'assets/images/certificados/mec-ciencias-natureza.png',
    tipo: 'proficiencia',
    competencias: ['Física', 'Química', 'Biologia', 'Interpretação científica', 'Ciência, tecnologia e sociedade'],
  },
];

/**
 * Renderiza a galeria de certificados
 */
function renderizarCertificados() {
  const grid = document.getElementById('cert-grid');
  if (!grid) return;

  if (!CERTIFICADOS || CERTIFICADOS.length === 0) {
    grid.innerHTML = `
      <div class="cert-item">
        <div class="cert-imagem-wrapper">
          <div class="cert-placeholder">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><path d="M21 9v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"></path></svg>
            <div>Nenhum certificado cadastrado</div>
          </div>
        </div>
      </div>
    `;
    return;
  }

  grid.innerHTML = CERTIFICADOS.map(c => {
    const temImagem = c.imagem;
    const observacaoHtml = c.observacao ? `<p style="font-size:0.75rem;color:var(--color-text-dim);margin-top:var(--space-2);">${c.observacao}</p>` : '';
    const competenciasHtml = c.competencias && c.competencias.length
      ? `<p style="font-size:0.8rem;color:var(--color-text-muted);margin-top:var(--space-2);"><strong>Competências:</strong> ${c.competencias.join(', ')}</p>`
      : '';

    return `
      <article class="cert-item reveal" onclick="abrirModalCertificado('${c.id}')">
        <div class="cert-imagem-wrapper">
          ${temImagem
            ? `<img src="${c.imagem}" alt="Certificado: ${c.titulo}" class="cert-imagem" loading="lazy">`
            : `<div class="cert-placeholder">
                 <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><path d="M21 9v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"></path></svg>
                 <div>Certificado original não encontrado</div>
                 <div style="font-size:0.7rem;margin-top:var(--space-1);">Adicione a imagem em assets/images/certificados/</div>
               </div>`
          }
        </div>
        <div class="cert-info">
          <span class="cert-instituicao">${c.instituicao}</span>
          <h4 class="cert-titulo">${c.titulo}</h4>
          <span class="cert-data">${c.data}</span>
          ${observacaoHtml}
          ${competenciasHtml}
        </div>
      </article>
    `;
  }).join('');

  document.querySelectorAll('#cert-grid .reveal').forEach(el => {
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

/**
 * Abre o modal de ampliação com os dados do certificado
 */
window.abrirModalCertificado = function(id) {
  const c = CERTIFICADOS.find(x => x.id === id);
  if (!c) return;

  const modal = document.createElement('div');
  modal.className = 'modal open';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'modal-cert-titulo');

  const temImagem = c.imagem;
  const imagemHtml = temImagem
    ? `<img src="${c.imagem}" alt="${c.titulo}" class="modal-imagem" loading="eager">`
    : `<div style="width:100%;height:400px;display:flex;align-items:center;justify-content:center;color:var(--color-text-muted);font-family:var(--font-mono);font-size:0.9rem;">Imagem original não disponível</div>`;

  modal.innerHTML = `
    <div class="modal-backdrop" onclick="fecharModalCertificado(this)"></div>
    <div class="modal-content">
      <header class="modal-header">
        <h3 id="modal-cert-titulo">Certificado</h3>
        <button class="modal-close" onclick="fecharModalCertificado(this.closest('.modal'))" aria-label="Fechar visualização">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </header>
      <div class="modal-body">
        ${imagemHtml}
        <div class="modal-info">
          <span class="modal-instituicao">${c.instituicao}</span>
          <h3 class="modal-titulo">${c.titulo}</h3>
          <span class="modal-data">${c.data}</span>
          ${c.observacao ? `<p style="font-size:0.8rem;color:var(--color-text-muted);margin-top:var(--space-2);">${c.observacao}</p>` : ''}
          ${c.competencias && c.competencias.length ? `<p style="font-size:0.8rem;color:var(--color-text-muted);margin-top:var(--space-2);"><strong>Competências:</strong> ${c.competencias.join(', ')}</p>` : ''}
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  document.body.style.overflow = 'hidden';

  // Fechar com tecla ESC
  const onKey = (e) => { if (e.key === 'Escape') fecharModalCertificado(modal); };
  modal._onKey = onKey;
  document.addEventListener('keydown', onKey);
};

window.fecharModalCertificado = function(modal) {
  if (modal) {
    modal.remove();
    if (modal._onKey) document.removeEventListener('keydown', modal._onKey);
    document.body.style.overflow = '';
  }
};

document.addEventListener('DOMContentLoaded', renderizarCertificados);
