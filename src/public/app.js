const state = {
  user: null,
  bikes: [],
  catalog: [],
  catalogFilters: {},
  selectedCatalogBike: null,
  selectedCatalogEligibility: null,
  selectedCatalogUnavailableReason: null,
  eligibility: null,
  editingBikeId: null,
  view: 'dashboard',
  authMode: 'login',
  message: null
};

const sectors = ['Centre', 'Plateau', 'Villeray', 'Rosemont', 'Hochelaga', 'Verdun', 'Outremont'];
const bikeTypes = ['Ville', 'Route', 'Gravel', 'Montagne', 'Cargo', 'Electrique', 'Pliant'];
const bikeSizes = ['XS', 'S', 'M', 'L', 'XL', 'Taille unique'];
const bikeConditions = ['Excellent', 'Bon', 'Correct', 'A reviser'];
const statusLabels = {
  draft: 'Brouillon',
  available: 'Disponible',
  maintenance: 'Maintenance',
  retired: 'Retire',
  suspended: 'Suspendu',
  borrowed: 'Emprunte'
};

const app = document.querySelector('#app');

async function api(path, options = {}) {
  const response = await fetch(path, {
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.error || 'Action impossible.');
    error.payload = payload;
    throw error;
  }
  return payload;
}

function setMessage(type, text) {
  state.message = text ? { type, text } : null;
  render();
}

function titleForView() {
  return {
    dashboard: 'Tableau de bord',
    profile: 'Profil membre',
    bikes: 'Mes velos',
    catalog: 'Catalogue',
    eligibility: 'Eligibilite',
    actions: 'Actions sensibles',
    admin: 'Administration'
  }[state.view] || 'Pedalio';
}

function subtitleForView() {
  return {
    dashboard: 'Vue d ensemble de votre compte et de votre activite.',
    profile: 'Gardez vos informations de contact et votre secteur a jour.',
    bikes: 'Declarez, documentez et publiez vos velos partages.',
    catalog: 'Trouvez un velo disponible selon vos besoins.',
    eligibility: 'Comprenez votre acces gratuit ou payant aux emprunts.',
    actions: 'Consultez les operations disponibles pour votre compte.',
    admin: 'Vue protegee reservee aux administrateurs.'
  }[state.view] || '';
}

async function init() {
  try {
    const { user } = await api('/api/session');
    state.user = user;
  } catch {
    state.user = null;
  }
  render();
}

function render() {
  if (!state.user) {
    app.innerHTML = authTemplate();
    bindAuth();
    return;
  }
  app.innerHTML = shellTemplate();
  bindShell();
  if (state.view === 'profile') bindProfile();
  if (state.view === 'bikes') {
    bindBikeForms();
    loadBikes();
  }
  if (state.view === 'catalog') {
    bindCatalog();
    loadCatalog();
  }
  if (state.view === 'eligibility') loadEligibility();
  if (state.view === 'actions') loadActions();
  if (state.view === 'admin') loadAdmin();
}

function authTemplate() {
  const isLogin = state.authMode === 'login';
  return `
    <main class="auth-layout">
      <section class="auth-visual">
        <div class="brand">
          <div class="brand-mark">P</div>
          <div>
            <h1>Pedalio</h1>
            <p>Partage de velos entre membres.</p>
          </div>
        </div>
        <div>
          <h1>Un velo disponible vaut mieux qu un velo oublie.</h1>
          <p>Pedalio connecte les membres d une communaute autour de velos disponibles, fiables et faciles a emprunter.</p>
        </div>
        <p>Un service clair pour partager, emprunter et gerer son compte en toute confiance.</p>
      </section>
      <section class="auth-panel">
        <div class="auth-card">
          <div class="tabs" role="tablist">
            <button class="${isLogin ? 'active' : ''}" data-auth-mode="login">Connexion</button>
            <button class="${!isLogin ? 'active' : ''}" data-auth-mode="register">Inscription</button>
          </div>
          ${messageTemplate()}
          <form class="form" id="auth-form">
            ${!isLogin ? fieldTemplate('displayName', 'Nom affiche', 'text', 'Camille Roy') : ''}
            <div class="field">
              <label for="email">Email</label>
              <input id="email" name="email" type="email" autocomplete="email" required placeholder="vous@exemple.com">
            </div>
            <div class="field">
              <label for="password">Mot de passe</label>
              <input id="password" name="password" type="password" autocomplete="${isLogin ? 'current-password' : 'new-password'}" required placeholder="Minimum 8 caracteres">
            </div>
            ${!isLogin ? sectorTemplate('Centre') : ''}
            <button class="btn" type="submit">${isLogin ? 'Se connecter' : 'Creer mon compte'}</button>
          </form>
        </div>
      </section>
    </main>
  `;
}

