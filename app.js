const today = new Date().toISOString().slice(0, 10);
const measuredDate = document.getElementById('measuredDate');
const processedDate = document.getElementById('processedDate');
measuredDate.value = today;
processedDate.value = today;

const inputs = Array.from(document.querySelectorAll('input'));
const horizontalPreview = document.getElementById('horizontalPreview');
const verticalPreview = document.getElementById('verticalPreview');
const clock = document.getElementById('clock');
const paramDialog = document.getElementById('paramDialog');
const openParams = document.getElementById('openParams');
const reportSection = document.getElementById('reportSection');
const reportOutput = document.getElementById('reportOutput');
const printReport = document.getElementById('printReport');

function randomSeries(count, maxAbs) {
  return Array.from({ length: count }, () =>
    Math.round((Math.random() * 2 - 1) * maxAbs)
  );
}

function drawSeries(container, title, values) {
  const template = document.getElementById('lineTemplate');
  const svg = template.content.firstElementChild.cloneNode(true);
  svg.innerHTML = '';

  const width = 1200;
  const height = 180;
  const padding = 40;
  const mid = height / 2;
  const step = (width - 2 * padding) / (values.length - 1);

  const axis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  axis.setAttribute('x1', padding);
  axis.setAttribute('y1', mid);
  axis.setAttribute('x2', width - padding);
  axis.setAttribute('y2', mid);
  axis.setAttribute('stroke', '#000');
  svg.appendChild(axis);

  const scale = 12;
  const points = values
    .map((v, i) => `${padding + i * step},${mid - v * scale}`)
    .join(' ');

  const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
  poly.setAttribute('points', points);
  poly.setAttribute('fill', 'none');
  poly.setAttribute('stroke', '#2d45fa');
  poly.setAttribute('stroke-width', '2');
  svg.appendChild(poly);

  values.forEach((v, i) => {
    const x = padding + i * step;
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('cx', x);
    dot.setAttribute('cy', mid - v * scale);
    dot.setAttribute('r', '3');
    dot.setAttribute('fill', '#111');
    svg.appendChild(dot);

    const txt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    txt.textContent = String(v);
    txt.setAttribute('x', x - 4);
    txt.setAttribute('y', mid - v * scale - 8);
    txt.setAttribute('font-size', '12');
    svg.appendChild(txt);
  });

  const cap = document.createElement('h3');
  cap.textContent = title;

  container.innerHTML = '';
  container.appendChild(cap);
  container.appendChild(svg);
}

function buildModel() {
  const countA = Number(document.getElementById('countA').value);
  const countB = Number(document.getElementById('countB').value);
  const count = Math.min(countA, countB);

  return {
    count,
    countA,
    countB,
    distA: Number(document.getElementById('distA').value),
    distB: Number(document.getElementById('distB').value),
    measuredBy: document.getElementById('measuredBy').value,
    processedBy: document.getElementById('processedBy').value,
    measuredDate: measuredDate.value,
    processedDate: processedDate.value,
    region: document.getElementById('region').value,
    district: document.getElementById('district').value,
    jobNo: document.getElementById('jobNo').value,
    action: document.getElementById('action').value,
    horizontalA: randomSeries(count, 3),
    horizontalB: randomSeries(count, 3),
    verticalA: randomSeries(count, 5),
    verticalB: randomSeries(count, 5),
    gauge: randomSeries(count, 8)
  };
}

function maxAbs(arr) {
  return Math.max(...arr.map((n) => Math.abs(n)));
}

function evaluate(model) {
  const tolHorizontal = Number(document.getElementById('tolHorizontal').value);
  const tolVertical = Number(document.getElementById('tolVertical').value);
  const tolGauge = Number(document.getElementById('tolGauge').value);

  const hMax = Math.max(maxAbs(model.horizontalA), maxAbs(model.horizontalB));
  const vMax = Math.max(maxAbs(model.verticalA), maxAbs(model.verticalB));
  const gMax = maxAbs(model.gauge);

  return {
    tolHorizontal,
    tolVertical,
    tolGauge,
    hMax,
    vMax,
    gMax,
    passHorizontal: hMax <= tolHorizontal,
    passVertical: vMax <= tolVertical,
    passGauge: gMax <= tolGauge
  };
}

function buildReport(model, result) {
  const conclusion =
    result.passHorizontal && result.passVertical && result.passGauge
      ? 'VYHOVUJE'
      : 'NEVYHOVUJE';

  return [
    'TECHNICKÁ SPRÁVA – GEODETICKÁ KONTROLA ŽERIAVOVEJ DRÁHY',
    '======================================================',
    `Dátum zamerania: ${model.measuredDate}`,
    `Dátum spracovania: ${model.processedDate}`,
    `Zameral: ${model.measuredBy}`,
    `Spracoval: ${model.processedBy}`,
    `Kraj/Okres: ${model.region} / ${model.district}`,
    `Zákazka: ${model.jobNo}`,
    `Akcia: ${model.action}`,
    '',
    `Počet stožiarov A/B: ${model.countA}/${model.countB}`,
    `Vzdialenosť stožiarov A/B [mm]: ${model.distA}/${model.distB}`,
    '',
    'Vyhodnotenie tolerancií:',
    `- Smerové odchýlky: max ${result.hMax} mm (limit ${result.tolHorizontal} mm) → ${result.passHorizontal ? 'OK' : 'MIMO LIMIT'}`,
    `- Výškové odchýlky: max ${result.vMax} mm (limit ${result.tolVertical} mm) → ${result.passVertical ? 'OK' : 'MIMO LIMIT'}`,
    `- Rozchod: max ${result.gMax} mm (limit ${result.tolGauge} mm) → ${result.passGauge ? 'OK' : 'MIMO LIMIT'}`,
    '',
    `Záver: Žeriavová dráha ${conclusion}.`,
    '',
    'Poznámka: Limitné hodnoty si vieš upraviť v dialógu PARAMETRE pred generovaním.'
  ].join('\n');
}

function render() {
  const model = buildModel();
  drawSeries(horizontalPreview, "Koľaj 'A' + 'B' (smer)", model.horizontalA);
  drawSeries(verticalPreview, "Koľaj 'A' + 'B' (výška)", model.verticalA);
  return model;
}

inputs.forEach((input) => input.addEventListener('change', render));

openParams.addEventListener('click', () => {
  paramDialog.showModal();
});

paramDialog.addEventListener('close', () => {
  if (paramDialog.returnValue === 'cancel') {
    return;
  }

  const model = buildModel();
  const result = evaluate(model);
  reportOutput.textContent = buildReport(model, result);
  reportSection.classList.remove('hidden');
  reportSection.scrollIntoView({ behavior: 'smooth' });
});

printReport.addEventListener('click', () => {
  window.print();
});

function tickClock() {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat('sk-SK', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
  clock.textContent = fmt.format(now);
}

setInterval(tickClock, 1000);
tickClock();
render();
