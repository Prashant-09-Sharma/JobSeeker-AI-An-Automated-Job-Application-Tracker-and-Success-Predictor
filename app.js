// Load page modules dynamically
const scripts = ['pages/dashboard.js','pages/applications.js','pages/predictor.js','pages/interview.js','pages/settings.js'];
let loaded = 0;
scripts.forEach(src => {
  const s = document.createElement('script');
  s.src = src;
  s.onload = () => { loaded++; if (loaded === scripts.length) init(); };
  document.head.appendChild(s);
});

const pageRenderers = {
  dashboard: () => renderDashboard(),
  applications: () => renderApplications(),
  predictor: () => renderPredictor(),
  interview: () => renderInterview(),
  settings: () => renderSettings()
};

function navigate(page) {
  const main = document.getElementById('mainContent');
  main.innerHTML = pageRenderers[page]();
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.querySelector(`[data-page="${page}"]`).classList.add('active');
  // Animate sparklines if present
  requestAnimationFrame(() => {
    initSparklines('sparkline');
    initSparklines('sparkline2');
    // Close mobile sidebar
    document.querySelector('.sidebar').classList.remove('open');
  });
  history.pushState({ page }, '', `#${page}`);
}

function initSparklines(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = '';
  const values = [30,45,35,60,50,70,65,80,75,90,85,78];
  values.forEach((v, i) => {
    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.style.height = '0px';
    el.appendChild(bar);
    setTimeout(() => { bar.style.height = (v * 0.4) + 'px'; }, i * 60);
  });
}

function init() {
  const hash = location.hash.replace('#','') || 'dashboard';
  navigate(hash);

  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(item.dataset.page);
    });
  });

  window.addEventListener('popstate', (e) => {
    if (e.state && e.state.page) navigate(e.state.page);
  });

  // Add click handlers for checklist items
  document.addEventListener('click', (e) => {
    if (e.target.closest('.check-box')) {
      e.target.closest('.check-box').classList.toggle('checked');
      const icon = e.target.closest('.check-box').querySelector('.material-icons-outlined');
      if (icon) icon.style.opacity = e.target.closest('.check-box').classList.contains('checked') ? '1' : '0';
    }
    if (e.target.closest('.persona-tag')) {
      e.target.closest('.persona-tags').querySelectorAll('.persona-tag').forEach(t => t.classList.remove('active'));
      e.target.closest('.persona-tag').classList.add('active');
    }
  });
}