function shellTemplate() {
  const user = state.user;
  return `
    <div class="shell">
      <aside class="sidebar">
        <div class="brand">
          <div class="brand-mark">P</div>
          <div>
            <h1>Pedalio</h1>
            <p>Partage de velos</p>
          </div>
        </div>
        <nav class="nav">
          ${navButton('dashboard', 'Tableau de bord')}
          ${navButton('profile', 'Profil')}
          ${navButton('bikes', 'Mes velos')}
          ${navButton('catalog', 'Catalogue')}
          ${navButton('eligibility', 'Eligibilite')}
          ${navButton('actions', 'Actions sensibles')}
          ${user.role === 'admin' ? navButton('admin', 'Administration') : ''}
        </nav>
        <div class="user-chip">
          <strong>${escapeHtml(user.displayName)}</strong>
          <p>${escapeHtml(user.email)}</p>
          <span class="badge ${user.role === 'admin' ? 'admin' : ''}">${user.role === 'admin' ? 'Admin' : 'Membre'}</span>
          <span class="badge ${user.status === 'suspended' ? 'suspended' : ''}">${user.status === 'suspended' ? 'Suspendu' : 'Actif'}</span>
        </div>
      </aside>
      <main class="main">
        <header class="topbar">
          <div>
            <h2>${titleForView()}</h2>
            <p>${subtitleForView()}</p>
          </div>
          <button class="btn secondary" id="logout">Se deconnecter</button>
        </header>
        ${messageTemplate()}
        ${contentTemplate()}
      </main>
    </div>
  `;
}

function contentTemplate() {
  if (state.view === 'profile') return profileTemplate();
  if (state.view === 'bikes') return bikesTemplate();
  if (state.view === 'catalog') return catalogTemplate();
  if (state.view === 'eligibility') return eligibilityTemplate();
  if (state.view === 'actions') return actionsTemplate();
  if (state.view === 'admin') return adminTemplate();
  return dashboardTemplate();
}

function dashboardTemplate() {
  const user = state.user;
  const suspended = user.status === 'suspended';
  return `
    <section class="grid">
      <article class="panel half">
        <h3>Etat du compte</h3>
        <p>${suspended ? 'Votre compte est suspendu. Les actions sensibles sont bloquees, mais votre profil reste consultable.' : 'Votre compte est actif. Vous pouvez utiliser les services membres disponibles.'}</p>
        <div class="actions">
          <button class="btn" data-view="profile">Modifier mon profil</button>
          <button class="btn secondary" data-view="bikes">Gerer mes velos</button>
          <button class="btn secondary" data-view="catalog">Voir le catalogue</button>
        </div>
      </article>
      <article class="panel half">
        <h3>Activite</h3>
        <div class="kpis">
          <div class="kpi"><strong>${user.role === 'admin' ? 'Admin' : 'Membre'}</strong><span>role du compte</span></div>
          <div class="kpi"><strong>${user.status === 'suspended' ? 'Bloque' : 'Actif'}</strong><span>statut operationnel</span></div>
          <div class="kpi"><strong>${escapeHtml(user.sector)}</strong><span>secteur principal</span></div>
        </div>
      </article>
      <article class="panel">
        <h3>Compte et securite</h3>
        <p>Votre compte centralise vos informations, vos droits d acces et les controles qui protegent les operations sensibles de la plateforme.</p>
      </article>
    </section>
  `;
}

