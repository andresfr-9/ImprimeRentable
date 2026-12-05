(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const form = $('clearanceForm');
  const nominal = $('nominal');
  const fitType = $('fitType');
  const clearance = $('clearance');
  const interference = $('interference');
  const reference = $('reference');
  const clearanceGroup = $('clearanceGroup');
  const interferenceGroup = $('interferenceGroup');
  const clearanceOutput = $('clearanceOutput');
  const interferenceOutput = $('interferenceOutput');
  const error = $('formError');
  const resultPanel = $('resultPanel');
  const fmt = (n) => new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 3 }).format(n);

  const presets = {
    sliding: { clearance: 0.30, label: 'Deslizante' },
    normal: { clearance: 0.20, label: 'Libre' },
    snug: { clearance: 0.10, label: 'Ajustado' },
    press: { interference: 0.10, label: 'Interferencia' },
    custom: { label: 'Personalizado' }
  };

  function updateControls(fromPreset = false) {
    const type = fitType.value;
    const isPress = type === 'press';
    clearanceGroup.classList.toggle('hidden', isPress);
    interferenceGroup.classList.toggle('hidden', !isPress);
    if (fromPreset && presets[type]) {
      if (typeof presets[type].clearance === 'number') clearance.value = presets[type].clearance;
      if (typeof presets[type].interference === 'number') interference.value = presets[type].interference;
    }
    clearanceOutput.textContent = `${fmt(Number(clearance.value))} mm`;
    interferenceOutput.textContent = `${fmt(Number(interference.value))} mm`;
  }

  function calculate(event) {
    if (event) event.preventDefault();
    error.textContent = '';
    const base = Number(nominal.value);
    if (!Number.isFinite(base) || base <= 0 || base > 1000) {
      error.textContent = 'Introduce una dimensión mayor que 0 y no superior a 1.000 mm.';
      nominal.focus();
      resultPanel.classList.remove('visible');
      return;
    }

    const type = fitType.value;
    const press = type === 'press';
    const perSide = press ? Number(interference.value) : Number(clearance.value);
    if (!Number.isFinite(perSide) || perSide < 0 || (press && perSide >= base / 2)) {
      error.textContent = 'Revisa la holgura o interferencia: el valor no es válido para esta dimensión.';
      resultPanel.classList.remove('visible');
      return;
    }

    // Convention: nominal is the mating shaft/insert size. Clearance is radial
    // (per side), so diametral clearance is 2x. Press fit is represented as
    // negative clearance. The selected reference determines which dimension
    // is held at nominal and which is calculated.
    const delta = press ? -2 * perSide : 2 * perSide;
    const selected = reference.value;
    const hole = selected === 'hole' ? base : base + delta;
    const shaft = selected === 'shaft' ? base : base - delta;
    if (hole <= 0 || shaft <= 0) {
      error.textContent = 'El resultado sería una dimensión no válida. Reduce la interferencia.';
      resultPanel.classList.remove('visible');
      return;
    }

    $('holeResult').innerHTML = `${fmt(hole)} <em>mm</em>`;
    $('shaftResult').innerHTML = `${fmt(shaft)} <em>mm</em>`;
    $('resultFit').textContent = presets[type].label;
    const diametral = hole - shaft;
    const absPerSide = Math.abs(diametral) / 2;
    if (Math.abs(diametral) < 0.0000001) {
      $('resultSummary').textContent = 'Ajuste nominal: las dos dimensiones objetivo son iguales. Las tolerancias reales de fabricación pueden alterar el resultado.';
    } else if (diametral > 0) {
      $('resultSummary').textContent = `Holgura diametral objetivo: ${fmt(diametral)} mm (${fmt(absPerSide)} mm por lado, suponiendo geometría centrada).`;
    } else {
      $('resultSummary').textContent = `Interferencia diametral objetivo: ${fmt(Math.abs(diametral))} mm (${fmt(absPerSide)} mm por lado). Valida el montaje con una probeta.`;
    }
    resultPanel.dataset.copy = `ImprimeRentable · Calculadora de holguras\nDimensión nominal: ${fmt(base)} mm\nTipo de ajuste: ${presets[type].label}\nAgujero/alojamiento objetivo: ${fmt(hole)} mm\nEje/pieza insertada objetivo: ${fmt(shaft)} mm\n${$('resultSummary').textContent}\nResultado geométrico teórico; validar mediante probeta.`;
    resultPanel.classList.add('visible');
  }

  fitType.addEventListener('change', () => { updateControls(true); calculate(); });
  clearance.addEventListener('input', () => { fitType.value = 'custom'; updateControls(); calculate(); });
  interference.addEventListener('input', () => { updateControls(); calculate(); });
  nominal.addEventListener('input', calculate);
  reference.addEventListener('change', calculate);
  form.addEventListener('submit', calculate);
  $('copyResult').addEventListener('click', async () => {
    const text = resultPanel.dataset.copy || '';
    const button = $('copyResult');
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = 'Copiado ✓';
    } catch (_) {
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed'; area.style.opacity = '0';
      document.body.appendChild(area); area.select();
      const ok = document.execCommand('copy'); area.remove();
      button.textContent = ok ? 'Copiado ✓' : 'No se pudo copiar';
    }
    window.setTimeout(() => { button.innerHTML = 'Copiar resultados <span aria-hidden="true">▣</span>'; }, 1800);
  });

  const menuToggle = $('menuToggle');
  const nav = $('mainNav');
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menú');
  }));
  $('year').textContent = new Date().getFullYear();
  updateControls();
  calculate();
})();
