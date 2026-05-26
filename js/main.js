/**
 * REA – Acessibilidade Digital para Pessoas com Baixa Visão
 *
 * Autora      : Luiza Figueiredo Velasque – 2310102544
 * Instituição : Universidade Federal do Pampa (UNIPAMPA) – Alegrete, RS
 * Data        : Maio de 2026
 * Licença     : MIT License (Software Livre) – https://opensource.org/licenses/MIT
 *
 * main.js – Controles de acessibilidade e interatividade
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ══════════════════════════════════════
     1. CONTROLE DE TAMANHO DE FONTE
  ══════════════════════════════════════ */
  let fontScale = 1;
  const FONT_STEP = 0.12;
  const FONT_MIN  = 0.75;
  const FONT_MAX  = 1.75;

  const root      = document.documentElement;
  const scaleDisp = document.getElementById('font-scale-display');

  /**
   * Aplica o fator de escala no :root e atualiza o display
   * @param {number} newScale - novo valor de escala
   */
  function applyFontScale(newScale) {
    fontScale = Math.max(FONT_MIN, Math.min(FONT_MAX, newScale));
    root.style.setProperty('--font-scale', fontScale);
    if (scaleDisp) scaleDisp.textContent = Math.round(fontScale * 100) + '%';
    // Salva preferência
    localStorage.setItem('rea-font-scale', fontScale);
  }

  // Listeners dos botões de fonte
  document.getElementById('font-increase')?.addEventListener('click', () =>
    applyFontScale(fontScale + FONT_STEP));

  document.getElementById('font-decrease')?.addEventListener('click', () =>
    applyFontScale(fontScale - FONT_STEP));

  document.getElementById('font-reset')?.addEventListener('click', () =>
    applyFontScale(1));

  // Restaurar preferência salva
  const savedScale = localStorage.getItem('rea-font-scale');
  if (savedScale) applyFontScale(parseFloat(savedScale));


  /* ══════════════════════════════════════
     2. MODO ALTO CONTRASTE
  ══════════════════════════════════════ */
  const contrastBtn  = document.getElementById('toggle-contrast');
  const body         = document.body;
  let   highContrast = localStorage.getItem('rea-contrast') === 'true';

  /**
   * Alterna o modo alto contraste no body
   */
  function applyContrast() {
    body.classList.toggle('high-contrast', highContrast);
    if (contrastBtn) {
      contrastBtn.classList.toggle('active', highContrast);
      contrastBtn.setAttribute('aria-pressed', highContrast);
      contrastBtn.title = highContrast
        ? 'Desativar Alto Contraste'
        : 'Ativar Alto Contraste';
    }
    localStorage.setItem('rea-contrast', highContrast);
  }

  contrastBtn?.addEventListener('click', () => {
    highContrast = !highContrast;
    applyContrast();
  });

  // Restaurar preferência
  applyContrast();


  /* ══════════════════════════════════════
     3. SIMULAÇÕES DE BAIXA VISÃO (Barra Global)
  ══════════════════════════════════════ */
  const simSelect = document.getElementById('sim-select');
  const SIM_CLASSES = ['sim-blur', 'sim-contrast', 'sim-focus', 'sim-lowsharp'];

  /**
   * Remove todas as classes de simulação do body
   */
  function clearBodySims() {
    body.classList.remove(...SIM_CLASSES);
  }

  simSelect?.addEventListener('change', () => {
    clearBodySims();
    const val = simSelect.value;
    if (val && val !== 'none') body.classList.add(val);
  });


  /* ══════════════════════════════════════
     4. DEMO DE SIMULAÇÃO NA SEÇÃO PRÁTICA
  ══════════════════════════════════════ */
  const preview  = document.getElementById('sim-preview');
  const simBtns  = document.querySelectorAll('.sim-btn[data-sim]');
  const infoBox  = document.getElementById('sim-info-text');

  /** Descrições das simulações para o info box */
  const simDescriptions = {
    none:      'Nenhuma simulação ativa. Esta é a visualização padrão de um site acessível e bem projetado.',
    'sim-blur':      '👁️ <strong>Visão Turva:</strong> Afeta pessoas com miopia severa, catarata ou condições como glaucoma. Textos e imagens perdem nitidez, dificultando a leitura de fontes pequenas ou elementos de baixo contraste.',
    'sim-contrast':  '🔅 <strong>Redução de Contraste:</strong> Simula condições como retinopatia diabética ou degeneração macular. Cores ficam sem distinção, tornando texto sobre fundos coloridos praticamente ilegível.',
    'sim-focus':     '🔵 <strong>Campo Visual Reduzido:</strong> Representa visão periférica comprometida. O usuário vê apenas o centro da tela com clareza, perdendo contexto ao redor.',
    'sim-lowsharp':  '🌫️ <strong>Baixa Nitidez:</strong> Combina escurecimento e perda de saturação. Comum em condições avançadas de baixa visão, onde detalhes finos desaparecem completamente.',
  };

  /**
   * Aplica simulação na área de preview da demo
   * @param {string} simClass - classe CSS da simulação
   */
  function applySimToPreview(simClass) {
    if (!preview) return;
    // Remove todas as classes de simulação
    SIM_CLASSES.forEach(c => preview.classList.remove(c));

    // Atualiza estado dos botões
    simBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.sim === simClass);
    });

    // Aplica nova classe (se não for "nenhuma")
    if (simClass !== 'none') preview.classList.add(simClass);

    // Atualiza texto informativo
    if (infoBox) {
      infoBox.innerHTML = simDescriptions[simClass] || simDescriptions.none;
    }
  }

  // Listeners dos botões de simulação na demo
  simBtns.forEach(btn => {
    btn.addEventListener('click', () => applySimToPreview(btn.dataset.sim));
  });


  /* ══════════════════════════════════════
     5. REVEAL AO SCROLL (Intersection Observer)
  ══════════════════════════════════════ */
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Para de observar após revelar (performance)
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  revealEls.forEach(el => observer.observe(el));


  /* ══════════════════════════════════════
     6. SCROLL SUAVE PARA SEÇÕES
  ══════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        // Offset para a barra de acessibilidade fixa
        const offset = 70;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  /* ══════════════════════════════════════
     7. HERO SCROLL INDICATOR
  ══════════════════════════════════════ */
  document.querySelector('.hero__scroll')?.addEventListener('click', () => {
    const next = document.getElementById('o-que-e');
    if (next) {
      const top = next.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });


  /* ══════════════════════════════════════
     8. HEADER COM FUNDO AO ROLAR
  ══════════════════════════════════════ */
  const a11yBar = document.getElementById('a11y-bar');

  window.addEventListener('scroll', () => {
    if (!a11yBar) return;
    if (window.scrollY > 10) {
      a11yBar.style.boxShadow = '0 4px 20px rgba(0,0,0,.4)';
    } else {
      a11yBar.style.boxShadow = 'none';
    }
  }, { passive: true });


  /* ══════════════════════════════════════
     9. ANIMAÇÃO DOS CONTADORES DE ESTATÍSTICAS
  ══════════════════════════════════════ */
  const statNums = document.querySelectorAll('.stat__number[data-target]');

  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseFloat(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        const dur    = 1500; // duração em ms
        const start  = performance.now();

        function update(now) {
          const progress = Math.min((now - start) / dur, 1);
          // Easing out quad
          const ease = 1 - (1 - progress) * (1 - progress);
          const val  = target * ease;
          el.textContent = (Number.isInteger(target) ? Math.round(val) : val.toFixed(1)) + suffix;
          if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
        statObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => statObserver.observe(el));


  /* ══════════════════════════════════════
     10. TECLAS DE ATALHO DE ACESSIBILIDADE
  ══════════════════════════════════════ */
  document.addEventListener('keydown', (e) => {
    // Alt + C = Alternar alto contraste
    if (e.altKey && e.key === 'c') {
      e.preventDefault();
      contrastBtn?.click();
    }
    // Alt + + = Aumentar fonte
    if (e.altKey && (e.key === '+' || e.key === '=')) {
      e.preventDefault();
      document.getElementById('font-increase')?.click();
    }
    // Alt + - = Diminuir fonte
    if (e.altKey && e.key === '-') {
      e.preventDefault();
      document.getElementById('font-decrease')?.click();
    }
    // Alt + 0 = Resetar fonte
    if (e.altKey && e.key === '0') {
      e.preventDefault();
      document.getElementById('font-reset')?.click();
    }
  });

  // Anúncio das teclas de atalho para leitores de tela
  console.info(
    '♿ Teclas de atalho de acessibilidade:\n' +
    '  Alt+C  → Alternar Alto Contraste\n' +
    '  Alt++  → Aumentar Fonte\n' +
    '  Alt+-  → Diminuir Fonte\n' +
    '  Alt+0  → Restaurar Fonte'
  );

}); // fim DOMContentLoaded