function catalogTemplate() {
  return `
    <section class="grid">
      <article class="panel">
        <h3>Recherche</h3>
        <form class="catalog-filters" id="catalog-filters">
          ${selectTemplate('sector', 'Secteur', ['', ...sectors], state.catalogFilters.sector || '')}
          ${selectTemplate('type', 'Type', ['', ...bikeTypes], state.catalogFilters.type || '')}
          ${selectTemplate('size', 'Taille', ['', ...bikeSizes], state.catalogFilters.size || '')}
          ${selectTemplate('condition', 'Etat', ['', ...bikeConditions], state.catalogFilters.condition || '')}
          <div class="actions">
            <button class="btn" type="submit">Filtrer</button>
            <button class="btn secondary" type="button" id="reset-catalog-filters">Reinitialiser</button>
          </div>
        </form>
      </article>
      <article class="panel half">
        <h3>Velos disponibles</h3>
        <div id="catalog-list">Chargement...</div>
      </article>
      <article class="panel half">
        <h3>Fiche velo</h3>
        <div id="catalog-detail">${state.selectedCatalogBike ? catalogDetailTemplate() : '<p class="muted">Selectionnez un velo pour consulter sa fiche.</p>'}</div>
      </article>
    </section>
  `;
}

function eligibilityTemplate() {
  const eligibility = state.eligibility;
  return `
    <section class="grid">
      <article class="panel half">
        <h3>Votre admissibilite</h3>
        <div id="eligibility-summary">
          ${eligibility ? eligibilitySummaryTemplate(eligibility) : '<p>Chargement...</p>'}
        </div>
      </article>
      <article class="panel half">
        <h3>Regle d acces</h3>
        <p>Un membre peut demander un emprunt s il met au moins un velo disponible a disposition ou s il possede un abonnement actif.</p>
        <p class="muted">Les velos retires, suspendus ou en maintenance ne comptent pas pour l acces gratuit.</p>
      </article>
    </section>
  `;
}

function eligibilitySummaryTemplate(eligibility) {
  return `
    <div class="kpis">
      <div class="kpi"><strong>${eligibility.canBorrow ? 'Oui' : 'Non'}</strong><span>emprunt autorise</span></div>
      <div class="kpi"><strong>${eligibility.availableBikeCount}</strong><span>velos disponibles</span></div>
      <div class="kpi"><strong>${eligibility.activeSubscription ? 'Actif' : 'Aucun'}</strong><span>abonnement</span></div>
    </div>
    <p>${escapeHtml(eligibility.reason)}</p>
  `;
}

