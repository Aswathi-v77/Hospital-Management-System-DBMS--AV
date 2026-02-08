async function loadData(type) {
  let url = 'http://localhost:3000';

  if (type === 'doctors') url += '/doctors';
  else if (type === 'appointments') url += '/appointments';
  else if (type === 'receptionists') url += '/receptionists';
  else if (type === 'full') url += '/full-appointments';

  const response = await fetch(url);
  const data = await response.json();

  const table = document.getElementById('dataTable');
  table.innerHTML = '';

  data.forEach(row => {
    const tr = document.createElement('tr');
    row.forEach(col => {
      const td = document.createElement('td');
      td.textContent = col;
      tr.appendChild(td);
    });
    table.appendChild(tr);
  });
}
