# 🌐 REA — Acessibilidade Digital para Pessoas com Baixa Visão

> **Recurso Educacional Aberto (REA)**

---

## 👤 Informações de Autoria

| Campo | Informação |
|---|---|
| **Autora** | Luiza Figueiredo Velasque |
| **Matrícula** | 2310102544 |
| **Instituição** | Universidade Federal do Pampa — UNIPAMPA |
| **Curso** | Engenharia de Software |
| **Local** | Alegrete, RS — Brasil |
| **Data** | Maio de 2026 |
| **Contato** | luizavelasque.aluno@unipampa.edu.br |

---

## 🤖 Declaração sobre o Uso de Inteligência Artificial

Este Recurso Educacional Aberto foi desenvolvido com o **apoio de ferramentas de Inteligência Artificial**, especificamente o **Claude (Anthropic)**, utilizado nas seguintes etapas:

- Estruturação e organização do código HTML, CSS e JavaScript;
- Revisão de acessibilidade e conformidade com as diretrizes WCAG 2.1;
- Sugestões de melhoria de contraste, semântica e navegabilidade;
- Elaboração e refinamento dos textos de apoio pedagógico;
- Auxílio na configuração do repositório e dos metadados do projeto.

> **Declaração de responsabilidade:** O conteúdo foi criticamente revisado, validado e aprovado pela autora. O uso de IA foi instrumental, mas as decisões pedagógicas, a curadoria do conteúdo e a autoria intelectual são inteiramente da autora deste recurso.

---

## 📜 Licença

### 📚 Conteúdo Educacional — Creative Commons CC BY 4.0

[![CC BY 4.0](https://img.shields.io/badge/Licença-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/deed.pt_BR)

O **conteúdo educacional** deste REA (textos, estrutura pedagógica, simulações e materiais didáticos) está licenciado sob a
**[Creative Commons Atribuição 4.0 Internacional (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.pt_BR)**.

**Você tem liberdade para:**
- ✅ **Compartilhar** — copiar e redistribuir o material em qualquer meio ou formato
- ✅ **Adaptar** — remixar, transformar e criar a partir do material para qualquer fim, mesmo que comercial

**Sob as seguintes condições:**
- 📌 **Atribuição** — Você deve dar o crédito apropriado à autora **Luiza Figueiredo Velasque**, indicar se foram feitas alterações e fornecer o link da licença.

### 💻 Código-Fonte — Licença MIT (Software Livre)

[![MIT License](https://img.shields.io/badge/Licença%20do%20Código-MIT-green.svg)](LICENSE)

O **código-fonte** deste projeto (arquivos HTML, CSS e JavaScript) é distribuído sob a **[Licença MIT](LICENSE)**, uma licença de **software livre** aprovada pela [OSI (Open Source Initiative)](https://opensource.org/licenses/MIT) e pela [FSF (Free Software Foundation)](https://www.gnu.org/licenses/license-list.en.html#Expat).

**Você tem liberdade para:**
- ✅ Usar o código para qualquer propósito
- ✅ Modificar o código
- ✅ Distribuir cópias do código original ou modificado
- ✅ Incluir em projetos comerciais ou não-comerciais

> Veja o arquivo [LICENSE](LICENSE) para o texto completo da Licença MIT.

---

## 📌 Sobre o Projeto

Este projeto é um **Recurso Educacional Aberto (REA)** interativo e acessível que visa
conscientizar usuários sobre **acessibilidade digital**, com foco em pessoas com **baixa visão**.

O site demonstra, na prática, os desafios que pessoas com deficiência visual enfrentam
ao usar a internet, e apresenta boas práticas e tecnologias que tornam a web mais inclusiva.

> 📄 Veja o arquivo [DESCRICAO.md](DESCRICAO.md) para a descrição pedagógica completa, objetivos educacionais e referências.

---

## ✨ Funcionalidades

| Recurso | Descrição |
|---|---|
| 🔤 **Controle de Fonte** | Aumenta, diminui ou restaura o tamanho do texto em toda a página |
| ◑ **Alto Contraste** | Alterna para modo de cores com máximo contraste (AA/AAA) |
| 🌀 **Simulações de Baixa Visão** | Simula visão turva, baixo contraste, campo visual reduzido e baixa nitidez |
| 📚 **Conteúdo Educativo** | Seções sobre WCAG, barreiras digitais, boas práticas e tecnologias assistivas |
| ⌨️ **Teclas de Atalho** | Alt+C (contraste), Alt++ (fonte maior), Alt+- (fonte menor), Alt+0 (restaurar) |
| 📱 **Design Responsivo** | Funciona perfeitamente em mobile, tablet e desktop |
| ♿ **Acessibilidade Real** | HTML semântico, aria-labels, foco visível, skip link |

---

## 🗂️ Estrutura de Pastas

```
rea-acessibilidade/
│
├── index.html          ← Página principal (todo o conteúdo)
│
├── css/
│   └── style.css       ← Todos os estilos, variáveis e animações
│
├── js/
│   └── main.js         ← Toda a interatividade e controles de acessibilidade
│
├── DESCRICAO.md        ← Descrição pedagógica, objetivos e referências
├── LICENSE             ← Licença MIT (código-fonte)
└── README.md           ← Este arquivo
```

---

## 🚀 Como Rodar o Projeto

### Opção 1 — Abrir diretamente no navegador (mais simples)

> ✅ Esta opção funciona **sem instalar nada**.

1. Baixe ou clone o repositório: `git clone https://github.com/Luizavfig/REA.git`
2. Abra a pasta `rea-acessibilidade/`.
3. Dê **duplo clique** no arquivo `index.html`.

---

### Opção 2 — Servidor local com Live Server (VS Code)

1. Abra o VS Code e instale a extensão **Live Server** (Ritwick Dey).
2. Abra a pasta do projeto: **File → Open Folder**.
3. Clique com botão direito no `index.html` → **"Open with Live Server"**.
4. O navegador abrirá em `http://127.0.0.1:5500`.

---

### Opção 3 — Servidor local com Python

```bash
cd rea-acessibilidade
python3 -m http.server 8080
# Acesse: http://localhost:8080
```

---

## 🎨 Tecnologias Utilizadas

| Tecnologia | Uso |
|---|---|
| **HTML5** | Estrutura semântica e acessível |
| **CSS3** | Design system, animações, variáveis CSS |
| **JavaScript (ES6+)** | Controles de acessibilidade, IntersectionObserver |
| **Google Fonts** | Cormorant Garamond + DM Sans + JetBrains Mono |

> Sem frameworks externos. **Zero dependências npm.**

---

## ♿ Recursos de Acessibilidade Implementados

- ✅ Skip link ("Pular para conteúdo principal")
- ✅ HTML semântico (`<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- ✅ ARIA labels em todos os elementos interativos
- ✅ `aria-live` para anúncios dinâmicos
- ✅ `aria-pressed` em botões de alternância
- ✅ Foco visível com outline customizado
- ✅ Preferências salvas no `localStorage`
- ✅ Contraste WCAG AA/AAA
- ✅ Zoom funcional até 200%+
- ✅ Navegação completa por teclado
- ✅ Sem conteúdo que pisca ou causa convulsões

---

*Desenvolvido com ❤️ e comprometimento com a inclusão digital por **Luiza Figueiredo Velasque** · UNIPAMPA · 2026*
