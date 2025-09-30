/* Vibe Coding Tournament JS */
(function () {
  const API_BASE = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? `http://localhost:${window.location.port || 3000}/api`
    : '/api';

  const form = document.getElementById('waitlistForm');
  const entriesPanel = document.getElementById('entriesPanel');
  const entriesTableWrap = document.getElementById('entriesTableWrap');
  const exportBtn = document.getElementById('exportCsv');
  const countEl = document.getElementById('countSignups');
  const toast = document.getElementById('toast');
  const yearEl = document.getElementById('year');
  const submitBtn = document.getElementById('submitBtn');

  yearEl.textContent = new Date().getFullYear();

  const STORAGE_KEY = 'vibe_waitlist_entries_v1';
  let useLocalStorage = false; // Will switch to true if API fails

  function getEntries() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.warn('Failed to parse entries from storage', e);
      return [];
    }
  }

  function setEntries(arr) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
  }

  async function updateCount() {
    try {
      const response = await fetch(`${API_BASE}/participants/count`);
      if (response.ok) {
        const data = await response.json();
        if (countEl) countEl.textContent = String(data.count);
        return;
      }
    } catch (error) {
      console.warn('Failed to fetch count from API, using localStorage:', error);
    }
    
    // Fallback to localStorage
    const n = getEntries().length;
    if (countEl) countEl.textContent = String(n);
  }

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function validate(data) {
    const errors = {};

    if (!data.name || data.name.trim().length < 2) {
      errors.name = 'Please enter your full name.';
    }

    if (!data.email) {
      errors.email = 'Email is required.';
    } else {
      const emailOk = /\S+@\S+\.\S+/.test(data.email);
      if (!emailOk) errors.email = 'Enter a valid email.';
    }

    if (!data.nickname || data.nickname.trim().length < 2) {
      errors.nickname = 'Please enter a nickname.';
    }

    if (!data.city || data.city.trim().length < 2) {
      errors.city = 'Please enter your city.';
    }

    if (!data.experience) errors.experience = 'Select your experience level.';
    if (!data.track) errors.track = 'Select a track.';
    if (!data.consent) errors.consent = 'You must agree to receive updates.';

    return errors;
  }

  function renderErrors(errors) {
    const fields = ['name', 'email', 'nickname', 'city', 'experience', 'track', 'consent'];
    fields.forEach((f) => {
      const small = form.querySelector(`small[data-for="${f}"]`);
      if (small) small.textContent = errors[f] || '';
    });
  }

  function clearForm() {
    form.reset();
  }

  function toCSV(rows) {
    const headers = ['timestamp', 'name', 'email', 'nickname', 'city', 'github', 'experience', 'track', 'timezone'];
    const esc = (s) => '"' + String(s ?? '').replace(/"/g, '""') + '"';
    const lines = [headers.map(esc).join(',')];
    rows.forEach((r) => {
      lines.push(headers.map((h) => esc(r[h])).join(','));
    });
    return lines.join('\n');
  }

  function download(filename, text) {
    const blob = new Blob([text], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function renderTable() {
    const entries = getEntries();
    if (entries.length === 0) {
      entriesTableWrap.innerHTML = '<p class="form-meta">No entries yet.</p>';
      return;
    }
    const columns = ['Nickname', 'Name', 'Email', 'City', 'Experience', 'Track', 'Timezone', 'GitHub', 'Submitted'];
    const html = [
      '<div class="table-wrap">',
      '<table class="table">',
      '<thead><tr>',
      ...columns.map((c) => `<th>${c}</th>`),
      '</tr></thead>',
      '<tbody>',
      ...entries.map((e) => `
        <tr>
          <td><strong>${escapeHtml(e.nickname)}</strong></td>
          <td>${escapeHtml(e.name)}</td>
          <td>${escapeHtml(e.email)}</td>
          <td>${escapeHtml(e.city)}</td>
          <td>${escapeHtml(e.experience)}</td>
          <td>${escapeHtml(e.track)}</td>
          <td>${escapeHtml(e.timezone || '')}</td>
          <td>${escapeHtml(e.github || '')}</td>
          <td>${new Date(e.timestamp).toLocaleString()}</td>
        </tr>`),
      '</tbody></table></div>'
    ].join('');
    entriesTableWrap.innerHTML = html;
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"]+/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      nickname: form.nickname.value.trim(),
      city: form.city.value.trim(),
      github: form.github.value.trim(),
      experience: form.experience.value,
      track: form.track.value,
      timezone: form.timezone.value.trim(),
      consent: form.consent.checked,
      timestamp: Date.now(),
    };

    const errors = validate(data);
    renderErrors(errors);
    if (Object.keys(errors).length > 0) return;

    // Disable submit button
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';

    try {
      // Try to submit to API first
      const response = await fetch(`${API_BASE}/participants`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const result = await response.json();
        updateCount();
        clearForm();
        showToast('✓ Successfully added to waitlist!');
        
        // Also save to localStorage as backup
        const entries = getEntries();
        entries.unshift(data);
        setEntries(entries);
        renderTable();
        
        if (!entriesPanel.open) entriesPanel.open = true;
      } else {
        const error = await response.json();
        if (response.status === 409) {
          showToast('You\'re already on the waitlist with this email.');
        } else {
          throw new Error(error.error || 'Failed to submit');
        }
      }
    } catch (error) {
      console.warn('API submission failed, saving locally:', error);
      
      // Fallback to localStorage
      const entries = getEntries();
      const exists = entries.some((x) => x.email.toLowerCase() === data.email.toLowerCase());
      if (exists) {
        showToast('You\'re already on the waitlist with this email.');
      } else {
        entries.unshift(data);
        setEntries(entries);
        updateCount();
        renderTable();
        clearForm();
        showToast('Added to waitlist (saved locally)!');
        
        if (!entriesPanel.open) entriesPanel.open = true;
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Join waitlist';
    }
  });

  exportBtn.addEventListener('click', () => {
    const entries = getEntries();
    if (entries.length === 0) {
      showToast('No entries to export.');
      return;
    }
    const csv = toCSV(entries);
    const date = new Date().toISOString().slice(0,10);
    download(`vibe-waitlist-${date}.csv`, csv);
  });

  // initial paint
  updateCount();
  renderTable();
})();