function bikesTemplate() {
  const editing = state.bikes.find((bike) => bike.id === state.editingBikeId);
  return `
    <section class="grid">
      <article class="panel half">
        <h3>${editing ? 'Modifier le velo' : 'Declarer un velo'}</h3>
        <form class="form" id="bike-form">
          <input type="hidden" name="id" value="${editing?.id || ''}">
          ${fieldTemplate('name', 'Nom du velo', 'text', editing?.name || '', 'Ex. Riverside bleu')}
          ${selectTemplate('type', 'Type', bikeTypes, editing?.type || 'Ville')}
          ${selectTemplate('size', 'Taille', bikeSizes, editing?.size || 'M')}
          ${selectTemplate('condition', 'Etat', bikeConditions, editing?.condition || 'Bon')}
          ${sectorTemplate(editing?.sector || state.user.sector)}
          <div class="field">
            <label for="description">Description</label>
            <textarea id="description" name="description" rows="3" placeholder="Cadre, confort, particularites">${escapeHtml(editing?.description || '')}</textarea>
          </div>
          <div class="field">
            <label for="equipment">Equipements</label>
            <input id="equipment" name="equipment" type="text" value="${escapeAttr(editing?.equipment || '')}" placeholder="Casque, cadenas, panier">
          </div>
          <div class="field">
            <label for="pickupLocation">Point de retrait</label>
            <input id="pickupLocation" name="pickupLocation" type="text" value="${escapeAttr(editing?.pickupLocation || '')}" placeholder="Ex. Stationnement interieur, entree rue Saint-Denis">
          </div>
          <div class="field">
            <label for="pickupInstructions">Consignes de retrait</label>
            <textarea id="pickupInstructions" name="pickupInstructions" rows="2" placeholder="Details utiles pour recuperer et retourner le velo">${escapeHtml(editing?.pickupInstructions || '')}</textarea>
          </div>
          <div class="actions">
            <button class="btn" type="submit">${editing ? 'Enregistrer les modifications' : 'Enregistrer le velo'}</button>
            ${editing ? '<button class="btn secondary" type="button" id="cancel-bike-edit">Annuler</button>' : ''}
          </div>
        </form>
      </article>
      <article class="panel half">
        <h3>Fiche complete</h3>
        <p>Un velo peut etre publie lorsqu il contient ses informations essentielles et un point de retrait clair.</p>
        <div class="kpis">
          <div class="kpi"><strong id="bike-count">-</strong><span>velos declares</span></div>
          <div class="kpi"><strong id="available-count">-</strong><span>disponibles</span></div>
          <div class="kpi"><strong id="photo-count">-</strong><span>photos</span></div>
        </div>
      </article>
      <article class="panel">
        <h3>Vos velos</h3>
        <div id="bike-list">Chargement...</div>
      </article>
    </section>
  `;
}

function profileTemplate() {
  const user = state.user;
  return `
    <section class="grid">
      <article class="panel half">
        <h3>Informations personnelles</h3>
        <form class="form" id="profile-form">
          ${fieldTemplate('displayName', 'Nom affiche', 'text', user.displayName)}
          ${fieldTemplate('email', 'Email', 'email', user.email)}
          ${fieldTemplate('phone', 'Telephone', 'tel', user.phone || '')}
          ${sectorTemplate(user.sector)}
          <button class="btn" type="submit">Enregistrer</button>
        </form>
      </article>
      <article class="panel half">
        <h3>Droits du compte</h3>
        <p><strong>Role:</strong> ${user.role === 'admin' ? 'Administrateur' : 'Membre standard'}</p>
        <p><strong>Statut:</strong> ${user.status === 'suspended' ? 'Suspendu' : 'Actif'}</p>
        <p class="muted">L email doit rester unique. Les comptes suspendus perdent les droits sensibles sans perdre l acces a leurs informations de profil.</p>
      </article>
    </section>
  `;
}

function actionsTemplate() {
  return `
    <section class="grid">
      <div class="panel" id="actions-status">
        <h3>Controle du compte</h3>
        <p>Analyse des droits du compte...</p>
      </div>
      <article class="panel half">
        <h3>Declarer un velo</h3>
        <p>Ajoutez un velo a votre espace pour le rendre disponible a la communaute lorsque votre compte y est autorise.</p>
        <button class="btn" id="create-bike-action" data-go-bikes="true">Declarer un velo</button>
      </article>
      <article class="panel half">
        <h3>Demander un emprunt</h3>
        <p>Demandez l acces a un velo disponible lorsque votre statut de membre le permet.</p>
        <button class="btn" id="borrow-bike-action" data-go-catalog="true">Demander un emprunt</button>
      </article>
    </section>
  `;
}

function adminTemplate() {
  if (state.user.role !== 'admin') {
    return `
      <section class="panel">
        <h3>Acces refuse</h3>
        <p>Cette page est reservee aux administrateurs.</p>
      </section>
    `;
  }
  return `
    <section class="grid">
      <article class="panel">
        <h3>Utilisateurs</h3>
        <div id="admin-users">Chargement...</div>
      </article>
    </section>
  `;
}

function navButton(view, label) {
  return `<button class="${state.view === view ? 'active' : ''}" data-view="${view}">${label}</button>`;
}

function fieldTemplate(name, label, type, value, placeholder = '') {
  return `
    <div class="field">
      <label for="${name}">${label}</label>
      <input id="${name}" name="${name}" type="${type}" value="${escapeAttr(value || '')}" placeholder="${escapeAttr(placeholder)}" required>
    </div>
  `;
}

