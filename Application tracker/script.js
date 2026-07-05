// --- Data ---
const COLUMNS = ['Applied', 'Interview', 'Offer', 'Rejected'];

let apps = [
  { id: 1, company: 'Stripe',  role: 'Frontend Engineer', type: 'Remote',  status: 'Applied',   date: 'Jun 12' },
  { id: 2, company: 'Linear',  role: 'Product Designer',  type: 'Hybrid',  status: 'Interview', date: 'Jun 10' },
  { id: 3, company: 'Vercel',  role: 'DevRel Engineer',   type: 'Remote',  status: 'Applied',   date: 'Jun 9'  },
  { id: 4, company: 'Notion',  role: 'Software Engineer', type: 'On-site', status: 'Offer',     date: 'Jun 5'  },
  { id: 5, company: 'Figma',   role: 'Growth Engineer',   type: 'Remote',  status: 'Rejected',  date: 'Jun 2'  },
];
let nextId = 6;
let editId = null;


// --- Render ---
function render() {
  renderStats();
  renderBoard();
}

function renderStats() {
  const total      = apps.length;
  const interviews = apps.filter(a => a.status === 'Interview').length;
  const offers     = apps.filter(a => a.status === 'Offer').length;
  const rate       = total ? Math.round((offers / total) * 100) : 0;

  document.getElementById('stats').innerHTML = `
    <div class="stat"><div class="stat-label">Total</div><div class="stat-value">${total}</div></div>
    <div class="stat"><div class="stat-label">Interviews</div><div class="stat-value">${interviews}</div></div>
    <div class="stat"><div class="stat-label">Offers</div><div class="stat-value">${offers}</div></div>
    <div class="stat"><div class="stat-label">Offer rate</div><div class="stat-value">${rate}%</div></div>
  `;
}

function renderBoard() {
  document.getElementById('board').innerHTML = COLUMNS.map(col => {
    const colApps = apps.filter(a => a.status === col);
    const cards = colApps.length
      ? colApps.map(a => `
          <div class="card" onclick="editApp(${a.id})">
            <div class="card-company">${a.company}</div>
            <div class="card-role">${a.role}</div>
            <div class="card-meta">
              <span class="tag tag-${a.type.replace(' ', '-')}">${a.type}</span>
              <span class="date">${a.date}</span>
            </div>
          </div>`).join('')
      : `<div class="empty">No applications yet</div>`;

    return `
      <div class="col">
        <div class="col-header">
          <span class="col-title">${col}</span>
          <span class="col-count">${colApps.length}</span>
        </div>
        ${cards}
      </div>`;
  }).join('');
}


// --- Modal ---
function openModal(id = null) {
  editId = id;
  const a = id ? apps.find(x => x.id === id) : null;
  document.getElementById('modal-title').textContent = id ? 'Edit Application' : 'New Application';
  document.getElementById('f-company').value = a ? a.company : '';
  document.getElementById('f-role').value    = a ? a.role    : '';
  document.getElementById('f-type').value    = a ? a.type    : 'Remote';
  document.getElementById('f-status').value  = a ? a.status  : 'Applied';
  document.getElementById('modal-bg').classList.add('open');
}

function closeModal() {
  document.getElementById('modal-bg').classList.remove('open');
  editId = null;
}

function saveApp() {
  const company = document.getElementById('f-company').value.trim();
  const role    = document.getElementById('f-role').value.trim();
  if (!company || !role) return alert('Please fill in company and role.');

  const type   = document.getElementById('f-type').value;
  const status = document.getElementById('f-status').value;
  const today  = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  if (editId) {
    const idx = apps.findIndex(a => a.id === editId);
    apps[idx] = { ...apps[idx], company, role, type, status };
  } else {
    apps.push({ id: nextId++, company, role, type, status, date: today });
  }

  closeModal();
  render();
}

function editApp(id) { openModal(id); }

// Close modal on backdrop click
document.getElementById('modal-bg').addEventListener('click', e => {
  if (e.target.id === 'modal-bg') closeModal();
});


// --- Init ---
render();