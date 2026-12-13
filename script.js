/**
 * Portfolio — Mateus Filipe Marreiros Cordão
 * Vanilla ES6+, sem dependências externas
 */

// ==========================================================================
// 1. Navegação mobile (hamburger)
// ==========================================================================

const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
const navList = document.querySelector('.nav-list');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Fechar menu ao clicar em um link (mobile)
  navList.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ==========================================================================
// 2. Scroll Reveal com IntersectionObserver
// ==========================================================================

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ==========================================================================
// 3. Smooth scroll para âncoras internas
// ==========================================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const headerOffset = 72;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      target.focus({ preventScroll: true });
    }
  });
});

// ==========================================================================
// 4. Efeito de scroll no header
// ==========================================================================

const header = document.querySelector('.header');
if (header) {
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

// ==========================================================================
// 4b. Barra de progresso de scroll
// ==========================================================================

const scrollProgress = document.querySelector('.scroll-progress');
if (scrollProgress) {
  window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + '%';
  }, { passive: true });
}

// ==========================================================================
// 5. Formulário de contato (validação + envio via Formspree)
// ==========================================================================

const contatoForm = document.getElementById('contatoForm');

if (contatoForm) {
  const submitBtn = contatoForm.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn.innerHTML;

  contatoForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validação client-side
    const requiredFields = contatoForm.querySelectorAll('[required]');
    let isValid = true;
    requiredFields.forEach(field => {
      if (!field.value.trim()) {
        isValid = false;
        field.classList.add('error');
        setTimeout(() => field.classList.remove('error'), 3000);
      } else {
        field.classList.remove('error');
      }
    });
    if (!isValid) return;

    // Estado de carregamento
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner"></span>Enviando...';

    try {
      const formData = new FormData(contatoForm);
      const response = await fetch(contatoForm.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' },
      });

      if (response.ok) {
        showToast('Mensagem enviada com sucesso! Retornaremos em breve.', 'success');
        contatoForm.reset();
      } else {
        throw new Error('Erro no envio');
      }
    } catch (error) {
      showToast('Erro no envio. Tente novamente ou use um dos canais de contato listados.', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }
  });
}

// ==========================================================================
// 6. Toast notifications
// ==========================================================================

function showToast(message, type = 'info') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'polite');
  toast.innerHTML = `<span>${message}</span><button class="toast-close" aria-label="Fechar">&times;</button>`;

  const colors = { success: 'var(--color-success)', error: 'var(--color-error)', info: 'var(--color-primary)' };
  toast.style.cssText = `
    position: fixed;
    bottom: 24px;
    right: 24px;
    z-index: 9999;
    background: var(--color-bg-card);
    border: 1px solid ${colors[type]};
    color: var(--color-text);
    padding: 16px 20px;
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-lg);
    display: flex;
    align-items: center;
    gap: 16px;
    max-width: 400px;
    animation: slideIn 0.3s ease;
  `;

  if (!document.getElementById('toast-style')) {
    const style = document.createElement('style');
    style.id = 'toast-style';
    style.textContent = `
      @keyframes slideIn { from { opacity: 0; transform: translateX(100px); } to { opacity: 1; transform: translateX(0); } }
      @keyframes slideOut { from { opacity: 1; transform: translateX(0); } to { opacity: 0; transform: translateX(100px); } }
      .toast-close { background: none; border: none; color: var(--color-text-dim); font-size: 1.2rem; cursor: pointer; padding: 0; line-height: 1; }
      .toast-close:hover { color: var(--color-text); }
    `;
    document.head.appendChild(style);
  }

  document.body.appendChild(toast);
  toast.querySelector('.toast-close').addEventListener('click', () => removeToast(toast));
  setTimeout(() => removeToast(toast), 6000);
}

function removeToast(toast) {
  toast.style.animation = 'slideOut 0.3s ease forwards';
  setTimeout(() => toast.remove(), 300);
}

// ==========================================================================
// 7. Spinner (injetado via CSS dinâmico)
// ==========================================================================

if (!document.getElementById('spinner-style')) {
  const style = document.createElement('style');
  style.id = 'spinner-style';
  style.textContent = `
    .spinner { width: 16px; height: 16px; border: 2px solid transparent; border-top-color: currentColor; border-radius: 50%; animation: spin 0.8s linear infinite; display: inline-block; }
    @keyframes spin { to { transform: rotate(360deg); } }
  `;
  document.head.appendChild(style);
}

console.log('[Portfolio] Mateus Filipe Marreiros Cordão — carregado com sucesso');

// ==========================================================================
// 8. Alternar modo escuro / claro
// ==========================================================================

const themeToggle = document.querySelector('.theme-toggle');
const htmlElement = document.documentElement;

// Verifica tema salvo no localStorage ou preferência do sistema
const savedTheme = localStorage.getItem('theme');
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
  htmlElement.setAttribute('data-theme', 'dark');
  themeToggle.querySelector('.theme-icon').textContent = '☀️';
} else {
  htmlElement.removeAttribute('data-theme');
  themeToggle.querySelector('.theme-icon').textContent = '🌙';
}

themeToggle.addEventListener('click', () => {
  const isDark = htmlElement.getAttribute('data-theme') === 'dark';
  
  if (isDark) {
    htmlElement.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
    themeToggle.querySelector('.theme-icon').textContent = '🌙';
  } else {
    htmlElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
    themeToggle.querySelector('.theme-icon').textContent = '☀️';
  }
});
