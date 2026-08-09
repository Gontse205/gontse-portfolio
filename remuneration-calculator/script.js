const formatter = new Intl.NumberFormat('en-ZA', {
  style: 'currency',
  currency: 'ZAR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const form = document.getElementById('calculatorForm');
const resetButton = document.getElementById('resetButton');
const validationMessage = document.getElementById('validationMessage');

const grossRemunerationEl = document.getElementById('grossRemuneration');
const totalDeductionsEl = document.getElementById('totalDeductions');
const netRemunerationEl = document.getElementById('netRemuneration');
const annualRemunerationEl = document.getElementById('annualRemuneration');
const breakdownChart = document.getElementById('breakdownChart');

const inputIds = [
  'basicSalary',
  'housingAllowance',
  'transportAllowance',
  'otherAllowance',
  'bonus',
  'overtime',
  'deductions'
];

const getNumber = (id) => {
  const input = document.getElementById(id);
  return Math.max(0, parseFloat(input.value) || 0);
};

const formatValue = (value) => formatter.format(value);

const renderResults = ({ gross, deductions, net, annual }) => {
  grossRemunerationEl.textContent = formatValue(gross);
  totalDeductionsEl.textContent = formatValue(deductions);
  netRemunerationEl.textContent = formatValue(net);
  annualRemunerationEl.textContent = formatValue(annual);
};

const createBreakdownBar = (label, value, percentage) => {
  const wrapper = document.createElement('div');
  wrapper.className = 'breakdown-row';

  const labelEl = document.createElement('span');
  labelEl.textContent = `${label} — ${formatValue(value)}`;

  const bar = document.createElement('div');
  bar.className = 'breakdown-bar';

  const fill = document.createElement('div');
  fill.className = 'breakdown-fill';
  fill.style.width = `${Math.min(100, Math.max(0, percentage))}%`;

  const valueText = document.createElement('div');
  valueText.className = 'breakdown-value';
  valueText.textContent = `${percentage.toFixed(1)}% of gross`;

  bar.appendChild(fill);
  wrapper.append(labelEl, bar, valueText);
  return wrapper;
};

const renderChart = ({ basic, housing, transport, other, bonus, overtime, deductions, gross }) => {
  breakdownChart.innerHTML = '';
  const ratio = gross > 0 ? (value) => (value / gross) * 100 : () => 0;

  breakdownChart.appendChild(createBreakdownBar('Basic salary', basic, ratio(basic)));
  breakdownChart.appendChild(createBreakdownBar('Housing allowance', housing, ratio(housing)));
  breakdownChart.appendChild(createBreakdownBar('Transport allowance', transport, ratio(transport)));
  breakdownChart.appendChild(createBreakdownBar('Other allowances', other, ratio(other)));
  breakdownChart.appendChild(createBreakdownBar('Bonus', bonus, ratio(bonus)));
  breakdownChart.appendChild(createBreakdownBar('Overtime', overtime, ratio(overtime)));
  breakdownChart.appendChild(createBreakdownBar('Deductions', deductions, ratio(deductions)));
};

const validateInputs = () => {
  const messages = [];
  inputIds.forEach((id) => {
    const value = document.getElementById(id).value;
    if (value.trim() === '') return;
    if (Number(value) < 0) {
      messages.push('Please enter only positive numbers.');
    }
  });
  return [...new Set(messages)];
};

const calculateRemuneration = () => {
  const basic = getNumber('basicSalary');
  const housing = getNumber('housingAllowance');
  const transport = getNumber('transportAllowance');
  const other = getNumber('otherAllowance');
  const bonus = getNumber('bonus');
  const overtime = getNumber('overtime');
  const deductions = getNumber('deductions');

  const gross = basic + housing + transport + other + bonus + overtime;
  const net = Math.max(0, gross - deductions);
  const annual = net * 12;

  renderResults({ gross, deductions, net, annual });
  renderChart({ basic, housing, transport, other, bonus, overtime, deductions, gross });
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  validationMessage.textContent = '';
  const errors = validateInputs();
  if (errors.length) {
    validationMessage.textContent = errors.join(' ');
    return;
  }
  calculateRemuneration();
});

resetButton.addEventListener('click', () => {
  inputIds.forEach((id) => {
    document.getElementById(id).value = '';
  });
  validationMessage.textContent = '';
  renderResults({ gross: 0, deductions: 0, net: 0, annual: 0 });
  breakdownChart.innerHTML = '';
});

window.addEventListener('DOMContentLoaded', () => {
  calculateRemuneration();
});
