# Portfolio — Mateus Filipe Marreiros Cordão

Site profissional de apresentação que representa a identidade, experiência, competências, projetos, serviços e trajetória tecnológica de Mateus Filipe Marreiros Cordão.

Áreas: Desenvolvimento de Sistemas · Segurança Digital · Bug Bounty · Investigação Digital · Rastreamento Digital · Inteligência Artificial · Automação · Infraestrutura · Educomunicação.

---

## 📁 Estrutura

```
portfolio-mateus-cordao/
├── index.html              # HTML principal (semântico, SEO, acessível)
├── styles.css              # CSS (design system, variáveis, mobile-first, dark theme)
├── script.js               # JS vanilla (navegação, reveal, formulário, toasts)
├── projetos.js             # Dados dos projetos (estrutura administrativa)
├── certificados.js         # Dados dos certificados (estrutura administrativa)
├── cursos.js               # Dados dos cursos e treinamentos (estrutura administrativa)
├── README.md               # Este arquivo
└── assets/
    └── images/
        ├── certificados/   # Adicione aqui as imagens originais dos certificados
        └── projetos/       # Adicione aqui as imagens dos projetos
```

---

## 🚀 Como rodar localmente

### Opção 1: VS Code Live Server (recomendado)
1. Abra a pasta `portfolio-mateus-cordao` no VS Code.
2. Instale a extensão **Live Server** (Ritwick Dey).
3. Botão direito no `index.html` → **Open with Live Server**.
4. Abre em `http://127.0.0.1:5500` com auto-reload ao salvar.

### Opção 2: Python http.server
```bash
cd portfolio-mateus-cordao
python -m http.server 8000
# Abre em http://localhost:8000
```

### Opção 3: Node.js serve
```bash
npx serve .
```

---

## 🖼️ Certificados (imagens originais)

O master prompt exige que **não se utilizem imagens genéricas no lugar dos certificados originais**.

1. Coloque as imagens originais dos certificados na pasta:
   `assets/images/certificados/`
2. Em `certificados.js`, preencha o campo `imagem` de cada item com o caminho relativo, por exemplo:
   ```js
   imagem: 'assets/images/certificados/cisco-ciberseguranca.jpg',
   ```
3. As imagens são exibidas em boa resolução com ampliação ao clicar (modal).

> Pendente: as imagens originais dos certificados ainda não foram adicionadas ao ambiente. Até que sejam incluídas, a galeria exibe um placeholder informativo.

---

## 📚 Projetos, Cursos e Treinamentos

Os arquivos `projetos.js`, `certificados.js` e `cursos.js` contêm estruturas administrativas editáveis.

- **Não invente projetos, preços, turmas ou inscrições.**
- Preencha somente com dados reais.
- Até que informações reais sejam adicionadas, as seções exibem mensagens de "não cadastrado ainda".

---

## ☁️ Deploy (publicação)

O site é estático (HTML/CSS/JS puro), sem backend. Pode ser publicado em qualquer host estático gratuito:

### Vercel
```bash
npm i -g vercel
cd portfolio-mateus-cordao
vercel --prod
```

### Netlify (drag & drop)
1. Acesse https://app.netlify.com/drop
2. Arraste a pasta `portfolio-mateus-cordao`
3. Configure domínio personalizado, se tiver

### Cloudflare Pages
1. Conecte o repositório GitHub ou faça upload direto pela dashboard.
2. Diretório de build: raiz da pasta.

### GitHub Pages
1. Push para um repositório GitHub.
2. Settings → Pages → Source: "Deploy from a branch" → `main` / `/root`.
3. Aguarde o build.

### Qualquer host estático
AWS S3 + CloudFront, Firebase Hosting, Surge.sh, etc.

---

## ⚙️ Configurações necessárias antes do deploy

### 1. Contato (Formspree — opcional)
O formulário de contato aponta para um endpoint do Formspree.
1. Crie conta em https://formspree.io
2. Crie novo formulário → copie o **Form ID**
3. No `script.js`, atualize a URL do `fetch` em `contatoForm.addEventListener('submit'...)` com:
   `https://formspree.io/f/SEU_FORM_ID`

### 2. Canais de contato (e-mail, GitHub, LinkedIn)
No `index.html`, seção `#contato`, substitua os placeholders pelos endereços reais confirmados:
- `mailto:contato@mateuscordao.dev` → seu e-mail real
- `https://github.com/` → seu usuário real
- `https://linkedin.com/in/` → seu perfil real

> Não invente URLs ou perfis. Utilize somente endereços confirmados.

### 3. Meta tags SEO
Edite no `<head>` do `index.html`:
- `og:url`, `og:image`, `twitter:url`, `twitter:image`
- JSON-LD (opcional): adicionar dados estruturados de `Person` com URLs reais.

---

## ♿ Acessibilidade e SEO incluídos

- Skip link ("Pular para o conteúdo principal")
- HTML5 semântico e landmarks ARIA
- `:focus-visible` para navegação por teclado
- `prefers-reduced-motion` (desabilita animações quando solicitado pelo sistema)
- Contrastes WCAG AA no tema escuro
- Imagens com `loading="lazy"`
- Meta tags Open Graph e Twitter Cards
- `lang="pt-BR"` e `viewport` configurados

---

## 📱 Responsividade

- Mobile-first com breakpoints em 768px e 1024px
- Menu hamburger em telas pequenas
- Grade de certificados, projetos e cursos adaptável

---

## 📋 Relação de informações ainda pendentes

| Item | Status |
|------|--------|
| Imagens originais dos certificados | Pendente — adicionar em `assets/images/certificados/` |
| Caminhos das imagens em `certificados.js` | Pendente — preencher campo `imagem` |
| Dados reais de cursos em `cursos.js` | Pendente — preencher com cursos próprios (opcional) |
| Endereço de e-mail profissional real | Pendente — substituir placeholder em `#contato` |
| Usuário GitHub real | Pendente — substituir placeholder |
| Perfil LinkedIn real | Pendente — substituir placeholder |
| Endpoint Formspree (opcional) | Pendente — configurar para envio de formulário |
| Meta tags `og:image` e `og:url` de produção | Pendente — atualizar com URLs reais |

---

## ✅ Funcionalidades implementadas

1. Navegação por seções com menu fixo e menu mobile
2. Hero com apresentação profissional e blocos de código simulados
3. Seção "Sobre mim" com trajetória multidisciplinar
4. Seção "Atuação atual" com 4 frentes (Desenvolvimento, Bug Bounty, Investigação Digital, Rastreamento Digital) + aviso de confidencialidade
5. Seção "Experiência profissional" (Moral Tattoo, 15ª DP — Crimes Cibernéticos, PODCETI) + avisos de confidencialidade
6. Seção "Competências técnicas" em 4 categorias, sem porcentagens artificiais
7. Seção "Formação acadêmica" (CETI — Ensino Médio Integrado ao Técnico em Desenvolvimento de Sistemas, conclusão 2026)
9. Seção "Certificações" com galeria organizada por instituição, ampliação ao clicar (modal), placeholders para imagens originais
10. Seção "Cursos e treinamentos" (área comercial independente, estrutura administrativa editável)
11. Seção "Contato" com formulário (validação + envio via Formspree) e canais profissionais
12. Rodapé com identificação e direitos autorais
13. Animações de reveal ao rolar (IntersectionObserver)
14. Notificações toast para feedback de formulário
15. Suporte a `prefers-reduced-motion`
16. SEO: meta tags, Open Graph, Twitter Cards, título e descrição semânticos

---

## 📄 Licença

Uso livre para o portfólio profissional de Mateus Filipe Marreiros Cordão.
