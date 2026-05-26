# 📋 Descrição do Recurso Educacional Aberto

**Título:** Acessibilidade Digital para Pessoas com Baixa Visão  
**Autora:** Luiza Figueiredo Velasque  
**Instituição:** Universidade Federal do Pampa (UNIPAMPA) — Alegrete, RS  
**Data:** Maio de 2026  

---

## 1. Descrição do Recurso

### 🎯 Público-Alvo

Este REA é destinado a:

- **Estudantes de computação, design e áreas afins** que desejam aprender sobre desenvolvimento web acessível;
- **Desenvolvedores e designers** que queiram incorporar as diretrizes WCAG 2.1 em seus projetos;
- **Professores e educadores** de cursos de tecnologia e inclusão digital;
- **Qualquer pessoa** interessada em compreender as barreiras digitais enfrentadas por pessoas com baixa visão.

**Nível:** Ensino Superior / Formação Técnica / Educação Continuada  
**Área:** Tecnologia da Informação · Acessibilidade Digital · Inclusão

---

### 🎓 Objetivos Educacionais

Ao interagir com este recurso, espera-se que o estudante seja capaz de:

1. **Compreender** o conceito de acessibilidade digital e sua importância social e legal;
2. **Identificar** as principais barreiras digitais enfrentadas por pessoas com baixa visão;
3. **Reconhecer** os 4 princípios da WCAG 2.1 (Perceptível, Operável, Compreensível, Robusto);
4. **Experimentar** simulações de diferentes tipos de baixa visão em ambiente digital controlado;
5. **Aplicar** boas práticas de acessibilidade (contraste, fontes, semântica HTML, ARIA);
6. **Conhecer** as principais tecnologias assistivas disponíveis para pessoas com deficiência visual;
7. **Refletir** sobre as responsabilidades éticas, legais e sociais dos profissionais de tecnologia.

---

### ♿ Características de Acessibilidade do Próprio REA

O recurso foi desenvolvido seguindo as diretrizes WCAG 2.1, incorporando:

| Característica | Implementação |
|---|---|
| **Controle de tamanho de fonte** | Botões A−/A+ com escala de 75% a 175% |
| **Modo alto contraste** | Alternância com paleta AA/AAA WCAG |
| **Simulações de baixa visão** | Visão turva, baixo contraste, campo visual reduzido, baixa nitidez |
| **Navegação por teclado** | 100% operável sem mouse; teclas de atalho Alt+C/+/-/0 |
| **HTML semântico** | `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` |
| **ARIA completo** | `aria-label`, `aria-live`, `aria-pressed` em todos os elementos interativos |
| **Skip link** | "Pular para o conteúdo principal" no topo da página |
| **Design responsivo** | Mobile-first, funcional em telas de 320px a 4K |
| **Sem dependências externas** | Zero frameworks; abre com duplo clique no `index.html` |
| **Preferências persistentes** | Configurações salvas no `localStorage` entre sessões |

---

## 2. Links para Cópia e Edição

O recurso é composto por **arquivos de texto editáveis** que podem ser abertos em qualquer editor de código:

| Arquivo | Descrição | Editável em |
|---|---|---|
| `index.html` | Página principal e todo o conteúdo | VS Code, Notepad++, Sublime Text… |
| `css/style.css` | Todos os estilos, variáveis e animações | Qualquer editor de texto |
| `js/main.js` | Interatividade e controles de acessibilidade | Qualquer editor de texto |
| `README.md` | Documentação do projeto | Qualquer editor de texto / GitHub |
| `DESCRICAO.md` | Este arquivo de descrição | Qualquer editor de texto / GitHub |

### 🔗 Links de Acesso

- **Repositório GitHub (clone/fork):** https://github.com/Luizavfig/REA
- **Download direto (ZIP):** https://github.com/Luizavfig/REA/archive/refs/heads/main.zip
- **Visualizar online (GitHub Pages):** *(ativar em Settings → Pages do repositório)*

### Como copiar e editar:

```bash
# Clonar o repositório
git clone https://github.com/Luizavfig/REA.git

# Entrar na pasta
cd REA

# Abrir no VS Code
code .
```

> **Nota:** Todos os arquivos estão em **formato texto aberto** (HTML, CSS, JS, MD), garantindo compatibilidade total com qualquer sistema operacional e editor de código, sem necessidade de softwares proprietários.

---

## 3. Referências

### Normas e Diretrizes

- W3C Web Accessibility Initiative. **WCAG 2.1 — Web Content Accessibility Guidelines**. Disponível em: https://www.w3.org/WAI/WCAG21/quickref/. Acesso em: maio 2026.

- W3C. **Understanding WCAG 2.1**. Disponível em: https://www.w3.org/WAI/WCAG21/Understanding/. Acesso em: maio 2026.

- W3C. **WAI-ARIA Authoring Practices 1.1**. Disponível em: https://www.w3.org/TR/wai-aria-practices-1.1/. Acesso em: maio 2026.

### Legislação Brasileira

- BRASIL. **Lei nº 13.146, de 6 de julho de 2015** — Lei Brasileira de Inclusão da Pessoa com Deficiência (Estatuto da Pessoa com Deficiência). Disponível em: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm

- BRASIL. **Decreto nº 5.296, de 2 de dezembro de 2004** — Regulamenta as Leis nos 10.048 e 10.098. Disponível em: https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/decreto/d5296.htm

- Governo Federal. **Acessibilidade Digital — eMAG**. Disponível em: https://www.gov.br/governodigital/pt-br/acessibilidade-digital. Acesso em: maio 2026.

### Referências Técnicas e Educacionais

- WebAIM — Web Accessibility In Mind. **Introduction to Web Accessibility**. Disponível em: https://webaim.org/intro/. Acesso em: maio 2026.

- WebAIM. **Contrast Checker**. Ferramenta online para verificação de contraste WCAG. Disponível em: https://webaim.org/resources/contrastchecker/

- NVDA — NonVisual Desktop Access. **Leitor de Tela Gratuito e de Código Aberto**. Disponível em: https://www.nvaccess.org/

- MDN Web Docs. **Accessibility — HTML: A good basis for accessibility**. Mozilla Foundation. Disponível em: https://developer.mozilla.org/en-US/docs/Learn/Accessibility/HTML. Acesso em: maio 2026.

- WHO — World Health Organization. **Blindness and vision impairment** (dados estatísticos). Disponível em: https://www.who.int/news-room/fact-sheets/detail/blindness-and-visual-impairment. Acesso em: maio 2026.

### Licenças

- Creative Commons. **CC BY 4.0 — Atribuição Internacional**. Disponível em: https://creativecommons.org/licenses/by/4.0/deed.pt_BR

- Open Source Initiative. **MIT License**. Disponível em: https://opensource.org/licenses/MIT

---

*Documento elaborado por Luiza Figueiredo Velasque — UNIPAMPA — Maio de 2026*