function selectTemplate(name, label, options, value) {
  const required = options.includes('') ? '' : 'required';
  return `
    <div class="field">
      <label for="${name}">${label}</label>
      <select id="${name}" name="${name}" ${required}>
        ${options.map((option) => `<option value="${option}" ${option === value ? 'selected' : ''}>${option || 'Tous'}</option>`).join('')}
      </select>
    </div>
  `;
}

function sectorTemplate(value) {
  return `
    <div class="field">
      <label for="sector">Secteur principal</label>
      <select id="sector" name="sector" required>
        ${sectors.map((sector) => `<option value="${sector}" ${sector === value ? 'selected' : ''}>${sector}</option>`).join('')}
      </select>
    </div>
  `;
}

function messageTemplate() {
  if (!state.message) return '';
  return `<div class="message ${state.message.type}">${escapeHtml(state.message.text)}</div>`;
}

function bindAuth() {
  document.querySelectorAll('[data-auth-mode]').forEach((button) => {
    button.addEventListener('click', () => {
      state.authMode = button.dataset.authMode;
      state.message = null;
      render();
    });
  });
  document.querySelector('#auth-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const result = await api(state.authMode === 'login' ? '/api/login' : '/api/register', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      state.user = result.user;
      state.view = 'dashboard';
      state.message = { type: 'success', text: result.message };
      render();
    } catch (error) {
      const firstError = firstValidationError(error.payload?.errors);
      setMessage('error', firstError || error.message);
    }
  });
}

function bindShell() {
  document.querySelectorAll('[data-view]').forEach((button) => {
    button.addEventListener('click', () => {
      state.view = button.dataset.view;
      state.message = null;
      render();
    });
  });
  document.querySelector('#logout')?.addEventListener('click', async () => {
    await api('/api/logout', { method: 'POST' });
    state.user = null;
    state.view = 'dashboard';
    state.message = null;
    render();
  });
}

function bindProfile() {
  document.querySelector('#profile-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const result = await api('/api/profile', { method: 'PUT', body: JSON.stringify(payload) });
      state.user = result.user;
      setMessage('success', result.message);
    } catch (error) {
      setMessage('error', firstValidationError(error.payload?.errors) || error.message);
    }
  });
}

function bindBikeForms() {
  document.querySelector('#bike-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const id = data.id;
    delete data.id;
    try {
      const result = await api(id ? `/api/bikes/${id}` : '/api/bikes', {
        method: id ? 'PUT' : 'POST',
        body: JSON.stringify(data)
      });
      state.editingBikeId = null;
      await refreshBikes();
      setMessage('success', result.message);
    } catch (error) {
      setMessage('error', firstValidationError(error.payload?.errors) || error.message);
    }
  });
  document.querySelector('#cancel-bike-edit')?.addEventListener('click', () => {
    state.editingBikeId = null;
    render();
  });
}

function bindCatalog() {
  document.querySelector('#catalog-filters')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    state.catalogFilters = Object.fromEntries(Object.entries(data).filter(([, value]) => value));
    state.selectedCatalogBike = null;
    state.selectedCatalogEligibility = null;
    state.selectedCatalogUnavailableReason = null;
    loadCatalog();
  });
  document.querySelector('#reset-catalog-filters')?.addEventListener('click', () => {
    state.catalogFilters = {};
    state.selectedCatalogBike = null;
    state.selectedCatalogEligibility = null;
    state.selectedCatalogUnavailableReason = null;
    render();
  });
}

async function loadBikes() {
  try {
    await refreshBikes();
  } catch (error) {
    setMessage('error', error.message);
  }
}

async function refreshBikes() {
  const { bikes } = await api('/api/bikes');
  state.bikes = bikes;
  renderBikeList();
}

