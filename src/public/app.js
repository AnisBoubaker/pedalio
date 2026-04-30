const state = {
  user: null,
  bikes: [],
  catalog: [],
  catalogFilters: {},
  selectedCatalogBike: null,
  selectedCatalogEligibility: null,
  selectedCatalogUnavailableReason: null,
  eligibility: null,
  subscription: null,
  borrowings: [],
  incidents: [],
  admin: {
    counts: null,
    users: [],
    bikes: [],
    borrowings: [],
    filters: {}
  },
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
const subscriptionLabels = {
  active: 'Actif',
  expired: 'Expire',
  failed: 'Refuse',
  cancelled: 'Remplace'
};
const borrowingLabels = {
  requested: 'En attente',
  cancelled: 'Annulee',
  active: 'Active',
  completed: 'Terminee'
};
const extensionLabels = {
  none: 'Aucune',
  requested: 'Demandee',
  accepted: 'Acceptee',
  refused: 'Refusee'
};
const incidentLabels = {
  open: 'A traiter',
  resolved: 'Resolu'
};
const incidentTypeLabels = {
  bike: 'Velo',
  borrowing: 'Emprunt',
  return: 'Retour'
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
    borrowings: 'Emprunts',
    incidents: 'Incidents',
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
    borrowings: 'Suivez vos demandes, vos remises et les velos en circulation.',
    incidents: 'Signalez et suivez les problemes constates.',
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
  if (state.view === 'eligibility') {
    loadEligibility();
    loadSubscription();
  }
  if (state.view === 'borrowings') loadBorrowings();
  if (state.view === 'incidents') loadIncidents();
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
          ${navButton('borrowings', 'Emprunts')}
          ${navButton('incidents', 'Incidents')}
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
  if (state.view === 'borrowings') return borrowingsTemplate();
  if (state.view === 'incidents') return incidentsTemplate();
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
        <p>${suspended ? 'Votre compte est suspendu. Les emprunts et la publication de velos sont temporairement bloques, mais votre profil reste consultable.' : 'Votre compte est actif. Vous pouvez utiliser les services membres disponibles.'}</p>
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
        <p>Votre compte centralise vos informations, vos droits d acces et les controles qui protegent les emprunts et la publication de velos.</p>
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
      <article class="panel">
        <h3>Abonnement</h3>
        <div id="subscription-summary">
          ${state.subscription ? subscriptionTemplate(state.subscription) : '<p>Chargement...</p>'}
        </div>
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

function subscriptionTemplate(subscription) {
  const active = subscription?.status === 'active';
  const title = active ? 'Renouveler l abonnement' : 'Activer un abonnement';
  const submitLabel = active ? 'Renouveler avec cette carte' : 'Autoriser le paiement';
  if (!subscription) {
    return `
      <div class="subscription-card">
        <div>
          <p class="muted">Aucun abonnement actif pour ce compte.</p>
          <p>Vous pouvez activer un abonnement pour demander un emprunt sans publier de velo.</p>
        </div>
      </div>
      ${paymentFormTemplate(title, submitLabel)}
    `;
  }
  return `
    <div class="subscription-card">
      <div>
        <span class="badge status-${subscription.status}">${subscriptionLabels[subscription.status] || subscription.status}</span>
        <p><strong>Fin de periode:</strong> ${formatDate(subscription.endsAt)}</p>
        ${subscription.status === 'failed' ? '<p class="warning-text">Le paiement a ete refuse. Aucun acces payant n a ete ouvert.</p>' : ''}
        ${subscription.status === 'active' ? '<p class="muted">Votre abonnement ouvre l acces aux demandes d emprunt.</p>' : '<p class="muted">Vous pouvez relancer une activation a tout moment.</p>'}
      </div>
    </div>
    ${paymentFormTemplate(title, submitLabel)}
  `;
}

function paymentFormTemplate(title, submitLabel) {
  return `
    <form class="payment-form" id="payment-form">
      <div>
        <h4>${title}</h4>
        <p class="payment-warning">Ce formulaire de paiement est fictif et est conçu pour des fins académiques, ne jamais saisir les informations d'une vraie carte de crédit dans cette page!</p>
        <p class="muted">La plateforme de paiement simule une autorisation bancaire avant d activer l abonnement.</p>
      </div>
      <div class="field">
        <label for="cardholderName">Nom sur la carte</label>
        <input id="cardholderName" name="cardholderName" type="text" autocomplete="cc-name" placeholder="Camille Roy" required>
      </div>
      <div class="field">
        <label for="cardNumber">Numero de carte</label>
        <input id="cardNumber" name="cardNumber" type="text" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" required>
      </div>
      <div class="payment-grid">
        <div class="field">
          <label for="expiration">Expiration</label>
          <input id="expiration" name="expiration" type="text" inputmode="numeric" autocomplete="cc-exp" placeholder="MM/AA" required>
        </div>
        <div class="field">
          <label for="ccv">CCV</label>
          <input id="ccv" name="ccv" type="password" inputmode="numeric" autocomplete="cc-csc" placeholder="123" required>
        </div>
      </div>
      <button class="btn" id="payment-submit" type="submit">${submitLabel}</button>
    </form>
  `;
}

function borrowingsTemplate() {
  return `
    <section class="grid">
      <article class="panel">
        <h3>Suivi des emprunts</h3>
        <div id="borrowings-list">Chargement...</div>
      </article>
    </section>
  `;
}

function incidentsTemplate() {
  return `
    <section class="grid">
      <article class="panel">
        <h3>${state.user.role === 'admin' ? 'Incidents a traiter' : 'Suivi des incidents'}</h3>
        <div id="incidents-list">Chargement...</div>
      </article>
    </section>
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
        <p class="muted">L email doit rester unique. Les comptes suspendus perdent temporairement l acces aux emprunts et a la publication de velos.</p>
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
        <h3>Vue d ensemble</h3>
        <div id="admin-dashboard">${adminDashboardTemplate()}</div>
      </article>
      <article class="panel">
        <h3>Utilisateurs</h3>
        <form class="catalog-filters" id="admin-user-filters">
          <div class="field">
            <label for="q">Recherche</label>
            <input id="q" name="q" type="text" value="${escapeAttr(state.admin.filters.q || '')}" placeholder="Nom ou email">
          </div>
          ${selectTemplate('role', 'Role', ['', 'admin', 'member'], state.admin.filters.role || '')}
          ${selectTemplate('status', 'Statut', ['', 'active', 'suspended'], state.admin.filters.status || '')}
          <div class="actions">
            <button class="btn" type="submit">Filtrer</button>
            <button class="btn secondary" type="button" id="reset-admin-filters">Reinitialiser</button>
          </div>
        </form>
        <div id="admin-users">Chargement...</div>
      </article>
      <article class="panel">
        <h3>Velos</h3>
        <div id="admin-bikes">Chargement...</div>
      </article>
      <article class="panel">
        <h3>Emprunts</h3>
        <div id="admin-borrowings">Chargement...</div>
      </article>
    </section>
  `;
}

function adminDashboardTemplate() {
  const counts = state.admin.counts;
  if (!counts) return '<p>Chargement...</p>';
  return `
    <div class="kpis">
      <div class="kpi"><strong>${counts.users}</strong><span>utilisateurs</span></div>
      <div class="kpi"><strong>${counts.suspendedUsers}</strong><span>comptes suspendus</span></div>
      <div class="kpi"><strong>${counts.bikes}</strong><span>velos</span></div>
      <div class="kpi"><strong>${counts.availableBikes}</strong><span>velos disponibles</span></div>
      <div class="kpi"><strong>${counts.activeBorrowings}</strong><span>emprunts actifs</span></div>
      <div class="kpi"><strong>${counts.openIncidents}</strong><span>incidents ouverts</span></div>
    </div>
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
      <div class="actions">
        <button class="btn secondary" id="check-borrow" ${canAsk ? '' : 'disabled'}>Verifier l admissibilite</button>
        <button class="btn" id="request-borrow" ${canAsk ? '' : 'disabled'}>Demander ce velo</button>
      </div>
      ${bike.ownerId !== state.user.id ? `
        <form class="compact-form" id="bike-problem-form">
          <div class="field">
            <label for="bike-problem-description">Signaler un probleme</label>
            <textarea id="bike-problem-description" name="description" rows="2" placeholder="Decrivez ce qui semble incorrect ou inquietant"></textarea>
          </div>
          <button class="btn secondary" type="submit">Transmettre le signalement</button>
        </form>
      ` : ''}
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
  document.querySelector('#request-borrow')?.addEventListener('click', async () => {
    try {
      const result = await api(`/api/catalog/${state.selectedCatalogBike.id}/request-borrow`, { method: 'POST' });
      state.view = 'borrowings';
      state.message = { type: 'success', text: result.message };
      render();
    } catch (error) {
      setMessage('error', error.message);
      if (state.selectedCatalogBike) await selectCatalogBike(state.selectedCatalogBike.id);
    }
  });
  document.querySelector('#bike-problem-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const result = await api(`/api/catalog/${state.selectedCatalogBike.id}/report-problem`, {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      state.view = 'incidents';
      state.message = { type: 'success', text: result.message };
      render();
    } catch (error) {
      setMessage('error', firstValidationError(error.payload?.errors) || error.message);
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

async function loadSubscription() {
  try {
    const { subscription } = await api('/api/subscription');
    state.subscription = subscription;
    const target = document.querySelector('#subscription-summary');
    if (target) {
      target.innerHTML = subscriptionTemplate(subscription);
      bindPaymentForm();
    }
  } catch (error) {
    setMessage('error', error.message);
  }
}

function bindPaymentForm() {
  document.querySelector('#payment-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const submit = document.querySelector('#payment-submit');
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      if (submit) {
        submit.disabled = true;
        submit.textContent = 'Autorisation en cours...';
      }
      const result = await api('/api/subscription/subscribe', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      state.subscription = result.subscription;
      state.eligibility = result.eligibility;
      state.message = { type: 'success', text: `${result.message} Reference ${result.paymentReference}.` };
      render();
    } catch (error) {
      const subscription = error.payload?.subscription;
      const eligibility = error.payload?.eligibility;
      if (subscription) state.subscription = subscription;
      if (eligibility) state.eligibility = eligibility;
      state.message = { type: 'error', text: firstValidationError(error.payload?.errors) || error.message };
      render();
    }
  });
}

async function loadBorrowings() {
  try {
    const { borrowings } = await api('/api/borrowings');
    state.borrowings = borrowings;
    renderBorrowings();
  } catch (error) {
    setMessage('error', error.message);
  }
}

function renderBorrowings() {
  const target = document.querySelector('#borrowings-list');
  if (!target) return;
  if (!state.borrowings.length) {
    target.innerHTML = '<p class="muted">Aucun emprunt a afficher.</p>';
    return;
  }
  target.innerHTML = `
    <div class="borrowing-list">
      ${state.borrowings.map(borrowingTemplate).join('')}
    </div>
  `;
  bindBorrowingActions();
}

function borrowingTemplate(borrowing) {
  const asBorrower = borrowing.borrowerId === state.user.id;
  const asOwner = borrowing.ownerId === state.user.id;
  return `
    <article class="borrowing-card">
      <div>
        <div class="bike-title-row">
          <h4>${escapeHtml(borrowing.bikeName)}</h4>
          <span class="badge status-${borrowing.status}">${borrowingLabels[borrowing.status] || borrowing.status}</span>
        </div>
        <p>${asBorrower ? `Proprietaire: ${escapeHtml(borrowing.ownerName)}` : `Emprunteur: ${escapeHtml(borrowing.borrowerName)}`}</p>
        <p class="muted">Demandee le ${formatDate(borrowing.requestedAt)}${borrowing.dueAt ? ` · Retour prevu le ${formatDate(borrowing.dueAt)}` : ''}</p>
        ${borrowing.handoverConfirmedAt ? `<p class="success-text">Remise confirmee le ${formatDate(borrowing.handoverConfirmedAt)}.</p>` : ''}
        ${borrowing.returnedAt ? `<p class="success-text">Retour enregistre le ${formatDate(borrowing.returnedAt)} · Etat: ${escapeHtml(borrowing.returnCondition)}</p>` : ''}
        ${borrowing.returnNotes ? `<p class="muted">${escapeHtml(borrowing.returnNotes)}</p>` : ''}
        ${borrowing.extensionStatus !== 'none' ? `<p class="muted">Prolongation: ${extensionLabels[borrowing.extensionStatus] || borrowing.extensionStatus}${borrowing.extensionReason ? ` · ${escapeHtml(borrowing.extensionReason)}` : ''}</p>` : ''}
      </div>
      <div class="actions">
        ${asBorrower && borrowing.status === 'requested' ? `<button class="btn secondary" data-borrowing-command="cancel" data-borrowing-id="${borrowing.id}">Annuler la demande</button>` : ''}
        ${(asOwner || state.user.role === 'admin') && borrowing.status === 'requested' ? `<button class="btn" data-borrowing-command="activate" data-borrowing-id="${borrowing.id}">Activer l emprunt</button>` : ''}
        ${asBorrower && borrowing.status === 'active' && !borrowing.handoverConfirmedAt ? `<button class="btn" data-borrowing-command="confirm-handover" data-borrowing-id="${borrowing.id}">Confirmer la remise</button>` : ''}
        ${asBorrower && borrowing.status === 'active' && borrowing.extensionStatus !== 'requested' ? `<button class="btn secondary" data-borrowing-command="request-extension" data-borrowing-id="${borrowing.id}">Demander une prolongation</button>` : ''}
        ${(asOwner || state.user.role === 'admin') && borrowing.status === 'active' && borrowing.extensionStatus === 'requested' ? `
          <button class="btn" data-extension-decision="accepted" data-borrowing-id="${borrowing.id}">Accepter la prolongation</button>
          <button class="btn secondary" data-extension-decision="refused" data-borrowing-id="${borrowing.id}">Refuser</button>
        ` : ''}
      </div>
      ${borrowing.status === 'active' && (asBorrower || asOwner) ? `
        <form class="compact-form borrowing-form" data-return-borrowing="${borrowing.id}">
          <div class="field">
            <label for="return-condition-${borrowing.id}">Etat au retour</label>
            <select id="return-condition-${borrowing.id}" name="returnCondition" required>
              <option value="">Choisir</option>
              <option value="Conforme">Conforme</option>
              <option value="Usure normale">Usure normale</option>
              <option value="A verifier">A verifier</option>
              <option value="Endommage">Endommage</option>
            </select>
          </div>
          <div class="field">
            <label for="return-notes-${borrowing.id}">Notes de retour</label>
            <textarea id="return-notes-${borrowing.id}" name="returnNotes" rows="2" placeholder="Details utiles sur le retour"></textarea>
          </div>
          <div class="field">
            <label for="return-incident-${borrowing.id}">Incident au retour</label>
            <textarea id="return-incident-${borrowing.id}" name="incidentDescription" rows="2" placeholder="Laissez vide si aucun incident n est constate"></textarea>
          </div>
          <button class="btn" type="submit">Enregistrer le retour</button>
        </form>
        <form class="compact-form borrowing-form" data-report-borrowing="${borrowing.id}">
          <div class="field">
            <label for="borrowing-incident-${borrowing.id}">Signaler un incident d emprunt</label>
            <textarea id="borrowing-incident-${borrowing.id}" name="description" rows="2" placeholder="Decrivez le probleme rencontre"></textarea>
          </div>
          <button class="btn secondary" type="submit">Signaler l incident</button>
        </form>
      ` : ''}
    </article>
  `;
}

function bindBorrowingActions() {
  document.querySelectorAll('[data-borrowing-command]').forEach((button) => {
    button.addEventListener('click', async () => {
      try {
        if (button.dataset.borrowingCommand === 'request-extension') {
          const reason = window.prompt('Motif de la prolongation') || '';
          if (!reason.trim()) return;
          const extensionResult = await api(`/api/borrowings/${button.dataset.borrowingId}/request-extension`, {
            method: 'POST',
            body: JSON.stringify({ reason })
          });
          state.message = { type: 'success', text: extensionResult.message };
          await loadBorrowings();
          render();
          return;
        }
        const result = await api(`/api/borrowings/${button.dataset.borrowingId}/${button.dataset.borrowingCommand}`, { method: 'POST' });
        state.message = { type: 'success', text: result.message };
        await loadBorrowings();
        render();
      } catch (error) {
        setMessage('error', error.message);
      }
    });
  });
  document.querySelectorAll('[data-extension-decision]').forEach((button) => {
    button.addEventListener('click', async () => {
      try {
        const result = await api(`/api/borrowings/${button.dataset.borrowingId}/extension-decision`, {
          method: 'POST',
          body: JSON.stringify({ decision: button.dataset.extensionDecision })
        });
        state.message = { type: 'success', text: result.message };
        await loadBorrowings();
        render();
      } catch (error) {
        setMessage('error', error.message);
      }
    });
  });
  document.querySelectorAll('[data-return-borrowing]').forEach((form) => {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      try {
        const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
        const result = await api(`/api/borrowings/${form.dataset.returnBorrowing}/return`, {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        state.message = { type: 'success', text: result.message };
        await loadBorrowings();
        render();
      } catch (error) {
        setMessage('error', firstValidationError(error.payload?.errors) || error.message);
      }
    });
  });
  document.querySelectorAll('[data-report-borrowing]').forEach((form) => {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      try {
        const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
        const result = await api(`/api/borrowings/${form.dataset.reportBorrowing}/report-incident`, {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        state.view = 'incidents';
        state.message = { type: 'success', text: result.message };
        render();
      } catch (error) {
        setMessage('error', firstValidationError(error.payload?.errors) || error.message);
      }
    });
  });
}

async function loadIncidents() {
  try {
    const { incidents } = await api('/api/incidents');
    state.incidents = incidents;
    renderIncidents();
  } catch (error) {
    setMessage('error', error.message);
  }
}

function renderIncidents() {
  const target = document.querySelector('#incidents-list');
  if (!target) return;
  if (!state.incidents.length) {
    target.innerHTML = '<p class="muted">Aucun incident a afficher.</p>';
    return;
  }
  target.innerHTML = `
    <div class="incident-list">
      ${state.incidents.map(incidentTemplate).join('')}
    </div>
  `;
  bindIncidentActions();
}

function incidentTemplate(incident) {
  return `
    <article class="incident-card">
      <div>
        <div class="bike-title-row">
          <h4>${escapeHtml(incident.bikeName || `Incident #${incident.id}`)}</h4>
          <span class="badge status-${incident.status}">${incidentLabels[incident.status] || incident.status}</span>
        </div>
        <p><strong>${incidentTypeLabels[incident.type] || incident.type}</strong> · Signale par ${escapeHtml(incident.reporterName)} · ${formatDate(incident.createdAt)}</p>
        <p>${escapeHtml(incident.description)}</p>
        ${incident.resolutionNote ? `<p class="success-text">Resolution: ${escapeHtml(incident.resolutionNote)}</p>` : ''}
      </div>
      ${state.user.role === 'admin' && incident.status === 'open' ? `
        <form class="compact-form incident-resolution" data-resolve-incident="${incident.id}">
          <div class="field">
            <label for="resolution-note-${incident.id}">Note de resolution</label>
            <textarea id="resolution-note-${incident.id}" name="resolutionNote" rows="2" placeholder="Decision prise, suivi effectue"></textarea>
          </div>
          <label class="check-row">
            <input type="checkbox" name="suspendBike" value="1">
            Suspendre le velo
          </label>
          <button class="btn" type="submit">Resoudre</button>
        </form>
      ` : ''}
    </article>
  `;
}

function bindIncidentActions() {
  document.querySelectorAll('[data-resolve-incident]').forEach((form) => {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(event.currentTarget).entries());
      const payload = {
        resolutionNote: data.resolutionNote,
        suspendBike: Boolean(data.suspendBike)
      };
      try {
        const result = await api(`/api/incidents/${form.dataset.resolveIncident}/resolve`, {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        state.message = { type: 'success', text: result.message };
        await loadIncidents();
        render();
      } catch (error) {
        setMessage('error', firstValidationError(error.payload?.errors) || error.message);
      }
    });
  });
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

async function loadAdmin() {
  if (state.user.role !== 'admin') return;
  try {
    bindAdminFilters();
    const [dashboard, usersResult, bikesResult, borrowingsResult] = await Promise.all([
      api('/api/admin/dashboard'),
      api(`/api/admin/users${adminUserFilterQuery()}`),
      api('/api/admin/bikes'),
      api('/api/admin/borrowings')
    ]);
    state.admin.counts = dashboard.counts;
    state.admin.users = usersResult.users;
    state.admin.bikes = bikesResult.bikes;
    state.admin.borrowings = borrowingsResult.borrowings;
    renderAdminDashboard();
    renderAdminUsers();
    renderAdminBikes();
    renderAdminBorrowings();
  } catch (error) {
    setMessage('error', error.message);
  }
}

function adminUserFilterQuery() {
  const params = new URLSearchParams(state.admin.filters);
  const query = params.toString();
  return query ? `?${query}` : '';
}

function bindAdminFilters() {
  document.querySelector('#admin-user-filters')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    state.admin.filters = Object.fromEntries(Object.entries(data).filter(([, value]) => value));
    loadAdmin();
  });
  document.querySelector('#reset-admin-filters')?.addEventListener('click', () => {
    state.admin.filters = {};
    render();
  });
}

function renderAdminDashboard() {
  const target = document.querySelector('#admin-dashboard');
  if (target) target.innerHTML = adminDashboardTemplate();
}

function renderAdminUsers() {
  const target = document.querySelector('#admin-users');
  if (!target) return;
  if (!state.admin.users.length) {
    target.innerHTML = '<p class="muted">Aucun utilisateur ne correspond aux filtres.</p>';
    return;
  }
  target.innerHTML = `
      <table class="table">
        <thead>
          <tr><th>Nom</th><th>Email</th><th>Role</th><th>Statut</th><th>Secteur</th><th>Action</th></tr>
        </thead>
        <tbody>
          ${state.admin.users.map((user) => `
            <tr>
              <td>${escapeHtml(user.displayName)}</td>
              <td>${escapeHtml(user.email)}</td>
              <td><span class="badge ${user.role === 'admin' ? 'admin' : ''}">${user.role === 'admin' ? 'Admin' : 'Membre'}</span></td>
              <td><span class="badge ${user.status === 'suspended' ? 'suspended' : ''}">${user.status === 'suspended' ? 'Suspendu' : 'Actif'}</span></td>
              <td>${escapeHtml(user.sector)}</td>
              <td>
                ${user.role === 'admin' && user.id === state.user.id ? '<span class="muted">Compte courant</span>' : user.status === 'suspended'
                  ? `<button class="btn secondary" data-admin-user-command="reactivate" data-user-id="${user.id}">Reactiver</button>`
                  : `<button class="btn danger" data-admin-user-command="suspend" data-user-id="${user.id}">Suspendre</button>`}
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  bindAdminUserActions();
}

function renderAdminBikes() {
  const target = document.querySelector('#admin-bikes');
  if (!target) return;
  if (!state.admin.bikes.length) {
    target.innerHTML = '<p class="muted">Aucun velo a afficher.</p>';
    return;
  }
  target.innerHTML = `
    <table class="table">
      <thead>
        <tr><th>Velo</th><th>Proprietaire</th><th>Type</th><th>Secteur</th><th>Statut</th></tr>
      </thead>
      <tbody>
        ${state.admin.bikes.map((bike) => `
          <tr>
            <td>${escapeHtml(bike.name)}</td>
            <td>${escapeHtml(bike.ownerName)}</td>
            <td>${escapeHtml(bike.type)}</td>
            <td>${escapeHtml(bike.sector)}</td>
            <td><span class="badge status-${bike.status}">${statusLabels[bike.status] || bike.status}</span></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function renderAdminBorrowings() {
  const target = document.querySelector('#admin-borrowings');
  if (!target) return;
  if (!state.admin.borrowings.length) {
    target.innerHTML = '<p class="muted">Aucun emprunt a afficher.</p>';
    return;
  }
  target.innerHTML = `
    <table class="table">
      <thead>
        <tr><th>Velo</th><th>Emprunteur</th><th>Proprietaire</th><th>Statut</th><th>Retour prevu</th><th>Action</th></tr>
      </thead>
      <tbody>
        ${state.admin.borrowings.map((borrowing) => `
          <tr>
            <td>${escapeHtml(borrowing.bikeName)}</td>
            <td>${escapeHtml(borrowing.borrowerName)}</td>
            <td>${escapeHtml(borrowing.ownerName)}</td>
            <td><span class="badge status-${borrowing.status}">${borrowingLabels[borrowing.status] || borrowing.status}</span></td>
            <td>${formatDate(borrowing.dueAt)}</td>
            <td>${borrowing.status === 'active' ? `<button class="btn danger" data-force-close-borrowing="${borrowing.id}">Cloturer</button>` : '<span class="muted">-</span>'}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
  bindAdminBorrowingActions();
}

function bindAdminUserActions() {
  document.querySelectorAll('[data-admin-user-command]').forEach((button) => {
    button.addEventListener('click', async () => {
      try {
        const command = button.dataset.adminUserCommand;
        const body = command === 'suspend'
          ? { reason: window.prompt('Raison de la suspension') || '' }
          : {};
        if (command === 'suspend' && !body.reason.trim()) return;
        const result = await api(`/api/admin/users/${button.dataset.userId}/${command}`, {
          method: 'POST',
          body: JSON.stringify(body)
        });
        state.message = { type: 'success', text: result.message };
        await loadAdmin();
        render();
      } catch (error) {
        setMessage('error', firstValidationError(error.payload?.errors) || error.message);
      }
    });
  });
}

function bindAdminBorrowingActions() {
  document.querySelectorAll('[data-force-close-borrowing]').forEach((button) => {
    button.addEventListener('click', async () => {
      const reason = window.prompt('Raison de la cloture') || '';
      if (!reason.trim()) return;
      const bikeStatus = window.prompt('Statut du velo apres cloture: available, maintenance ou suspended', 'available') || 'available';
      try {
        const result = await api(`/api/admin/borrowings/${button.dataset.forceCloseBorrowing}/force-close`, {
          method: 'POST',
          body: JSON.stringify({ reason, bikeStatus })
        });
        state.message = { type: 'success', text: result.message };
        await loadAdmin();
        render();
      } catch (error) {
        setMessage('error', firstValidationError(error.payload?.errors) || error.message);
      }
    });
  });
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

function formatDate(value) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat('fr-CA', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
}

init();
