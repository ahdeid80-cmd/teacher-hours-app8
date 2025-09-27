let entries = JSON.parse(localStorage.getItem('entries') || '[]');

const form = document.getElementById('entry-form');
const tableBody = document.querySelector('#summary-table tbody');
const totalHoursCell = document.getElementById('total-hours');
const totalAmountCell = document.getElementById('total-amount');
const ctx = document.getElementById('summaryChart').getContext('2d');

function updateTable() {
  tableBody.innerHTML = '';
  const summary = {};
  let totalHours = 0;
  let totalAmount = 0;

  entries.forEach(e => {
    const key = e.institute + '|' + e.type;
    if (!summary[key]) summary[key] = {hours: 0, amount: 0, type: e.type, institute: e.institute};
    summary[key].hours += Number(e.hours);
    summary[key].amount += Number(e.hours) * Number(e.rate);
    totalHours += Number(e.hours);
    totalAmount += Number(e.hours) * Number(e.rate);
  });

  Object.values(summary).forEach(e => {
    const tr = document.createElement('tr');
    tr.className = e.type;
    tr.innerHTML = `
      <td>${e.institute}</td>
      <td>${e.type}</td>
      <td>${e.hours}</td>
      <td>${e.amount.toFixed(2)}</td>
    `;
    tableBody.appendChild(tr);
  });

  totalHoursCell.textContent = totalHours;
  totalAmountCell.textContent = totalAmount.toFixed(2);

  // تحديث الرسم البياني
  const labels = Object.values(summary).map(e => e.institute + ' (' + e.type + ')');
  const data = Object.values(summary).map(e => e.amount);

  if (window.chart) window.chart.destroy();
  window.chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'المبلغ الكلي لكل معهد',
        data: data,
        backgroundColor: Object.values(summary).map(e => e.type === 'رسمي' ? '#c8e6c9' : '#b3e5fc')
      }]
    },
    options: {
      responsive: true,
      plugins: {legend: {display: false}}
    }
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const entry = {
    date: document.getElementById('date').value,
    institute: document.getElementById('institute').value,
    type: document.getElementById('type').value,
    hours: document.getElementById('hours').value,
    rate: document.getElementById('rate').value
  };
  entries.push(entry);
  localStorage.setItem('entries', JSON.stringify(entries));
  form.reset();
  updateTable();
});

updateTable();