function renderBikeList() {
  const target = document.querySelector('#bike-list');
  if (!target) return;
  const bikeCount = document.querySelector('#bike-count');
  const availableCount = document.querySelector('#available-count');
  const photoCount = document.querySelector('#photo-count');
  if (bikeCount) bikeCount.textContent = String(state.bikes.length);
  if (availableCount) availableCount.textContent = String(state.bikes.filter((bike) => bike.status === 'available').length);
  if (photoCount) photoCount.textContent = String(state.bikes.reduce((total, bike) => total + bike.photos.length, 0));

  if (!state.bikes.length) {
    target.innerHTML = '<p class="muted">Aucun velo declare pour le moment.</p>';
    return;
  }

  target.innerHTML = `
    <div class="bike-list">
      ${state.bikes.map(bikeCardTemplate).join('')}
    </div>
  `;
  bindBikeActions();
}

async function loadCatalog() {
  try {
    const params = new URLSearchParams(state.catalogFilters);
    const { bikes } = await api(`/api/catalog${params.toString() ? `?${params}` : ''}`);
    state.catalog = bikes;
    renderCatalogList();
  } catch (error) {
    setMessage('error', error.message);
  }
}

function renderCatalogList() {
  const target = document.querySelector('#catalog-list');
  if (!target) return;
  if (!state.catalog.length) {
    target.innerHTML = '<p class="muted">Aucun velo disponible ne correspond aux criteres.</p>';
    return;
  }
  target.innerHTML = `
    <div class="catalog-list">
      ${state.catalog.map((bike) => `
        <button class="catalog-item ${state.selectedCatalogBike?.id === bike.id ? 'active' : ''}" data-catalog-bike="${bike.id}">
          <span>${escapeHtml(bike.name)}</span>
          <small>${escapeHtml(bike.type)} · ${escapeHtml(bike.size)} · ${escapeHtml(bike.sector)}</small>
        </button>
      `).join('')}
    </div>
  `;
  document.querySelectorAll('[data-catalog-bike]').forEach((button) => {
    button.addEventListener('click', async () => {
      await selectCatalogBike(Number(button.dataset.catalogBike));
    });
  });
}

async function selectCatalogBike(id) {
  try {
    const result = await api(`/api/catalog/${id}`);
    state.selectedCatalogBike = result.bike;
    state.selectedCatalogEligibility = result.eligibility;
    state.selectedCatalogUnavailableReason = result.unavailableReason;
    const target = document.querySelector('#catalog-detail');
    if (target) target.innerHTML = catalogDetailTemplate();
    renderCatalogList();
    bindCatalogDetail();
  } catch (error) {
    setMessage('error', error.message);
  }
}

function catalogDetailTemplate() {
  const bike = state.selectedCatalogBike;
  if (!bike) return '<p class="muted">Selectionnez un velo pour consulter sa fiche.</p>';
  const eligibility = state.selectedCatalogEligibility;
  const unavailableReason = state.selectedCatalogUnavailableReason;
  const canAsk = bike.status === 'available' && bike.ownerId !== state.user.id && eligibility?.canBorrow && !unavailableReason;
  return `
    <div class="catalog-detail-card">
      <div class="bike-photo detail ${bike.photos[0] ? '' : 'empty'}">
        ${bike.photos[0] ? `<img src="${bike.photos[0].dataUrl}" alt="">` : '<span>Photo</span>'}
      </div>
      <h4>${escapeHtml(bike.name)}</h4>
      <p>${escapeHtml(bike.type)} · ${escapeHtml(bike.size)} · ${escapeHtml(bike.condition)} · ${escapeHtml(bike.sector)}</p>
      <p>${escapeHtml(bike.description || 'Aucune description ajoutee.')}</p>
      <p><strong>Proprietaire:</strong> ${escapeHtml(bike.ownerName || 'Membre Pedalio')}</p>
      <p><strong>Point de retrait:</strong> ${escapeHtml(bike.pickupLocation || 'Non precise')}</p>
      <p><strong>Conditions:</strong> ${escapeHtml(bike.pickupInstructions || 'Aucune condition particuliere indiquee.')}</p>
      ${eligibility ? `<div class="message ${eligibility.canBorrow ? 'success' : 'error'}">${escapeHtml(unavailableReason || eligibility.reason)}</div>` : ''}
      <button class="btn" id="check-borrow" ${canAsk ? '' : 'disabled'}>Verifier la demande d emprunt</button>
    </div>
  `;
}

