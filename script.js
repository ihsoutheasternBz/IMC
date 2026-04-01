const form        = document.getElementById('imc-form');
const resultCard  = document.getElementById('result-card');
const resultValue = document.getElementById('result-value');
const resultBadge = document.getElementById('result-badge');
const resultDesc  = document.getElementById('result-description');
const gaugeNeedle = document.getElementById('gauge-needle');
const btnRecalc   = document.getElementById('btn-recalcular');

const categories = [
  {
    max: 18.5,
    label: 'Abaixo do Peso',
    badge: 'badge-blue',
    row: 'row-abaixo',
    description: 'Seu peso está abaixo do recomendado. Considere consultar um nutricionista para avaliar sua alimentação e garantir os nutrientes necessários.',
    needleAngle: -80,
  },
  {
    max: 25,
    label: 'Peso Normal',
    badge: 'badge-green',
    row: 'row-normal',
    description: 'Parabéns! Seu peso está dentro da faixa saudável. Continue mantendo hábitos alimentares equilibrados e praticando atividade física regularmente.',
    needleAngle: -45,
  },
  {
    max: 30,
    label: 'Sobrepeso',
    badge: 'badge-yellow',
    row: 'row-sobrepeso',
    description: 'Você está na faixa de sobrepeso. Pequenas mudanças na alimentação e no nível de atividade física podem fazer uma grande diferença.',
    needleAngle: -10,
  },
  {
    max: 35,
    label: 'Obesidade Grau I',
    badge: 'badge-orange',
    row: 'row-obesidade1',
    description: 'Obesidade Grau I. É recomendado buscar orientação médica e nutricional para estabelecer um plano de emagrecimento saudável.',
    needleAngle: 18,
  },
  {
    max: 40,
    label: 'Obesidade Grau II',
    badge: 'badge-red',
    row: 'row-obesidade2',
    description: 'Obesidade Grau II. Consulte um médico com urgência para avaliação dos riscos à saúde e tratamento adequado.',
    needleAngle: 45,
  },
  {
    max: Infinity,
    label: 'Obesidade Grau III',
    badge: 'badge-darkred',
    row: 'row-obesidade3',
    description: 'Obesidade Grau III (Mórbida). É fundamental buscar acompanhamento médico especializado imediatamente.',
    needleAngle: 75,
  },
];

function getCategory(imc) {
  return categories.find(c => imc < c.max);
}

function highlightTableRow(rowClass) {
  document.querySelectorAll('tbody tr').forEach(tr => tr.classList.remove('highlighted-row'));
  const row = document.querySelector(`.${rowClass}`);
  if (row) row.classList.add('highlighted-row');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const peso   = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value);

  if (!peso || !altura || peso <= 0 || altura <= 0) return;

  const imc = peso / (altura * altura);
  const cat = getCategory(imc);

  // Update value
  resultValue.textContent = imc.toFixed(1);

  // Update badge
  resultBadge.textContent = cat.label;
  resultBadge.className   = `result-badge ${cat.badge}`;

  // Update description
  resultDesc.textContent = cat.description;

  // Move needle
  gaugeNeedle.style.transform = `translateX(-50%) rotate(${cat.needleAngle}deg)`;

  // Highlight table row
  highlightTableRow(cat.row);

  // Show result
  form.closest('.form-card').classList.add('hidden');
  resultCard.classList.remove('hidden');
  resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

btnRecalc.addEventListener('click', () => {
  resultCard.classList.add('hidden');
  form.closest('.form-card').classList.remove('hidden');
  document.getElementById('peso').value   = '';
  document.getElementById('altura').value = '';
  document.getElementById('peso').focus();
  document.querySelectorAll('tbody tr').forEach(tr => tr.classList.remove('highlighted-row'));
});
