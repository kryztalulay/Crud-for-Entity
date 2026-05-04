let records = [
  { id: 1, name: 'Maria Santos',   age: 20, gender: 'Female', email: 'maria@email.com', status: 'Active'   },
  { id: 2, name: 'Juan dela Cruz', age: 22, gender: 'Male',   email: 'juan@email.com',  status: 'Active'   },
  { id: 3, name: 'Ana Reyes',      age: 19, gender: 'Female', email: 'ana@email.com',   status: 'Inactive' },
];

let nextId = 4, editId = null, delId = null, toastTimer;

function render() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  const body  = document.getElementById('tableBody');
  const empty = document.getElementById('emptyMsg');
  const filtered = records.filter(r =>
    r.name.toLowerCase().includes(q) || r.email.toLowerCase().includes(q)
  );

  document.getElementById('countRow').textContent =
    filtered.length + ' record' + (filtered.length !== 1 ? 's' : '');

  if (!filtered.length) { body.innerHTML = ''; empty.style.display = 'block'; return; }
  empty.style.display = 'none';

  body.innerHTML = filtered.map(r => `
    <tr>
      <td class="td-id">${r.id}</td>
      <td class="td-name">${esc(r.name)}</td>
      <td>${r.age}</td>
      <td><span class="badge badge-${r.gender}">${r.gender}</span></td>
      <td style="font-size:12px;color:#7a6a55;">${esc(r.email)}</td>
      <td><span class="badge badge-${r.status}">${r.status}</span></td>
      <td>
        <button class="act-btn btn-edit"   onclick="startEdit(${r.id})">Edit</button>
        <button class="act-btn btn-delete" onclick="startDelete(${r.id})">Delete</button>
      </td>
    </tr>
  `).join('');
}

function openForm() {
  editId = null;
  clearForm();
  document.getElementById('modalTitle').textContent   = 'Add New Record';
  document.getElementById('submitLabel').textContent  = 'Save';
  document.getElementById('formModal').classList.add('open');
}

function closeForm() {
  document.getElementById('formModal').classList.remove('open');
}

function submitForm() {
  const name   = document.getElementById('fName').value.trim();
  const age    = parseInt(document.getElementById('fAge').value);
  const gender = document.getElementById('fGender').value;
  const email  = document.getElementById('fEmail').value.trim();
  const status = document.getElementById('fStatus').value;

  if (!name || !age || !gender || !email) { showToast('Fill in all fields.'); return; }

  if (editId !== null) {
    const i = records.findIndex(r => r.id === editId);
    records[i] = { id: editId, name, age, gender, email, status };
    showToast('Record updated.');
  } else {
    records.push({ id: nextId++, name, age, gender, email, status });
    showToast('Record added.');
  }

  closeForm(); render();
}

function startEdit(id) {
  const r = records.find(x => x.id === id);
  editId = id;
  document.getElementById('fName').value   = r.name;
  document.getElementById('fAge').value    = r.age;
  document.getElementById('fGender').value = r.gender;
  document.getElementById('fEmail').value  = r.email;
  document.getElementById('fStatus').value = r.status;
  document.getElementById('modalTitle').textContent  = 'Edit Record';
  document.getElementById('submitLabel').textContent = 'Update';
  document.getElementById('formModal').classList.add('open');
}

function startDelete(id) {
  delId = id;
  const r = records.find(x => x.id === id);
  document.getElementById('delMsg').innerHTML =
    `Delete <strong>${esc(r.name)}</strong>? This cannot be undone.`;
  document.getElementById('delModal').classList.add('open');
}

function confirmDelete() {
  records = records.filter(r => r.id !== delId);
  closeDelModal(); render();
  showToast('Record deleted.');
}

function closeDelModal() {
  delId = null;
  document.getElementById('delModal').classList.remove('open');
}

function clearForm() {
  ['fName','fAge','fEmail'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('fGender').value = '';
  document.getElementById('fStatus').value = 'Active';
}

function esc(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

['formModal','delModal'].forEach(id => {
  document.getElementById(id).addEventListener('click', function(e) {
    if (e.target === this) this.classList.remove('open');
  });
});

render();