function bindCatalogDetail() {
  document.querySelector('#check-borrow')?.addEventListener('click', async () => {
    try {
      const result = await api(`/api/catalog/${state.selectedCatalogBike.id}/check-borrow`, { method: 'POST' });
      setMessage('success', result.message);
      await selectCatalogBike(state.selectedCatalogBike.id);
    } catch (error) {
      setMessage('error', error.message);
      if (state.selectedCatalogBike) await selectCatalogBike(state.selectedCatalogBike.id);
    }
  });
}

async function loadEligibility() {
  try {
    const { eligibility } = await api('/api/eligibility');
    state.eligibility = eligibility;
    const target = document.querySelector('#eligibility-summary');
    if (target) target.innerHTML = eligibilitySummaryTemplate(eligibility);
  } catch (error) {
    setMessage('error', error.message);
  }
}

function bikeCardTemplate(bike) {
  const complete = isBikeComplete(bike);
  return `
    <article class="bike-card">
      <div class="bike-card-main">
        <div class="bike-photo ${bike.photos[0] ? '' : 'empty'}">
          ${bike.photos[0] ? `<img src="${bike.photos[0].dataUrl}" alt="">` : '<span>Photo</span>'}
        </div>
        <div>
          <div class="bike-title-row">
            <h4>${escapeHtml(bike.name)}</h4>
            <span class="badge status-${bike.status}">${statusLabels[bike.status] || bike.status}</span>
          </div>
          <p>${escapeHtml(bike.type)} · ${escapeHtml(bike.size)} · ${escapeHtml(bike.condition)} · ${escapeHtml(bike.sector)}</p>
          <p class="muted">${escapeHtml(bike.description || 'Aucune description ajoutee.')}</p>
          <p><strong>Retrait:</strong> ${bike.pickupLocation ? escapeHtml(bike.pickupLocation) : '<span class="muted">Non defini</span>'}</p>
          ${!complete ? '<p class="warning-text">Completez la fiche et le point de retrait avant publication.</p>' : ''}
        </div>
      </div>
      <div class="photo-strip">
        ${bike.photos.map((photo) => `
          <div class="photo-thumb">
            <img src="${photo.dataUrl}" alt="">
            <button class="icon-btn" data-delete-photo="${photo.id}" data-bike-id="${bike.id}" title="Supprimer la photo">×</button>
          </div>
        `).join('')}
      </div>
      <div class="bike-actions">
        <button class="btn secondary" data-edit-bike="${bike.id}">Modifier</button>
        <label class="btn secondary file-btn">
          Ajouter une photo
          <input type="file" accept="image/png,image/jpeg,image/webp" data-photo-bike="${bike.id}">
        </label>
        <button class="btn" data-bike-command="publish" data-bike-id="${bike.id}" ${complete && bike.status !== 'available' && bike.status !== 'borrowed' ? '' : 'disabled'}>Publier</button>
        <button class="btn secondary" data-bike-command="maintenance" data-bike-id="${bike.id}" ${bike.status === 'available' ? '' : 'disabled'}>Maintenance</button>
        <button class="btn secondary" data-bike-command="available" data-bike-id="${bike.id}" ${bike.status === 'maintenance' ? '' : 'disabled'}>Disponible</button>
        <button class="btn danger" data-bike-command="retire" data-bike-id="${bike.id}" ${bike.status !== 'borrowed' && bike.status !== 'retired' ? '' : 'disabled'}>Retirer</button>
      </div>
    </article>
  `;
}

