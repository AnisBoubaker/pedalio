const state = {
  user: null,
  view: 'dashboard',
  authMode: 'login',
  message: null
};

const sectors = ['Centre', 'Plateau', 'Villeray', 'Rosemont', 'Hochelaga', 'Verdun', 'Outremont'];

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
    actions: 'Actions sensibles',
    admin: 'Administration'
  }[state.view] || 'Pedalio';
}

function subtitleForView() {
  return {
    dashboard: 'Vue d ensemble de votre compte et de votre activite.',
    profile: 'Gardez vos informations de contact et votre secteur a jour.',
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
          <button class="btn secondary" data-view="actions">Voir les actions</button>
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
        <button class="btn" id="create-bike-action">Declarer un velo</button>
      </article>
      <article class="panel half">
        <h3>Demander un emprunt</h3>
        <p>Demandez l acces a un velo disponible lorsque votre statut de membre le permet.</p>
        <button class="btn" id="borrow-bike-action">Demander un emprunt</button>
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

function fieldTemplate(name, label, type, value) {
  return `
    <div class="field">
      <label for="${name}">${label}</label>
      <input id="${name}" name="${name}" type="${type}" value="${escapeAttr(value || '')}" required>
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
