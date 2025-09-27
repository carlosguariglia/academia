
const inputNum = document.getElementById('input-num');
const denom = document.getElementById('denom');
const denomOptions = [
  { value: '2', label: '2', op: 'mult' },
  { value: '20', label: '20', op: 'mult' },
  { value: '200', label: '200', op: 'mult' },
  { value: '2000', label: '2.000', op: 'mult' },
  { value: '20000', label: '20.000', op: 'mult' },
  { value: '5', label: '5', op: 'div' },
  { value: '50', label: '50', op: 'div' },
  { value: '500', label: '500', op: 'div' },
  { value: '5000', label: '5.000', op: 'div' },
  { value: '50000', label: '50.000', op: 'div' },
];

function setDenomOptions(op, keepValue) {
  const current = denom.value;
  denom.innerHTML = '';
  const filtered = denomOptions.filter(opt => opt.op === op);
  filtered.forEach(opt => {
    const option = document.createElement('option');
    option.value = opt.value;
    option.textContent = opt.label;
    denom.appendChild(option);
  });
  // Si el valor anterior sigue siendo válido, lo dejamos seleccionado
  if (keepValue && filtered.some(opt => opt.value === current)) {
    denom.value = current;
  }
}
const resultado = document.getElementById('patentes-resultado');

let lastOpValue = null;
let lastOpLabel = '';
let lastInputValue = null;

const operacion = document.getElementById('patentes-operacion');

function formatMiles(num) {
  return num.toLocaleString('es-AR');
}


document.getElementById('btn-mult2').onclick = () => {
  const n = parseInt(inputNum.value);
  if (isNaN(n)) return;
  const mult = n * 2;
  lastOpValue = mult;
  lastOpLabel = `${n} × 2 = ${mult}`;
  lastInputValue = n;
  operacion.innerHTML = `<b>${lastOpLabel}</b>`;
  resultado.innerHTML = '';
  setDenomOptions('mult', true);
  denom.dispatchEvent(new Event('change'));
};

document.getElementById('btn-div2').onclick = () => {
  const n = parseInt(inputNum.value);
  if (isNaN(n)) return;
  const div = n / 2;
  lastOpValue = div;
  lastOpLabel = `${n} ÷ 2 = ${div}`;
  lastInputValue = n;
  operacion.innerHTML = `<b>${lastOpLabel}</b>`;
  resultado.innerHTML = '';
  setDenomOptions('div', true);
  denom.dispatchEvent(new Event('change'));
};

denom.onchange = () => {
  if (lastInputValue === null) return;
  const d = parseInt(denom.value.replace(/\./g, ''));
  if (isNaN(d)) return;
  const res = lastInputValue * d;
  resultado.innerHTML = `Resultado final ($): <b>${formatMiles(res)}</b>`;
};