function bindBikeActions() {
  document.querySelectorAll('[data-edit-bike]').forEach((button) => {
    button.addEventListener('click', () => {
      state.editingBikeId = Number(button.dataset.editBike);
      state.message = null;
      render();
    });
  });
  document.querySelectorAll('[data-bike-command]').forEach((button) => {
    button.addEventListener('click', async () => {
      try {
        const result = await api(`/api/bikes/${button.dataset.bikeId}/${button.dataset.bikeCommand}`, { method: 'POST' });
        await refreshBikes();
        setMessage('success', result.message);
      } catch (error) {
        setMessage('error', firstValidationError(error.payload?.errors) || error.message);
      }
    });
  });
  document.querySelectorAll('[data-photo-bike]').forEach((input) => {
    input.addEventListener('change', async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await fileToDataUrl(file);
        const result = await api(`/api/bikes/${input.dataset.photoBike}/photos`, {
          method: 'POST',
          body: JSON.stringify({ dataUrl })
        });
        await refreshBikes();
        setMessage('success', result.message);
      } catch (error) {
        setMessage('error', firstValidationError(error.payload?.errors) || error.message);
      } finally {
        input.value = '';
      }
    });
  });
  document.querySelectorAll('[data-delete-photo]').forEach((button) => {
    button.addEventListener('click', async () => {
      try {
        const result = await api(`/api/bikes/${button.dataset.bikeId}/photos/${button.dataset.deletePhoto}`, { method: 'DELETE' });
        await refreshBikes();
        setMessage('success', result.message);
      } catch (error) {
        setMessage('error', error.message);
      }
    });
  });
}

function isBikeComplete(bike) {
  return Boolean(bike.name && bike.type && bike.size && bike.condition && bike.sector && bike.pickupLocation && bike.pickupInstructions);
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => resolve(reader.result));
    reader.addEventListener('error', () => reject(new Error('Lecture de l image impossible.')));
    reader.readAsDataURL(file);
  });
}

async function loadActions() {
  try {
    const actions = await api('/api/member/actions');
    const status = document.querySelector('#actions-status');
    if (status) {
      status.innerHTML = actions.reason
        ? `<h3>Compte suspendu</h3><p>${escapeHtml(actions.reason)}</p>`
        : '<h3>Compte actif</h3><p>Les controles de droits autorisent les actions sensibles pour ce compte.</p>';
    }
    for (const id of ['create-bike-action', 'borrow-bike-action']) {
      const button = document.querySelector(`#${id}`);
      if (!button) continue;
      button.disabled = !actions.canCreateBike || (id === 'borrow-bike-action' && !actions.canBorrowBike);
      button.addEventListener('click', () => {
        if (button.dataset.goBikes && !actions.reason) {
          state.view = 'bikes';
          state.message = null;
          render();
          return;
        }
        if (button.dataset.goCatalog && !actions.reason) {
          state.view = 'catalog';
          state.message = null;
          render();
          return;
        }
        setMessage(actions.reason ? 'error' : 'success', actions.reason || 'Action autorisee pour ce compte.');
      });
    }
  } catch (error) {
    setMessage('error', error.message);
  }
}

async function loadAdmin() {
  if (state.user.role !== 'admin') return;
  try {
    const { users } = await api('/api/admin/users');
    const target = document.querySelector('#admin-users');
    target.innerHTML = `
      <table class="table">
        <thead>
          <tr><th>Nom</th><th>Email</th><th>Role</th><th>Statut</th><th>Secteur</th></tr>
        </thead>
        <tbody>
          ${users.map((user) => `
            <tr>
              <td>${escapeHtml(user.displayName)}</td>
              <td>${escapeHtml(user.email)}</td>
              <td><span class="badge ${user.role === 'admin' ? 'admin' : ''}">${user.role === 'admin' ? 'Admin' : 'Membre'}</span></td>
              <td><span class="badge ${user.status === 'suspended' ? 'suspended' : ''}">${user.status === 'suspended' ? 'Suspendu' : 'Actif'}</span></td>
              <td>${escapeHtml(user.sector)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } catch (error) {
    setMessage('error', error.message);
  }
}

function firstValidationError(errors) {
  if (!errors) return null;
  return Object.values(errors)[0] || null;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  }[char]));
}

function escapeAttr(value) {
  return escapeHtml(value);
}

init();
