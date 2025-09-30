/* Participants Page JS */
(function () {
  const API_BASE = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? `http://localhost:${window.location.port || 3000}/api`
    : '/api';

  const tableBody = document.getElementById('participantsTableBody');
  const totalCountEl = document.getElementById('totalCount');
  const loadingState = document.getElementById('loadingState');
  const errorState = document.getElementById('errorState');
  const tableContainer = document.getElementById('tableContainer');
  const searchInput = document.getElementById('searchInput');
  const refreshBtn = document.getElementById('refreshBtn');
  const yearEl = document.getElementById('year');
  const noResults = document.getElementById('noResults');

  let allParticipants = [];
  let filteredParticipants = [];

  yearEl.textContent = new Date().getFullYear();

  function showLoading() {
    loadingState.style.display = 'block';
    errorState.style.display = 'none';
    tableContainer.style.display = 'none';
  }

  function showError(message) {
    loadingState.style.display = 'none';
    errorState.style.display = 'block';
    tableContainer.style.display = 'none';
    errorState.querySelector('.error-message').textContent = message;
  }

  function showTable() {
    loadingState.style.display = 'none';
    errorState.style.display = 'none';
    tableContainer.style.display = 'block';
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }

  function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function renderParticipants(participants) {
    if (participants.length === 0) {
      tableBody.innerHTML = '';
      noResults.style.display = 'block';
      return;
    }

    noResults.style.display = 'none';
    
    const html = participants.map((p, index) => `
      <tr>
        <td>${index + 1}</td>
        <td><strong>${escapeHtml(p.nickname)}</strong></td>
        <td>${escapeHtml(p.name)}</td>
        <td>${escapeHtml(p.city)}</td>
        <td>${escapeHtml(p.email)}</td>
        <td><span class="badge">${escapeHtml(p.experience)}</span></td>
        <td><span class="badge track">${escapeHtml(p.track)}</span></td>
        <td>${escapeHtml(p.timezone || 'N/A')}</td>
        <td>${p.github ? `<a href="${escapeHtml(p.github)}" target="_blank" rel="noopener">Link</a>` : 'N/A'}</td>
        <td>${formatDate(p.created_at)}</td>
      </tr>
    `).join('');

    tableBody.innerHTML = html;
  }

  function filterParticipants(query) {
    if (!query.trim()) {
      filteredParticipants = allParticipants;
    } else {
      const lowerQuery = query.toLowerCase();
      filteredParticipants = allParticipants.filter(p => 
        p.name.toLowerCase().includes(lowerQuery) ||
        p.nickname.toLowerCase().includes(lowerQuery) ||
        p.city.toLowerCase().includes(lowerQuery) ||
        p.email.toLowerCase().includes(lowerQuery)
      );
    }
    renderParticipants(filteredParticipants);
  }

  async function loadParticipants() {
    showLoading();
    
    try {
      const response = await fetch(`${API_BASE}/participants`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      allParticipants = data.participants || [];
      filteredParticipants = allParticipants;
      
      totalCountEl.textContent = data.count || 0;
      
      showTable();
      renderParticipants(filteredParticipants);
      
    } catch (error) {
      console.error('Failed to load participants:', error);
      showError(`Failed to load participants: ${error.message}`);
    }
  }

  // Event listeners
  searchInput.addEventListener('input', (e) => {
    filterParticipants(e.target.value);
  });

  refreshBtn.addEventListener('click', () => {
    searchInput.value = '';
    loadParticipants();
  });

  // Initial load
  loadParticipants();

  // Auto-refresh every 30 seconds
  setInterval(loadParticipants, 30000);
})();
