document.addEventListener('DOMContentLoaded', () => {
  const serviceGrid = document.getElementById('service-grid');
  const searchInput = document.getElementById('service-search');
  const filterButtons = document.querySelectorAll('.filter-btn');
  let allServices = [];
  let activeFilter = 'All';

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  async function fetchServices() {
    if (!serviceGrid) return;
    try {
      const response = await fetch('/api/services');
      if (!response.ok) throw new Error('Unable to load services');
      allServices = await response.json();
      const total = document.getElementById('catalog-total');
      const count = document.getElementById('service-count');
      if (total) total.textContent = String(allServices.length).padStart(2, '0');
      if (count) count.textContent = String(allServices.length).padStart(2, '0');
      renderServices();
    } catch (error) {
      serviceGrid.innerHTML = '<div class="loading-card">Could not load services. Please refresh the page.</div>';
    }
  }

  function renderServices() {
    if (!serviceGrid) return;
    const query = (searchInput?.value || '').trim().toLowerCase();
    const filtered = allServices.filter((service) => {
      const matchesCategory = activeFilter === 'All' || service.category === activeFilter;
      const matchesSearch = `${service.serviceName} ${service.category} ${service.pricingModel}`.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
    if (!filtered.length) {
      serviceGrid.innerHTML = '<div class="loading-card">No services match your search.</div>';
      return;
    }
    serviceGrid.innerHTML = filtered.map((service) => {
      const accent = ['violet', 'amber', 'green', 'blue'][service.serviceId - 1] || 'blue';
      const symbol = ['EC2', 'λ', 'S3', 'CR'][service.serviceId - 1] || '☁';
      return `<article class="service-card">
        <div class="service-card-top"><span class="service-symbol ${accent}">${symbol}</span><span class="category-pill ${service.category === 'PaaS' ? 'paas' : ''}">${escapeHTML(service.category)}</span></div>
        <h3>${escapeHTML(service.serviceName)}</h3>
        <span class="service-provider">${service.serviceId === 4 ? 'Google Cloud' : 'Amazon Web Services'}</span>
        <p class="service-description">${escapeHTML(service.serviceName)} is available in the enterprise cloud catalog. Review its category and pricing model below.</p>
        <div class="service-meta"><div><span>PRICING MODEL</span><b>${escapeHTML(service.pricingModel)}</b></div><span class="service-id">ID · ${String(service.serviceId).padStart(3, '0')}</span></div>
      </article>`;
    }).join('');
  }

  if (serviceGrid) {
    fetchServices();
    searchInput?.addEventListener('input', renderServices);
    filterButtons.forEach((button) => button.addEventListener('click', () => {
      activeFilter = button.dataset.filter;
      filterButtons.forEach((item) => item.classList.toggle('selected', item === button));
      renderServices();
    }));
  }

  async function fetchStatus() {
    const json = document.getElementById('status-json');
    if (!json) return;
    const title = document.getElementById('status-title');
    const subtitle = document.getElementById('status-subtitle');
    const badge = document.getElementById('status-badge');
    try {
      const response = await fetch('/api/status');
      if (!response.ok) throw new Error('Status endpoint returned an error');
      const data = await response.json();
      document.getElementById('detail-status').textContent = data.status;
      document.getElementById('detail-environment').textContent = data.environment;
      document.getElementById('detail-developer').textContent = data.developer;
      title.textContent = data.status === 'Operational' ? 'All systems operational' : data.status;
      subtitle.textContent = 'The Cloud Catalog API is responding successfully.';
      badge.textContent = 'OPERATIONAL';
      json.textContent = JSON.stringify(data, null, 2);
      const overview = document.getElementById('overview-status');
      if (overview) overview.textContent = data.status === 'Operational' ? 'Online' : data.status;
      const healthLabel = document.getElementById('health-label');
      if (healthLabel) healthLabel.textContent = data.status === 'Operational' ? 'All systems operational' : data.status;
    } catch (error) {
      title.textContent = 'Status unavailable';
      subtitle.textContent = 'The status endpoint could not be reached. Try refreshing.';
      badge.textContent = 'CHECK FAILED';
      badge.style.background = '#fff0ed';
      badge.style.color = '#c65b4c';
      json.textContent = JSON.stringify({ error: error.message }, null, 2);
      document.getElementById('detail-status').textContent = 'Unavailable';
    }
  }

  if (document.getElementById('status-json')) {
    fetchStatus();
    document.getElementById('refresh-status')?.addEventListener('click', fetchStatus);
  } else {
    fetch('/api/status').then((r) => r.json()).then((data) => {
      const overview = document.getElementById('overview-status');
      if (overview) overview.textContent = data.status === 'Operational' ? 'Online' : data.status;
    }).catch(() => {});
  }
});
