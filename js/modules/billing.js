/**
 * Al Hashimi Electrical Installation Works LLC
 * Module: Project Billing & Accounting (Ledgerly Integration)
 * Scoped inside Admin Dashboard -> Billing & Accounting tab
 */

(function () {
  const AED = n => 'AED\u00A0' + Number(n || 0).toLocaleString('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m]));
  const safeImg = u => (typeof u === 'string' && /^(data:image\/(png|jpeg|jpg|gif|webp);base64,[a-zA-Z0-9+/=]+|https:\/\/[^"'<>\s]+)$/.test(u.trim())) ? u.trim() : '';
  const safeId = id => String(id ?? '').replace(/[^a-zA-Z0-9_-]/g, '');

  const seed = {
    projects: [],
    progressClaims: [],
    receipts: [],
    purchases: [],
    vendors: [],
    expenseCategories: ['Materials', 'Transport', 'Plant & equipment', 'Repairs & maintenance', 'Utilities', 'Business renewal', 'Other'],
    company: {
      name: 'Al Hashimi Electrical Installation Works LLC',
      address: 'Hor Al Anz, Deira, Dubai, UAE',
      trn: '100277707400003',
      contactName: 'Mr. Binoji K. Varghese',
      phone: '+971 52 897 4123',
      email: 'info@alhashimillc.com',
      taxPrefix: 'TI',
      taxSerialStart: 1,
      taxSerialDigits: 4,
      taxFormat: '{PREFIX}-{YEAR}-{SEQ}',
      dateFormat: 'DD/MM/YYYY',
      logo: '',
      stamp: '',
      signature: ''
    },
    taxRate: 5
  };

  let data;
  try {
    data = JSON.parse(localStorage.getItem('ledgerlyData')) || JSON.parse(JSON.stringify(seed));
  } catch {
    data = JSON.parse(JSON.stringify(seed));
  }

  data.projects = data.projects || [];
  data.progressClaims = data.progressClaims || [];
  data.receipts = data.receipts || [];
  data.purchases = data.purchases || [];
  data.vendors = data.vendors || [];
  data.expenseCategories = data.expenseCategories || seed.expenseCategories;
  data.company = { ...seed.company, ...(data.company || {}) };
  if (data.company.name === 'Acme Trading LLC' || data.company.name === 'Al Hashimi Electrical Installation Work') {
    data.company.name = 'Al Hashimi Electrical Installation Works LLC';
  }
  if (!data.company.email || data.company.email === 'dubaiinfo@alhashimillc.com') {
    data.company.email = 'info@alhashimillc.com';
  }

  let rtdb = null;
  let auth = null;
  function getFirebaseServices() {
    try {
      if (typeof firebase !== 'undefined') {
        if (!firebase.apps.length && typeof window !== 'undefined' && window.FIREBASE_CONFIG) {
          firebase.initializeApp(window.FIREBASE_CONFIG);
        }
        if (firebase.apps.length) {
          if (!rtdb && typeof firebase.database === 'function') {
            rtdb = firebase.database();
          }
          if (!auth && typeof firebase.auth === 'function') {
            auth = firebase.auth();
          }
        }
      }
    } catch (e) {
      console.warn('Billing Firebase init notice:', e);
    }
    return { rtdb, auth };
  }
  function getRtdb() {
    return getFirebaseServices().rtdb;
  }

  function setSyncStatus(text, color) {
    const el = document.getElementById('ledgerlySyncStatus');
    if (el) {
      el.textContent = text;
      if (color) el.style.color = color;
    }
  }

  function save() {
    data.billingUpdatedAt = new Date().toISOString();
    try {
      localStorage.setItem('ledgerlyData', JSON.stringify(data));
    } catch (e) {
      console.warn('Could not save billing data:', e);
    }
    const { rtdb: dbRef, auth: authRef } = getFirebaseServices();
    if (dbRef && authRef && authRef.currentUser) {
      setSyncStatus('● Syncing...', '#fde047');
      const cleanPayload = JSON.parse(JSON.stringify(data));
      dbRef.ref('billing_ledger').set(cleanPayload)
        .then(() => setSyncStatus('● Cloud Synced', '#4ade80'))
        .catch(err => {
          console.warn('Cloud billing sync warning:', err);
          setSyncStatus('⚠ Sync Error: ' + (err.code || err.message || 'unknown'), '#f87171');
        });
    } else if (dbRef) {
      setSyncStatus('○ Sign in for Cloud Sync', '#94a3b8');
    } else {
      setSyncStatus('○ Local Only', '#94a3b8');
    }
  }

  const VALID_PAGES = ['Overview', 'Projects', 'Progress bills', 'Purchases', 'VAT Summary', 'Company', 'Admin'];
  const SUPER_ADMINS = ['info@alhashimill.com', 'info@alhashimillc.com'];
  const ROLE_PRESETS = {
    'Full Admin': { Overview: true, Projects: true, 'Progress bills': true, Purchases: true, 'VAT Summary': true, Company: true, Admin: true },
    'Accountant': { Overview: true, Projects: true, 'Progress bills': true, Purchases: true, 'VAT Summary': true, Company: false, Admin: false },
    'Site Billing': { Overview: true, Projects: true, 'Progress bills': true, Purchases: true, 'VAT Summary': false, Company: false, Admin: false },
    'Purchase Entry': { Overview: false, Projects: false, 'Progress bills': false, Purchases: true, 'VAT Summary': false, Company: false, Admin: false }
  };
  let currentUserEmail = '';
  let currentUserPerms = null;
  let billingUsers = {};
  const emailToKey = em => String(em || '').trim().toLowerCase().replace(/\./g, ',');
  const isSuperAdmin = () => SUPER_ADMINS.includes(String(currentUserEmail || '').trim().toLowerCase());
  function setUserBadge(email, role) {
    const el = document.getElementById('ledgerlyUserBadge');
    if (!el) return;
    if (email) {
      el.textContent = role ? `${email} · ${role}` : email;
      el.style.display = '';
    } else {
      el.textContent = '';
      el.style.display = 'none';
    }
  }

  const hasPerm = p => {
    if (p === 'Admin') return isSuperAdmin();
    if (isSuperAdmin() || !currentUserPerms) return true;
    return Boolean(currentUserPerms[p]);
  };
  let page = 'Overview';
  let activeProjectId = null;
  try {
    const savedPage = localStorage.getItem('ledgerlyPage');
    if (VALID_PAGES.includes(savedPage)) page = savedPage;
  } catch (e) {}
  function setPage(p) {
    activeProjectId = null;
    page = VALID_PAGES.includes(p) ? p : 'Overview';
    try { localStorage.setItem('ledgerlyPage', page); } catch (e) {}
  }
  let vatFrom = '';
  let vatTo = '';
  let purchaseFrom = '';
  let purchaseTo = '';
  let purchaseVendor = '';

  function badge(s) {
    const cls = String(s || '').toLowerCase().replace(/[^a-z0-9_-]+/g, '-');
    return `<span class="ledgerly-badge ${esc(cls)}">${esc(s)}</span>`;
  }

  function table(headers, rows) {
    return `<div class="ledgerly-tablewrap"><table class="ledgerly-table"><thead><tr>${headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows || `<tr><td colspan="${headers.length}" class="empty">Nothing here yet</td></tr>`}</tbody></table></div>`;
  }

  function heading(title, sub, button = '', callback = '') {
    const orgName = (data.company?.name || 'AL HASHIMI ELECTRICAL INSTALLATION WORKS LLC').toUpperCase();
    return `<div class="ledgerly-heading">
      <div>
        <div class="ledgerly-eyebrow">${esc(orgName)} &middot; AED</div>
        <h1>${esc(title)}</h1>
        <div class="ledgerly-sub">${esc(sub)}</div>
      </div>
      <div>${button ? `<button type="button" class="ledgerly-btn primary" onclick="${callback}">+ ${esc(button)}</button>` : ''}</div>
    </div>`;
  }

  function showDate(value) {
    if (!value) return '—';
    const parts = String(value).slice(0, 10).split('-');
    if (parts.length !== 3) return esc(value);
    const [y, m, d] = parts;
    return esc(data.company?.dateFormat === 'MM/DD/YYYY' ? `${m}/${d}/${y}` : data.company?.dateFormat === 'YYYY-MM-DD' ? `${y}-${m}-${d}` : `${d}/${m}/${y}`);
  }

  const byDateDesc = (aD, bD, aId, bId) => String(bD || '').slice(0, 10).localeCompare(String(aD || '').slice(0, 10)) || String(bId || '').localeCompare(String(aId || ''));
  const byDateAsc = (aD, bD, aId, bId) => String(aD || '').slice(0, 10).localeCompare(String(bD || '').slice(0, 10)) || String(aId || '').localeCompare(String(bId || ''));

  const cashReceived = c => data.receipts.filter(r => r.claimId === c.id).reduce((s, r) => s + r.amount, 0);
  const projectClaims = p => data.progressClaims.filter(c => c.projectId === p.id);
  const projectReceivedToDate = p => {
    const opening = p.openingReceived || 0;
    const prevBeforeVat = projectClaims(p).reduce((s, c) => {
      const bv = c.taxInvoiceNo ? (c.netBeforeVat || 0) : (c.proformaBeforeVat || 0);
      return s + bv;
    }, 0);
    return +(opening + prevBeforeVat).toFixed(2);
  };
  const openingLeft = p => Math.max(0, (p.openingReceived || 0) - (p.openingAllocated || 0));
  const dueAmount = c => {
    const base = c.netBeforeVat ?? Math.max(0, (c.netPayable || 0) - (c.vat || 0));
    const postIssue = Math.max(0, cashReceived(c) - (c.receiptsIncludedAtIssue || 0));
    return Math.max(0, base - postIssue);
  };

  function openModal(title, desc, formHtml) {
    const m = document.getElementById('ledgerlyModal');
    if (!m) return;
    document.getElementById('ledgerlyMtitle').textContent = title;
    document.getElementById('ledgerlyMdesc').textContent = desc;
    document.getElementById('ledgerlyMform').innerHTML = formHtml;
    m.classList.add('show');
  }

  function closeModal() {
    const m = document.getElementById('ledgerlyModal');
    if (m) m.classList.remove('show');
  }

  function exportData() {
    const text = Object.entries(data).map(([k, v]) => `${k}\n${JSON.stringify(v)}`).join('\n');
    const blob = new Blob([text], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'alhashimi-billing-export.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function homeProgress() {
    const claims = data.progressClaims;
    const openings = data.projects.reduce((n, p) => n + openingLeft(p), 0);
    const payments = data.receipts.reduce((n, r) => n + r.amount, 0);
    const invoiced = claims.filter(c => c.taxInvoiceNo).reduce((n, c) => n + (c.netBeforeVat ?? 0), 0);
    const afterIssue = claims.filter(c => c.taxInvoiceNo).reduce((n, c) => n + Math.max(0, cashReceived(c) - (c.receiptsIncludedAtIssue || 0)), 0);
    const balance = Math.max(0, invoiced - afterIssue - openings);
    const expenses = data.purchases.reduce((n, b) => n + b.net, 0);
    const vat = claims.filter(c => c.taxInvoiceNo).reduce((n, c) => n + (c.vat || 0), 0);

    return `${heading('Project billing overview', 'Running bills, payments excluding VAT, expenses and tax.', 'New proforma', 'LedgerlyApp.newProgressClaim()')}
    <div class="ledgerly-stats">
      <div class="ledgerly-card"><div class="ledgerly-stathead">Projects</div><div class="value">${data.projects.length}</div><div class="trend">Sites under contract</div></div>
      <div class="ledgerly-card"><div class="ledgerly-stathead">Progress bills</div><div class="value">${claims.length}</div><div class="trend">${AED(claims.reduce((n, c) => n + c.claimAmount, 0))} claimed</div></div>
      <div class="ledgerly-card"><div class="ledgerly-stathead">Received &middot; excl. VAT</div><div class="value">${AED(openings + payments)}</div><div class="trend">Earlier receipts &amp; payments</div></div>
      <div class="ledgerly-card"><div class="ledgerly-stathead">Balance &middot; excl. VAT</div><div class="value">${AED(balance)}</div><div class="trend">Issued tax bills less receipts</div></div>
      <div class="ledgerly-card"><div class="ledgerly-stathead">Purchase costs</div><div class="value">${AED(expenses)}</div><div class="trend">Before VAT</div></div>
      <div class="ledgerly-card"><div class="ledgerly-stathead">VAT on tax invoices</div><div class="value">${AED(vat)}</div><div class="trend">Current bills only</div></div>
    </div>
    <section class="ledgerly-card ledgerly-panel">
      <div class="ledgerly-panelhead"><h3>Project review</h3><button type="button" class="ledgerly-link" onclick="LedgerlyApp.go('Projects')">All projects &rarr;</button></div>
      ${table(['Project', 'Project value', 'Bills', 'Received ex. VAT', 'Balance ex. VAT', 'Purchase bills', 'Project cost', 'Profit estimate'], data.projects.map(p => {
        const cs = projectClaims(p), ids = new Set(cs.map(c => c.id));
        const payment = data.receipts.filter(r => ids.has(r.claimId)).reduce((n, r) => n + r.amount, 0);
        const left = openingLeft(p);
        const inv = cs.filter(c => c.taxInvoiceNo).reduce((n, c) => n + (c.netBeforeVat || 0), 0);
        const post = cs.filter(c => c.taxInvoiceNo).reduce((n, c) => n + Math.max(0, cashReceived(c) - (c.receiptsIncludedAtIssue || 0)), 0);
        const alloc = data.purchases.flatMap(b => (b.allocations || []).filter(a => a.bucket === 'Project' && a.projectId === p.id).map(a => ({ b, a })));
        const cost = alloc.reduce((n, x) => n + x.a.net, 0);
        const income = cs.filter(c => c.taxInvoiceNo).reduce((n, c) => n + (c.certifiedAmount || 0), 0);
        return `<tr><td><button type="button" class="ledgerly-link" onclick="LedgerlyApp.projectLedger('${safeId(p.id)}')">${esc(p.name)}</button><div class="ledgerly-smallmuted">${esc(p.site || '')}</div></td><td class="num">${AED(p.contractValue)}</td><td>${cs.length}</td><td class="num">${AED(payment + left)}</td><td class="num">${AED(Math.max(0, inv - post - left))}</td><td><button type="button" class="ledgerly-link" onclick="LedgerlyApp.projectLedger('${safeId(p.id)}')">${new Set(alloc.map(x => x.b.id)).size}</button></td><td class="num">${AED(cost)}</td><td class="num">${AED(income - cost)}</td></tr>`;
      }).join(''))}
    </section>`;
  }

  function projectsPage() {
    return `${heading('Projects & sites', 'Set advance recovery, retention and VAT for each project; edit them later from this list.', 'New project', 'LedgerlyApp.openProjectForm()')}
    <section class="ledgerly-card ledgerly-panel">
      ${table(['Project / site', 'Client', 'Project value', 'Advance', 'Recovery', 'Retention', 'Bills', 'Received ex. VAT', 'Balance ex. VAT', 'Cost', 'Profit est.', 'Actions'], data.projects.map(p => {
        const cs = projectClaims(p), ids = new Set(cs.map(c => c.id));
        const payments = data.receipts.filter(r => ids.has(r.claimId)).reduce((n, r) => n + r.amount, 0);
        const left = openingLeft(p);
        const invoiced = cs.filter(c => c.taxInvoiceNo).reduce((n, c) => n + (c.netBeforeVat || 0), 0);
        const later = cs.filter(c => c.taxInvoiceNo).reduce((n, c) => n + Math.max(0, cashReceived(c) - (c.receiptsIncludedAtIssue || 0)), 0);
        const alloc = data.purchases.flatMap(b => (b.allocations || []).filter(a => a.bucket === 'Project' && a.projectId === p.id).map(a => ({ b, a })));
        const cost = alloc.reduce((n, x) => n + x.a.net, 0);
        const income = cs.filter(c => c.taxInvoiceNo).reduce((n, c) => n + (c.certifiedAmount || 0), 0);
        return `<tr><td><b>${esc(p.name)}</b><div class="ledgerly-smallmuted">${esc(p.site || '')}</div></td><td>${esc(p.client)}</td><td class="num">${AED(p.contractValue)}</td><td class="num">${AED(p.advanceReceived || 0)}</td><td>${p.advanceRecoveryRate ? `${esc(p.advanceRecoveryRate)}%` : 'N/A'}</td><td>${p.retentionEnabled ? `${esc(p.retentionRate || 0)}%` : 'N/A'}</td><td>${cs.length}</td><td class="num">${AED(payments + left)}</td><td class="num">${AED(Math.max(0, invoiced - later - left))}</td><td class="num">${AED(cost)}</td><td class="num">${AED(income - cost)}</td><td><span class="ledgerly-actgroup"><button type="button" class="ledgerly-link" onclick="LedgerlyApp.editProject('${safeId(p.id)}')">Edit</button><button type="button" class="ledgerly-link danger" onclick="LedgerlyApp.deleteProject('${safeId(p.id)}')">Delete</button><button type="button" class="ledgerly-link" onclick="LedgerlyApp.projectLedger('${safeId(p.id)}')">Review &rarr;</button></span></td></tr>`;
      }).join(''))}
    </section>
    <div class="ledgerly-notice">Use <b>Edit</b> to change the advance amount or recovery percentage, and to switch retention or VAT rules on or off.</div>`;
  }

  function projectLedger(id) {
    const p = data.projects.find(x => x.id === id);
    if (!p) { activeProjectId = null; return; }
    activeProjectId = p.id;
    const cs = projectClaims(p), ids = new Set(cs.map(c => c.id));
    const linked = data.receipts.filter(r => ids.has(r.claimId));
    const paid = linked.reduce((n, r) => n + r.amount, 0);
    const unallocated = openingLeft(p);
    const invoiced = cs.filter(c => c.taxInvoiceNo).reduce((n, c) => n + (c.netBeforeVat || 0), 0);
    const post = cs.filter(c => c.taxInvoiceNo).reduce((n, c) => n + Math.max(0, cashReceived(c) - (c.receiptsIncludedAtIssue || 0)), 0);
    const balance = Math.max(0, invoiced - post - unallocated);
    const received = paid + unallocated;
    const alloc = data.purchases.flatMap(b => (b.allocations || []).filter(a => a.bucket === 'Project' && a.projectId === p.id).map(a => ({ bill: b, line: a })));
    const cost = alloc.reduce((n, x) => n + x.line.net, 0);
    const income = cs.filter(c => c.taxInvoiceNo).reduce((n, c) => n + (c.certifiedAmount || 0), 0);

    document.getElementById('ledgerlyContent').innerHTML = `${heading(p.name + ' — Project review', `${p.client} · ${p.clientType}`, 'New proforma', `LedgerlyApp.newProgressClaim('${safeId(p.id)}')`)}
    <div class="ledgerly-stats">
      <div class="ledgerly-card"><div class="ledgerly-stathead">Project value</div><div class="value">${AED(p.contractValue)}</div><div class="trend">${cs.reduce((n, c) => n + c.progressPercent, 0)}% progress</div></div>
      <div class="ledgerly-card"><div class="ledgerly-stathead">Received &middot; excl. VAT</div><div class="value">${AED(received)}</div><div class="trend">${linked.length} bill receipts</div></div>
      <div class="ledgerly-card"><div class="ledgerly-stathead">Balance &middot; excl. VAT</div><div class="value">${AED(balance)}</div><div class="trend">Issued bill balance</div></div>
      <div class="ledgerly-card"><div class="ledgerly-stathead">Purchase bills</div><div class="value">${new Set(alloc.map(x => x.bill.id)).size}</div><div class="trend">Site cost ${AED(cost)}</div></div>
      <div class="ledgerly-card"><div class="ledgerly-stathead">VAT on issued bills</div><div class="value">${AED(cs.reduce((n, c) => n + (c.taxInvoiceNo ? c.vat || 0 : 0), 0))}</div></div>
      <div class="ledgerly-card"><div class="ledgerly-stathead">Profit estimate</div><div class="value">${AED(income - cost)}</div><div class="trend">Certified less cost</div></div>
    </div>
    <section class="ledgerly-card ledgerly-panel">
      <div class="ledgerly-panelhead"><h3>Progress bills</h3><button type="button" class="ledgerly-btn" onclick="LedgerlyApp.editProject('${safeId(p.id)}')">Edit project</button></div>
      ${table(['Proforma / RAB', 'Issue date', 'Progress', 'Bill amount', 'Received', 'Balance', 'Retention', 'Tax inv no.', 'VAT', 'Total', 'Stage'], cs.slice().sort((a, b) => byDateDesc(a.taxDate || a.date, b.taxDate || b.date, a.id, b.id)).map(c => `<tr><td>${esc(c.proformaNo)}<div class="ledgerly-smallmuted">${esc(c.runningBillNo || '')}</div></td><td>${showDate(c.taxDate || c.date)}</td><td>${esc(c.progressPercent)}%</td><td class="num">${AED(c.taxInvoiceNo ? c.certifiedAmount : c.claimAmount)}</td><td class="num">${AED(c.taxInvoiceNo ? c.receiptsIncludedAtIssue || 0 : c.proformaReceived || 0)}</td><td class="num">${AED(c.taxInvoiceNo ? dueAmount(c) : Math.max(0, (c.claimAmount || 0) - (c.proformaReceived || 0)))}</td><td>${esc(c.retentionRate || 0)}% &middot; ${AED(c.retention || 0)}</td><td>${esc(c.taxInvoiceNo || '—')}</td><td class="num">${AED(c.taxInvoiceNo ? c.vat || 0 : c.proformaVat || 0)}</td><td class="num">${AED(c.taxInvoiceNo ? c.netPayable : c.proformaTotal || 0)}</td><td>${badge(c.status)}</td></tr>`).join(''))}
    </section>
    <section class="ledgerly-card ledgerly-panel" style="margin-top:14px">
      <div class="ledgerly-panelhead"><h3>Payment receipts by bill</h3><span class="ledgerly-smallmuted">Excluding VAT</span></div>
      ${table(['Date', 'Proforma / tax invoice', 'Reference', 'Amount'], [...linked.slice().sort((a, b) => byDateDesc(a.date, b.date, a.id, b.id)).map(r => { const c = cs.find(x => x.id === r.claimId); return `<tr><td>${showDate(r.date)}</td><td>${esc(c?.proformaNo || '')} &middot; ${esc(c?.taxInvoiceNo || c?.runningBillNo || '')}</td><td>${esc(r.reference || '—')}</td><td class="num">${AED(r.amount)}</td></tr>`; }), ...(unallocated ? [`<tr><td>Opening balance</td><td>Not assigned to bill</td><td>Before Ledgerly</td><td class="num">${AED(unallocated)}</td></tr>`] : [])].join(''))}
    </section>
    <section class="ledgerly-card ledgerly-panel" style="margin-top:14px">
      <div class="ledgerly-panelhead"><h3>Purchased items &amp; bills for this project</h3><span class="ledgerly-smallmuted">${new Set(alloc.map(x => x.bill.id)).size} bills &middot; ${AED(cost)} before VAT</span></div>
      ${table(['Supplier bill no.', 'Shop / supplier', 'Date', 'Category', 'Items / description', 'Allocated net', 'VAT', 'Total'], alloc.slice().sort((a, b) => byDateDesc(a.bill.date, b.bill.date, a.bill.id, b.bill.id)).map(x => `<tr><td>${esc(x.bill.invoiceNo)}</td><td>${esc(x.bill.vendor)}${x.bill.vendorTrn ? `<div class="ledgerly-smallmuted">TRN: ${esc(x.bill.vendorTrn)}</div>` : ''}</td><td>${showDate(x.bill.date)}</td><td>${esc(x.line.category)}</td><td>${esc(x.line.description || '—')}</td><td class="num">${AED(x.line.net)}</td><td class="num">${AED(x.line.vat)}</td><td class="num">${AED(x.line.net + x.line.vat)}</td></tr>`).join(''))}
    </section>`;
  }

  function progressBillsPage() {
    const rows = data.progressClaims.slice().sort((a, b) => byDateDesc(a.taxDate || a.date, b.taxDate || b.date, a.id, b.id)).map(c => {
      const p = data.projects.find(x => x.id === c.projectId) || {};
      const gross = c.taxInvoiceNo ? (c.certifiedAmount || 0) : c.claimAmount;
      const received = c.taxInvoiceNo ? (c.receiptsIncludedAtIssue || 0) : (c.proformaReceived || 0);
      const balance = Math.max(0, gross - received);
      const ret = c.retention || 0;
      const vat = c.taxInvoiceNo ? c.vat || 0 : c.proformaVat || 0;
      const total = c.taxInvoiceNo ? c.netPayable : c.proformaTotal;
      const next = c.status === 'Proforma submitted' ? 'Client review' : c.status === 'Certified' ? 'Issue tax invoice' : c.taxInvoiceNo && dueAmount(c) > 0 ? 'Record receipt' : 'View';
      return `<tr>
        <td><b>${esc(c.proformaNo)}</b><div class="ledgerly-smallmuted">${esc(c.runningBillNo || '—')}</div></td>
        <td>${esc(p.name || '')} &middot; ${esc(p.site || '')}</td>
        <td>${showDate(c.taxDate || c.date)}</td>
        <td class="num">${AED(p.contractValue)}</td>
        <td>${esc(c.progressPercent)}%</td>
        <td class="num">${AED(gross)}</td>
        <td class="num">${AED(received)}</td>
        <td class="num">${AED(balance)}</td>
        <td class="num">${AED(ret)}</td>
        <td>${esc(c.taxInvoiceNo || '—')}</td>
        <td class="num">${AED(vat)}</td>
        <td class="num"><b>${AED(total || 0)}</b></td>
        <td>${badge(c.status)}</td>
        <td><span class="ledgerly-actgroup">
          <button type="button" class="ledgerly-link" onclick="LedgerlyApp.editProgressClaim('${safeId(c.id)}')">Edit</button>
          <button type="button" class="ledgerly-link danger" onclick="LedgerlyApp.deleteProgressClaim('${safeId(c.id)}')">Delete</button>
          ${c.taxInvoiceNo ? `<button type="button" class="ledgerly-link" onclick="LedgerlyApp.creditDebitNote('${safeId(c.id)}')">CN / DN</button>` : ''}
          <button type="button" class="ledgerly-link" onclick="LedgerlyApp.printClaim('${safeId(c.id)}')">Print</button>
          <button type="button" class="ledgerly-link" onclick="LedgerlyApp.claimAction('${safeId(c.id)}')">${esc(next)}</button>
        </span></td>
      </tr>`;
    }).join('');

    return `${heading('Progress bills', 'Invoice number, issue date, project value, work progress, bill amount, payment received and balance.', 'New proforma', 'LedgerlyApp.newProgressClaim()')}
    <section class="ledgerly-card ledgerly-panel">${table(['Invoice / RAB no.', 'Project / site', 'Issue date', 'Project value', 'Progress', 'Running bill', 'Received', 'Balance', 'Retention', 'Tax inv no.', 'VAT', 'Total', 'Status', 'Actions'], rows)}</section>
    <div class="ledgerly-notice">Payment received and balance exclude VAT. Proforma and Tax Invoice use the same running-bill layout.</div>`;
  }

  function openProjectForm(existing) {
    const p = existing || { name: '', client: '', clientType: 'Main contractor', site: '', contractValue: 0, openingReceived: 0, retentionEnabled: true, retentionRate: 10, advanceReceived: 0, advanceRecoveryRate: 0, vatEnabled: true, vatRate: 5, clientAddress: '', clientTrn: '', clientContact: '' };
    openModal(
      existing ? 'Edit project profile' : 'New project',
      'Enter the client contact and project terms used on running bills.',
      `<div class="ledgerly-formgrid">
        <div class="ledgerly-field"><label>Project name</label><input name="name" required value="${esc(p.name || '')}"></div>
        <div class="ledgerly-field"><label>Client / contracting company</label><input name="client" required value="${esc(p.client || '')}"></div>
        <div class="ledgerly-field"><label>Client contact name</label><input name="clientContact" value="${esc(p.clientContact || '')}"></div>
        <div class="ledgerly-field"><label>Work awarded by</label><select name="clientType"><option ${p.clientType === 'Main contractor' ? 'selected' : ''}>Main contractor</option><option ${p.clientType === 'Owner direct' ? 'selected' : ''}>Owner direct</option></select></div>
        <div class="ledgerly-field"><label>Site / location</label><input name="site" value="${esc(p.site || '')}"></div>
        <div class="ledgerly-field"><label>Project value AED</label><input name="contractValue" type="number" step="0.01" value="${esc(p.contractValue || 0)}"></div>
        <div class="ledgerly-field"><label>Previously received (excl. VAT)</label><input name="openingReceived" type="number" step="0.01" value="${esc(p.openingReceived || 0)}"></div>
        <div class="ledgerly-field"><label>Client billing address</label><input name="clientAddress" value="${esc(p.clientAddress || '')}"></div>
        <div class="ledgerly-field"><label>Client TRN</label><input name="clientTrn" value="${esc(p.clientTrn || '')}"></div>
        <div class="ledgerly-field"><label>Retention applicable?</label><select name="retentionEnabled"><option value="true" ${p.retentionEnabled ? 'selected' : ''}>Yes</option><option value="false" ${!p.retentionEnabled ? 'selected' : ''}>No</option></select></div>
        <div class="ledgerly-field"><label>Retention rate (%)</label><input name="retentionRate" type="number" step="0.01" value="${esc(p.retentionRate ?? 10)}"></div>
        <div class="ledgerly-field"><label>Advance received AED</label><input name="advanceReceived" type="number" step="0.01" value="${esc(p.advanceReceived || 0)}"></div>
        <div class="ledgerly-field"><label>Advance recovery rate (%) &middot; 0 = N/A</label><input name="advanceRecoveryRate" type="number" step="0.01" value="${esc(p.advanceRecoveryRate || 0)}"></div>
        <div class="ledgerly-field"><label>VAT applicable?</label><select name="vatEnabled"><option value="true" ${p.vatEnabled !== false ? 'selected' : ''}>Yes</option><option value="false" ${p.vatEnabled === false ? 'selected' : ''}>No</option></select></div>
        <div class="ledgerly-field"><label>VAT rate (%)</label><input name="vatRate" type="number" step="0.01" value="${esc(p.vatRate ?? 5)}"></div>
      </div>
      <div id="lpProjectTrnErr" style="display:none;margin-top:10px;padding:8px 12px;border-radius:8px;background:rgba(239,68,68,0.14);border:1px solid rgba(239,68,68,0.35);color:#fca5a5;font-size:12px;"></div>
      <div class="ledgerly-dialogfoot">
        <button type="button" class="ledgerly-btn" onclick="LedgerlyApp.closeModal()">Cancel</button>
        <button type="submit" class="ledgerly-btn primary">${existing ? 'Save changes' : 'Save project'}</button>
      </div>`
    );
    const checkProjectTrn = () => {
      const mForm = document.getElementById('ledgerlyMform');
      const errEl = document.getElementById('lpProjectTrnErr');
      const cName = String(mForm?.querySelector('[name="client"]')?.value || '').trim().toLowerCase();
      const cTrn = String(mForm?.querySelector('[name="clientTrn"]')?.value || '').trim();
      let conflict = null;
      if (cTrn) {
        if (data.company?.trn && String(data.company.trn).trim() === cTrn) {
          conflict = data.company.name || 'Your company';
        } else {
          const hit = data.projects.find(x => x.id !== existing?.id && String(x.clientTrn || '').trim() === cTrn && String(x.client || '').trim().toLowerCase() !== cName);
          if (hit) conflict = hit.client;
        }
      }
      if (errEl) {
        errEl.textContent = conflict ? `TRN "${cTrn}" is already used by "${conflict}". Enter a unique TRN for this company.` : '';
        errEl.style.display = conflict ? 'block' : 'none';
      }
      return conflict;
    };
    const mFormProj = document.getElementById('ledgerlyMform');
    mFormProj?.querySelector('[name="client"]')?.addEventListener('input', checkProjectTrn);
    mFormProj?.querySelector('[name="clientTrn"]')?.addEventListener('input', checkProjectTrn);
    document.getElementById('ledgerlyMform').onsubmit = e => {
      e.preventDefault();
      if (checkProjectTrn()) {
        document.getElementById('ledgerlyMform')?.querySelector('[name="clientTrn"]')?.focus();
        return;
      }
      const f = new FormData(e.target);
      const saved = {
        id: existing?.id || 'p_' + Date.now(),
        name: f.get('name'),
        client: f.get('client'),
        clientContact: f.get('clientContact'),
        clientType: f.get('clientType'),
        site: f.get('site'),
        contractValue: +f.get('contractValue') || 0,
        openingReceived: +f.get('openingReceived') || 0,
        openingAllocated: existing?.openingAllocated || 0,
        clientAddress: f.get('clientAddress'),
        clientTrn: f.get('clientTrn'),
        retentionEnabled: f.get('retentionEnabled') === 'true',
        retentionRate: +f.get('retentionRate') || 0,
        advanceReceived: +f.get('advanceReceived') || 0,
        advanceRecoveryRate: +f.get('advanceRecoveryRate') || 0,
        vatEnabled: f.get('vatEnabled') === 'true',
        vatRate: +f.get('vatRate') || 0
      };
      if (existing) data.projects = data.projects.map(x => x.id === existing.id ? saved : x);
      else data.projects.push(saved);
      save(); closeModal(); render();
    };
  }

  function editProject(id) {
    openProjectForm(data.projects.find(p => p.id === id));
  }

  function deleteProject(id) {
    const p = data.projects.find(x => x.id === id);
    if (!p) return;
    if (!confirm(`Delete project "${p.name}" and all its progress bills?`)) return;
    const claimIds = new Set(data.progressClaims.filter(c => c.projectId === id).map(c => c.id));
    data.projects = data.projects.filter(x => x.id !== id);
    data.progressClaims = data.progressClaims.filter(c => c.projectId !== id);
    data.receipts = data.receipts.filter(r => !claimIds.has(r.claimId));
    save();
    render();
  }

  function newProgressClaim(projectId) {
    if (!data.projects.length) {
      alert('Add a project first before creating a proforma.');
      openProjectForm();
      return;
    }
    const num = String(data.progressClaims.length + 1).padStart(4, '0');
    const yr = new Date().getFullYear();
    const initProj = data.projects.find(x => x.id === projectId) || data.projects[0];
    openModal(
      'Raise proforma running bill',
      'The current amount for calculation is the bill value less received payment, excluding VAT.',
      `<div class="ledgerly-formgrid">
        <div class="ledgerly-field"><label>Project / site</label><select name="projectId" id="ledgerlyClaimProj">${data.projects.map(p => `<option value="${safeId(p.id)}" ${p.id === initProj.id ? 'selected' : ''}>${esc(p.name)} &middot; ${esc(p.site || '')} &middot; ${esc(p.client)}</option>`).join('')}</select></div>
        <div class="ledgerly-field"><label>Issue date</label><input name="date" type="date" value="${iso(new Date())}"></div>
        <div class="ledgerly-field"><label>Proforma invoice no.</label><input name="proformaNo" required value="PI-${yr}-${num}"></div>
        <div class="ledgerly-field"><label>Running bill no.</label><input name="runningBillNo" value="RAB-${yr}-${num}"></div>
        <div class="ledgerly-field"><label>Project value AED</label><input id="lpProjVal" readonly></div>
        <div class="ledgerly-field"><label>Work progress this bill (%)</label><input name="progressPercent" id="ledgerlyClaimPct" type="number" step="0.01" required value="10"></div>
        <div class="ledgerly-field"><label>Running bill amount AED</label><input name="claimAmount" id="ledgerlyClaimAmt" type="number" step="0.01" required></div>
        <div class="ledgerly-field"><label>Payment received (excl. VAT)</label><input name="proformaReceived" id="lpRec" type="number" step="0.01" value="${projectReceivedToDate(initProj)}"></div>
        <div class="ledgerly-field"><label>Total payment received to date - excl. VAT</label><input id="lpTotRec" readonly></div>
        <div class="ledgerly-field"><label>Balance (excl. VAT)</label><input id="lpBal" readonly></div>
        <div class="ledgerly-field"><label>Retention rate</label><input id="lpRetRate" readonly></div>
        <div class="ledgerly-field"><label>Retention amount AED</label><input id="lpRetAmt" readonly></div>
        <div class="ledgerly-field"><label>Advance recovery</label><input id="lpAdv" readonly></div>
        <div class="ledgerly-field"><label>VAT rate (%)</label><input name="vatRate" id="lpVatRate" type="number" step="0.01" value="${initProj.vatRate ?? data.taxRate ?? 5}"></div>
        <div class="ledgerly-field"><label>VAT applies</label><select name="vatEnabled" id="lpVatOn"><option value="inherit">Use project rule</option><option value="true">Yes</option><option value="false">No</option></select></div>
        <div class="ledgerly-field" style="grid-column:1/-1;"><label>Description</label><input name="description" value="Construction progress work this period"></div>
      </div>
      <div id="ledgerlyProPreview" class="ledgerly-notice" style="margin-top:12px;">Enter progress (%) to preview calculation.</div>
      <div class="ledgerly-dialogfoot">
        <button type="button" class="ledgerly-btn" onclick="LedgerlyApp.closeModal()">Cancel</button>
        <button type="submit" class="ledgerly-btn primary">Save proforma</button>
      </div>`
    );
    const syncClaimAmt = (fromPct = true) => {
      const sel = document.getElementById('ledgerlyClaimProj');
      const pctEl = document.getElementById('ledgerlyClaimPct');
      const amtEl = document.getElementById('ledgerlyClaimAmt');
      const recEl = document.getElementById('lpRec');
      if (!sel || !pctEl || !amtEl) return;
      const proj = data.projects.find(x => x.id === sel.value);
      if (!proj) return;
      const pct = parseFloat(pctEl.value) || 0;
      if (fromPct) {
        amtEl.value = +((proj.contractValue || 0) * (pct / 100)).toFixed(2);
      }
      const billAmt = parseFloat(amtEl.value) || 0;
      const rec = parseFloat(recEl?.value) || 0;
      const bal = Math.max(0, billAmt - rec);
      const rr = proj.retentionEnabled ? (proj.retentionRate || 0) : 0;
      const ret = +(billAmt * (rr / 100)).toFixed(2);
      const adv = proj.advanceRecoveryRate ? +(billAmt * ((proj.advanceRecoveryRate || 0) / 100)).toFixed(2) : 0;
      const vatOnEl = document.getElementById('lpVatOn');
      const vatOn = vatOnEl?.value === 'true' || (vatOnEl?.value === 'inherit' && proj.vatEnabled !== false);
      const vr = parseFloat(document.getElementById('lpVatRate')?.value) || 0;
      const beforeVat = Math.max(0, bal - ret - adv);
      const vat = vatOn ? +(beforeVat * (vr / 100)).toFixed(2) : 0;

      const setV = (id, v) => { const e = document.getElementById(id); if (e) e.value = v; };
      setV('lpProjVal', AED(proj.contractValue));
      setV('lpTotRec', AED(rec));
      setV('lpBal', AED(bal));
      setV('lpRetRate', rr + '%');
      setV('lpRetAmt', AED(ret));
      setV('lpAdv', adv ? AED(adv) : 'Not applicable');

      const prevEl = document.getElementById('ledgerlyProPreview');
      if (prevEl) {
        prevEl.innerHTML = `Project value ${AED(proj.contractValue)} &times; ${pct}% = running bill ${AED(billAmt)}. Payment received ${AED(rec)} (excl. VAT) &rarr; current balance ${AED(bal)}.<br>Retention ${AED(ret)} &middot; Advance recovery ${adv ? AED(adv) : 'not applicable'}<br>Amount before VAT ${AED(beforeVat)} + VAT ${AED(vat)} = <b>${AED(beforeVat + vat)}</b>`;
      }
    };
    const selEl = document.getElementById('ledgerlyClaimProj');
    if (selEl) selEl.addEventListener('change', () => {
      const proj = data.projects.find(x => x.id === selEl.value);
      if (proj) {
        const recEl = document.getElementById('lpRec');
        const vrEl = document.getElementById('lpVatRate');
        if (recEl) recEl.value = projectReceivedToDate(proj);
        if (vrEl) vrEl.value = proj.vatRate ?? data.taxRate ?? 5;
      }
      syncClaimAmt(true);
    });
    const pctInput = document.getElementById('ledgerlyClaimPct');
    if (pctInput) pctInput.addEventListener('input', () => syncClaimAmt(true));
    ['ledgerlyClaimAmt', 'lpRec', 'lpVatRate', 'lpVatOn'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', () => syncClaimAmt(false));
    });
    syncClaimAmt(true);
    document.getElementById('ledgerlyMform').onsubmit = e => {
      e.preventDefault();
      const f = new FormData(e.target);
      const p = data.projects.find(x => x.id === f.get('projectId'));
      const amt = +f.get('claimAmount') || 0;
      const rec = projectReceivedToDate(p);
      const afterRec = Math.max(0, amt - rec);
      const ret = p.retentionEnabled ? +(amt * (p.retentionRate || 0) / 100).toFixed(2) : 0;
      const adv = p.advanceRecoveryRate ? +(amt * (p.advanceRecoveryRate || 0) / 100).toFixed(2) : 0;
      const taxable = Math.max(0, afterRec - ret - adv);
      const vat = p.vatEnabled !== false ? +(taxable * ((p.vatRate ?? data.taxRate) / 100)).toFixed(2) : 0;
      data.progressClaims.push({
        id: 'c_' + Date.now(),
        projectId: p.id,
        proformaNo: f.get('proformaNo'),
        runningBillNo: f.get('runningBillNo'),
        date: f.get('date'),
        progressPercent: +f.get('progressPercent') || 0,
        claimAmount: amt,
        proformaReceived: rec,
        retentionRate: p.retentionEnabled ? (p.retentionRate || 0) : 0,
        retention: ret,
        advanceRecovery: adv,
        proformaBeforeVat: taxable,
        proformaVat: vat,
        proformaTotal: +(taxable + vat).toFixed(2),
        description: f.get('description'),
        status: 'Proforma submitted'
      });
      save(); closeModal(); go('Progress bills');
    };
  }

  function editProgressClaim(id) {
    const c = data.progressClaims.find(x => x.id === id);
    if (!c) return;
    const isTax = Boolean(c.taxInvoiceNo);
    openModal(
      isTax ? 'Edit tax invoice / progress bill' : 'Edit progress bill',
      'Update bill details or certified amounts.',
      `<div class="ledgerly-formgrid">
        <div class="ledgerly-field"><label>Proforma no.</label><input name="proformaNo" required value="${esc(c.proformaNo || '')}"></div>
        <div class="ledgerly-field"><label>Running bill no.</label><input name="runningBillNo" value="${esc(c.runningBillNo || '')}"></div>
        ${isTax ? `<div class="ledgerly-field"><label>Tax invoice no.</label><input name="taxInvoiceNo" required value="${esc(c.taxInvoiceNo || '')}"></div>` : ''}
        <div class="ledgerly-field"><label>Issue date</label><input name="date" type="date" value="${esc((isTax ? c.taxDate : c.date) || iso(new Date()))}"></div>
        <div class="ledgerly-field"><label>Progress (%)</label><input name="progressPercent" type="number" step="0.01" value="${esc(c.progressPercent || 0)}"></div>
        <div class="ledgerly-field"><label>${isTax ? 'Certified amount (excl. VAT)' : 'Bill amount (excl. VAT)'}</label><input name="claimAmount" type="number" step="0.01" value="${esc(isTax ? (c.certifiedAmount || c.claimAmount || 0) : (c.claimAmount || 0))}"></div>
        <div class="ledgerly-field"><label>Work summary</label><input name="description" value="${esc(c.description || '')}"></div>
      </div>
      <div class="ledgerly-dialogfoot">
        <button type="button" class="ledgerly-btn" onclick="LedgerlyApp.closeModal()">Cancel</button>
        <button type="submit" class="ledgerly-btn primary">Save changes</button>
      </div>`
    );
    document.getElementById('ledgerlyMform').onsubmit = e => {
      e.preventDefault();
      const f = new FormData(e.target);
      const p = data.projects.find(x => x.id === c.projectId) || {};
      const amt = +f.get('claimAmount') || 0;
      const rec = c.proformaReceived ?? (p.openingReceived || 0);
      const afterRec = Math.max(0, amt - rec);
      const ret = p.retentionEnabled ? +(amt * (p.retentionRate || 0) / 100).toFixed(2) : 0;
      const adv = p.advanceRecoveryRate ? +(amt * (p.advanceRecoveryRate || 0) / 100).toFixed(2) : 0;
      const taxable = Math.max(0, afterRec - ret - adv);
      const vat = p.vatEnabled !== false ? +(taxable * ((p.vatRate ?? data.taxRate) / 100)).toFixed(2) : 0;

      c.proformaNo = f.get('proformaNo');
      c.runningBillNo = f.get('runningBillNo');
      c.progressPercent = +f.get('progressPercent') || 0;
      c.retentionRate = p.retentionEnabled ? (p.retentionRate || 0) : 0;
      c.retention = ret;
      c.advanceRecovery = adv;
      c.description = f.get('description');

      if (isTax) {
        c.taxInvoiceNo = f.get('taxInvoiceNo');
        c.taxDate = f.get('date');
        c.certifiedAmount = amt;
        c.netBeforeVat = taxable;
        c.vat = vat;
        c.netPayable = +(taxable + vat).toFixed(2);
      } else {
        c.date = f.get('date');
        c.claimAmount = amt;
        c.proformaVat = vat;
        c.proformaTotal = +(taxable + vat).toFixed(2);
      }
      save(); closeModal(); render();
    };
  }

  function creditDebitNote(id) {
    const c = data.progressClaims.find(x => x.id === id);
    if (!c) return;
    const p = data.projects.find(x => x.id === c.projectId) || {};
    openModal(
      'Credit Note / Debit Note',
      `Adjust ${c.taxInvoiceNo || c.proformaNo} (${p.name || ''})`,
      `<div class="ledgerly-formgrid">
        <div class="ledgerly-field"><label>Note type</label><select name="noteType"><option value="credit">Credit Note (Reduce bill)</option><option value="debit">Debit Note (Add to bill)</option></select></div>
        <div class="ledgerly-field"><label>Adjustment amount (excl. VAT) AED</label><input name="amount" type="number" step="0.01" required></div>
        <div class="ledgerly-field" style="grid-column:1/-1;"><label>Reason / Description</label><input name="reason" required placeholder="e.g. Site variation / material deduction"></div>
      </div>
      <div class="ledgerly-dialogfoot">
        <button type="button" class="ledgerly-btn" onclick="LedgerlyApp.closeModal()">Cancel</button>
        <button type="submit" class="ledgerly-btn primary">Apply Note</button>
      </div>`
    );
    document.getElementById('ledgerlyMform').onsubmit = e => {
      e.preventDefault();
      const f = new FormData(e.target);
      const isCredit = f.get('noteType') === 'credit';
      const delta = (+f.get('amount') || 0) * (isCredit ? -1 : 1);
      const base = (c.certifiedAmount ?? c.claimAmount ?? 0) + delta;
      const amt = Math.max(0, base);
      const ret = p.retentionEnabled ? +(amt * (p.retentionRate || 0) / 100).toFixed(2) : 0;
      const adv = p.advanceRecoveryRate ? +(amt * (p.advanceRecoveryRate || 0) / 100).toFixed(2) : 0;
      const taxable = Math.max(0, amt - ret - adv);
      const vat = p.vatEnabled !== false ? +(taxable * ((p.vatRate ?? data.taxRate) / 100)).toFixed(2) : 0;

      c.certifiedAmount = amt;
      c.retention = ret;
      c.advanceRecovery = adv;
      c.netBeforeVat = taxable;
      c.vat = vat;
      c.netPayable = +(taxable + vat).toFixed(2);
      c.adjustment = (c.adjustment || 0) + delta;
      c.description = `${c.description || 'Progress works'} (${isCredit ? 'CN' : 'DN'}: ${f.get('reason')})`;
      save(); closeModal(); render();
    };
  }

  function deleteProgressClaim(id) {
    if (!confirm('Delete this progress bill?')) return;
    data.progressClaims = data.progressClaims.filter(c => c.id !== id);
    data.receipts = data.receipts.filter(r => r.claimId !== id);
    save(); render();
  }

  function claimAction(id) {
    const c = data.progressClaims.find(x => x.id === id);
    if (!c) return;
    const p = data.projects.find(x => x.id === c.projectId) || {};
    if (c.status === 'Proforma submitted') {
      openModal(
        'Client certification',
        `Enter the certified amount approved by ${p.client || 'the client'}.`,
        `<div class="ledgerly-formgrid">
          <div class="ledgerly-field"><label>Claimed amount AED</label><input readonly value="${c.claimAmount}"></div>
          <div class="ledgerly-field"><label>Certified amount (excl. VAT) AED</label><input name="certifiedAmount" type="number" step="0.01" required value="${c.claimAmount}"></div>
        </div>
        <div class="ledgerly-dialogfoot">
          <button type="button" class="ledgerly-btn" onclick="LedgerlyApp.closeModal()">Cancel</button>
          <button type="submit" class="ledgerly-btn primary">Mark as Certified</button>
        </div>`
      );
      document.getElementById('ledgerlyMform').onsubmit = e => {
        e.preventDefault();
        const cert = +new FormData(e.target).get('certifiedAmount') || 0;
        c.certifiedAmount = cert;
        c.status = 'Certified';
        save(); closeModal(); render();
      };
    } else if (c.status === 'Certified') {
      const cert = c.certifiedAmount || c.claimAmount;
      const received = Math.max(cashReceived(c), c.proformaReceived || 0, p.openingReceived || 0);
      const seqNum = Number(data.company?.taxSerialStart || 1) + data.progressClaims.filter(x => x.taxInvoiceNo).length;
      const digits = Number(data.company?.taxSerialDigits || 4);
      const prefix = data.company?.taxPrefix || 'TI';
      const fmtStr = data.company?.taxFormat || '{PREFIX}-{YEAR}-{SEQ}';
      const invNo = fmtStr
        .replace('{PREFIX}', prefix)
        .replace('{YEAR}', new Date().getFullYear())
        .replace('{SEQ}', String(seqNum).padStart(digits, '0'));
      openModal(
        'Issue tax invoice',
        'Retention and optional advance recovery apply to the current balance excluding VAT.',
        `<div class="ledgerly-formgrid">
          <div class="ledgerly-field"><label>Tax invoice number</label><input name="taxInvoiceNo" required value="${esc(invNo)}"></div>
          <div class="ledgerly-field"><label>Issue date</label><input name="taxDate" type="date" value="${iso(new Date())}"></div>
          <div class="ledgerly-field"><label>Supply date if different</label><input name="supplyDate" type="date"></div>
          <div class="ledgerly-field"><label>Certified work amount AED</label><input readonly value="${AED(cert)}"></div>
          <div class="ledgerly-field"><label>Retention rate (%)</label><input name="retentionRate" id="tiRetRate" type="number" step="0.01" value="${p.retentionEnabled ? (p.retentionRate ?? 10) : 0}"></div>
          <div class="ledgerly-field"><label>Advance recovery rate (%) &middot; zero if not applicable</label><input name="advanceRate" id="tiAdvRate" type="number" step="0.01" value="${p.advanceRecoveryRate || 0}"></div>
          <div class="ledgerly-field"><label>Other deduction AED</label><input name="otherDeduction" id="tiOther" type="number" step="0.01" value="0"></div>
          <div class="ledgerly-field"><label>Adjustment / rounding (+ add, &minus; deduct) AED</label><input name="adjustment" id="tiAdj" type="number" step="0.01" value="0"></div>
          <div class="ledgerly-field"><label>VAT applies</label><select name="vatEnabled" id="tiVatOn"><option value="${p.vatEnabled !== false ? 'true' : 'false'}">Use project setting</option><option value="true">Yes</option><option value="false">No</option></select></div>
          <div class="ledgerly-field"><label>VAT rate (%)</label><input name="vatRate" id="tiVatRate" type="number" step="0.01" value="${p.vatRate ?? data.taxRate ?? 5}"></div>
        </div>
        <div id="tiPreview" class="ledgerly-notice" style="margin-top:12px;"></div>
        <div class="ledgerly-dialogfoot">
          <button type="button" class="ledgerly-btn" onclick="LedgerlyApp.closeModal()">Cancel</button>
          <button type="submit" class="ledgerly-btn primary">Issue tax invoice</button>
        </div>`
      );
      const calcTi = () => {
        const rr = parseFloat(document.getElementById('tiRetRate')?.value) || 0;
        const ar = parseFloat(document.getElementById('tiAdvRate')?.value) || 0;
        const other = parseFloat(document.getElementById('tiOther')?.value) || 0;
        const adj = parseFloat(document.getElementById('tiAdj')?.value) || 0;
        const vatOn = document.getElementById('tiVatOn')?.value === 'true';
        const vr = parseFloat(document.getElementById('tiVatRate')?.value) || 0;
        const curBal = Math.max(0, cert - received);
        const ret = +(cert * rr / 100).toFixed(2);
        const adv = ar ? +(cert * ar / 100).toFixed(2) : 0;
        const beforeVat = Math.max(0, curBal - ret - adv - other + adj);
        const vat = vatOn ? +(beforeVat * vr / 100).toFixed(2) : 0;
        const prevEl = document.getElementById('tiPreview');
        if (prevEl) {
          prevEl.innerHTML = `Certified amount ${AED(cert)} &minus; received ex. VAT ${AED(received)} = current balance ${AED(curBal)}<br>&minus; retention ${AED(ret)} &minus; advance ${adv ? AED(adv) : 'not applicable'} &minus; other ${AED(other)} + adjustment ${AED(adj)}<br>Amount before VAT ${AED(beforeVat)} + VAT ${AED(vat)} = <b>${AED(beforeVat + vat)}</b>`;
        }
        return { rr, ret, adv, other, adj, vatOn, vr, beforeVat, vat };
      };
      ['tiRetRate', 'tiAdvRate', 'tiOther', 'tiAdj', 'tiVatOn', 'tiVatRate'].forEach(elId => {
        const el = document.getElementById(elId);
        if (el) el.addEventListener('input', calcTi);
      });
      calcTi();
      document.getElementById('ledgerlyMform').onsubmit = e => {
        e.preventDefault();
        const f = new FormData(e.target);
        const r = calcTi();
        c.taxInvoiceNo = f.get('taxInvoiceNo');
        c.taxDate = f.get('taxDate');
        c.supplyDate = f.get('supplyDate');
        c.retentionRate = r.rr;
        c.retention = r.ret;
        c.advanceRecovery = r.adv;
        c.otherDeduction = r.other;
        c.adjustment = r.adj;
        c.netBeforeVat = r.beforeVat;
        c.vatRate = r.vr;
        c.vat = r.vat;
        c.netPayable = +(r.beforeVat + r.vat).toFixed(2);
        c.receiptsIncludedAtIssue = cashReceived(c);
        c.proformaReceived = received;
        c.status = 'Tax invoice issued';
        save(); closeModal(); render();
      };
    } else if (c.taxInvoiceNo && dueAmount(c) > 0) {
      openModal(
        'Record payment receipt',
        `Outstanding balance (excl. VAT): ${AED(dueAmount(c))}`,
        `<div class="ledgerly-formgrid">
          <div class="ledgerly-field"><label>Receipt date</label><input name="date" type="date" value="${iso(new Date())}"></div>
          <div class="ledgerly-field"><label>Amount received (excl. VAT) AED</label><input name="amount" type="number" step="0.01" required value="${dueAmount(c)}"></div>
          <div class="ledgerly-field"><label>Payment reference / Cheque no.</label><input name="reference" placeholder="e.g. Bank transfer / Cheque #"></div>
        </div>
        <div class="ledgerly-dialogfoot">
          <button type="button" class="ledgerly-btn" onclick="LedgerlyApp.closeModal()">Cancel</button>
          <button type="submit" class="ledgerly-btn primary">Record receipt</button>
        </div>`
      );
      document.getElementById('ledgerlyMform').onsubmit = e => {
        e.preventDefault();
        const f = new FormData(e.target);
        data.receipts.push({
          id: 'r_' + Date.now(),
          claimId: c.id,
          date: f.get('date'),
          amount: +f.get('amount') || 0,
          reference: f.get('reference')
        });
        if (dueAmount(c) <= 0) c.status = 'Paid';
        save(); closeModal(); render();
      };
    } else {
      printClaim(c.id);
    }
  }

  function amountInWords(amount) {
    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
      'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    function convert(n) {
      if (n < 20) return ones[n];
      if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? ' ' + ones[n % 10] : '');
      if (n < 1000) return ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' ' + convert(n % 100) : '');
      if (n < 1000000) return convert(Math.floor(n / 1000)) + ' Thousand' + (n % 1000 ? ' ' + convert(n % 1000) : '');
      return convert(Math.floor(n / 1000000)) + ' Million' + (n % 1000000 ? ' ' + convert(n % 1000000) : '');
    }
    const val = Math.max(0, Number(amount || 0));
    const whole = Math.floor(val);
    const fils = Math.round((val - whole) * 100);
    const dirhamsText = whole ? convert(whole) + ' UAE Dirhams' : 'Zero UAE Dirhams';
    const filsText = fils ? ' and ' + convert(fils) + ' Fils' : '';
    return dirhamsText + filsText + ' Only';
  }

  function printClaim(id) {
    const c = data.progressClaims.find(x => x.id === id);
    if (!c) return;
    const p = data.projects.find(x => x.id === c.projectId) || {};
    const org = data.company || seed.company;
    const isTax = Boolean(c.taxInvoiceNo);
    const title = isTax ? 'TAX INVOICE' : 'PROFORMA RUNNING BILL';
    const docNo = isTax ? c.taxInvoiceNo : c.proformaNo;
    const gross = isTax ? (c.certifiedAmount || c.claimAmount) : c.claimAmount;
    const cs = projectClaims(p);
    const idx = cs.findIndex(x => x.id === c.id);
    const priorClaims = idx > 0 ? cs.slice(0, idx) : [];
    const prevBeforeVat = priorClaims.reduce((s, x) => s + (x.taxInvoiceNo ? (x.netBeforeVat || 0) : (x.proformaBeforeVat || 0)), 0);
    const autoReceived = +((p.openingReceived || 0) + prevBeforeVat).toFixed(2);
    const received = Math.max(autoReceived, c.proformaReceived || 0, c.receiptsIncludedAtIssue || 0);
    const balance = Math.max(0, gross - received);
    const ret = p.retentionEnabled ? +(gross * ((c.retentionRate ?? p.retentionRate ?? 0) / 100)).toFixed(2) : (c.retention || 0);
    const adv = c.advanceRecovery || 0;
    const other = c.otherDeduction || 0;
    const adj = c.adjustment || 0;
    const beforeVat = Math.max(0, balance - ret - adv - other + adj);
    const vatRate = c.vatRate ?? p.vatRate ?? data.taxRate ?? 5;
    const vat = p.vatEnabled !== false ? +(beforeVat * (vatRate / 100)).toFixed(2) : 0;
    const total = +(beforeVat + vat).toFixed(2);
    const fmt = n => Number(n || 0).toLocaleString('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const w = window.open('', '_blank', 'width=900,height=950');
    if (!w) { alert('Please allow pop-ups to print the invoice.'); return; }
    w.document.write(`<!doctype html><html><head><title>${esc(title)} - ${esc(docNo)}</title>
      <style>
        *{box-sizing:border-box;}
        body{font-family:system-ui,-apple-system,sans-serif;color:#111827;padding:28px 34px;max-width:820px;margin:0 auto;font-size:12.5px;}
        .co-box{border:1px solid #d1d5db;border-radius:8px;padding:14px 18px;background:#f9fafb;margin-bottom:14px;}
        .co-name{font-size:18px;font-weight:800;color:#070e1e;margin-bottom:4px;}
        .co-meta{font-size:11.5px;color:#4b5563;line-height:1.5;}
        .doc-title{text-align:center;font-size:18px;font-weight:800;letter-spacing:0.06em;margin:10px 0 14px;color:#070e1e;}
        .grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;}
        .box{border:1px solid #d1d5db;border-radius:6px;padding:8px 12px;background:#fff;}
        .box-row{display:flex;justify-content:space-between;gap:10px;align-items:center;}
        .lbl{color:#6b7280;font-size:11.5px;}
        .val{font-weight:700;color:#111827;font-size:12px;}
        .proj-box{background:#f3f4f6;min-height:68px;}
        .proj-box .val{font-size:14px;display:block;margin-bottom:4px;}
        table.main{width:100%;border-collapse:collapse;margin-top:14px;}
        table.main th{background:#1f2937;color:#fff;padding:8px 10px;font-size:11.5px;text-align:left;border:1px solid #1f2937;}
        table.main td{border:1px solid #d1d5db;padding:9px 10px;font-size:12px;}
        .num{text-align:right;font-variant-numeric:tabular-nums;}
        .ctr{text-align:center;}
        .sum-wrap{display:flex;justify-content:flex-end;margin-top:12px;}
        table.sum{width:54%;border-collapse:collapse;}
        table.sum td{border:1px solid #d1d5db;padding:6px 10px;font-size:12px;}
        table.sum tr.tot{background:#f3f4f6;font-weight:800;font-size:12.5px;}
        .words{border:1px solid #d1d5db;border-radius:6px;padding:9px 12px;margin-top:12px;background:#f9fafb;font-size:12px;}
        .foot{text-align:center;color:#6b7280;font-size:10.5px;margin-top:24px;padding-top:10px;border-top:1px solid #e5e7eb;}
        @page{size:A4;margin:10mm;}
        @media print{
          body{padding:0;font-size:11.5px;}
          .co-box{padding:10px 14px;margin-bottom:8px;}
          .doc-title{margin:6px 0 8px;font-size:16px;}
          .grid2{gap:6px;margin-bottom:6px;}
          .box{padding:6px 10px;}
          .proj-box{min-height:48px;}
          table.main{margin-top:8px;}
          table.main th,table.main td{padding:6px 8px;}
          .sum-wrap{margin-top:8px;}
          table.sum td{padding:4px 8px;}
          .words{padding:6px 10px;margin-top:8px;}
          .foot{margin-top:10px;padding-top:6px;}
          .no-print{display:none;}
        }
      </style></head><body>
      <div class="co-box" style="display:flex;align-items:center;gap:14px;">
        ${safeImg(org.logo) ? `<img src="${safeImg(org.logo)}" alt="Logo" style="max-width:110px;max-height:58px;object-fit:contain;">` : ''}
        <div>
          <div class="co-name">${esc(org.name)}</div>
          <div class="co-meta">${esc(org.email || 'info@alhashimillc.com')}${org.address ? ' &middot; ' + esc(org.address) : ''}${org.phone ? ' &middot; ' + esc(org.phone) : ''}<br><b>TRN:</b> ${esc(org.trn || '—')}</div>
        </div>
      </div>
      <div class="doc-title">${esc(title)}</div>
      <div class="grid2">
        <div class="box box-row"><span class="lbl">${isTax ? 'Tax invoice no.' : 'Proforma no.'}</span><span class="val">${esc(docNo)}</span></div>
        <div class="box box-row"><span class="lbl">Issue date</span><span class="val">${showDate(isTax ? (c.taxDate || c.date) : c.date)}</span></div>
      </div>
      <div class="grid2">
        <div class="box box-row"><span class="lbl">Running bill no.</span><span class="val">${esc(c.runningBillNo || '—')}</span></div>
        <div class="box box-row"><span class="lbl">Project value</span><span class="val">AED ${fmt(p.contractValue)}</span></div>
      </div>
      <div class="grid2">
        <div class="box"><span class="lbl">Bill to / Contact name:</span> <span class="val">${esc(p.client || '—')}</span><div class="co-meta">${esc(p.clientAddress || '')}</div></div>
        <div class="box"><span class="lbl">Recipient TRN:</span><br><span class="val">${esc(p.clientTrn || '—')}</span></div>
      </div>
      <div class="grid2">
        <div class="box proj-box"><span class="lbl">Project</span><span class="val" style="margin-top:4px;">${esc(p.name || '—')}</span></div>
        <div class="box proj-box"><span class="lbl">Site</span><span class="val" style="margin-top:4px;">${esc(p.site || '—')}</span></div>
      </div>
      <table class="main">
        <thead>
          <tr>
            <th class="ctr" style="width:42px;">No.</th>
            <th>Description</th>
            <th class="ctr" style="width:100px;">Work progress this bill (%)</th>
            <th class="num" style="width:115px;">Running bill amount AED</th>
            <th class="num" style="width:115px;">Payment received excl. VAT AED</th>
            <th class="num" style="width:110px;">Balance excl. VAT AED</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="ctr">1</td>
            <td>${esc(c.description || 'Construction progress work')}</td>
            <td class="ctr">${esc(c.progressPercent)}%</td>
            <td class="num">${fmt(gross)}</td>
            <td class="num">${fmt(received)}</td>
            <td class="num">${fmt(balance)}</td>
          </tr>
        </tbody>
      </table>
      <div class="sum-wrap">
        <table class="sum">
          <tr><td>Current running bill amount</td><td class="ctr" style="width:48px;">AED</td><td class="num">${fmt(gross)}</td></tr>
          <tr><td>Retention (${esc(c.retentionRate || 0)}%)</td><td class="ctr">AED</td><td class="num">${fmt(ret)}</td></tr>
          <tr><td>Payment received (excl. VAT)</td><td class="ctr">AED</td><td class="num">${fmt(received)}</td></tr>
          <tr><td>Other deduction</td><td class="ctr">AED</td><td class="num">${fmt(adv + (c.otherDeduction || 0))}</td></tr>
          <tr><td>Adjustment / rounding</td><td class="ctr">AED</td><td class="num">${c.adjustment ? (c.adjustment > 0 ? '+' : '') + fmt(c.adjustment) : '0.00'}</td></tr>
          <tr><td>Current Amount Due (before VAT)</td><td class="ctr">AED</td><td class="num">${fmt(beforeVat)}</td></tr>
          <tr><td>VAT on current bill (${esc(vatRate)}%)</td><td class="ctr">AED</td><td class="num">${fmt(vat)}</td></tr>
          <tr class="tot"><td>TOTAL AMOUNT</td><td class="ctr">AED</td><td class="num">${fmt(total)}</td></tr>
        </table>
      </div>
      <div class="words"><b>Amount in words:</b> ${esc(amountInWords(total))}</div>
      ${(safeImg(org.stamp) || safeImg(org.signature)) ? `<div style="display:flex;justify-content:flex-end;align-items:flex-end;gap:24px;margin-top:18px;padding:0 8px;">
        ${safeImg(org.stamp) ? `<img src="${safeImg(org.stamp)}" alt="Stamp" style="max-width:155px;max-height:110px;object-fit:contain;">` : ''}
        ${safeImg(org.signature) ? `<div style="text-align:right;"><img src="${safeImg(org.signature)}" alt="Signature" style="max-width:140px;max-height:65px;object-fit:contain;"><div style="font-size:10.5px;color:#4b5563;margin-top:2px;">Authorized Signatory</div></div>` : ''}
      </div>` : ''}
      <div class="foot">NB: This is an electronically generated invoice. Original signature or stamp is not required.</div>
      <div class="no-print" style="margin-top:20px;text-align:right;"><button onclick="window.print()" style="padding:8px 18px;background:#070e1e;color:#fff;border:0;border-radius:6px;cursor:pointer;font-weight:700;">Print / Save PDF</button></div>
      </body></html>`);
    w.document.close();
  }

  function getFilteredPurchases() {
    return data.purchases.filter(b => {
      const d = String(b.date || '').slice(0, 10);
      if (purchaseFrom && (!d || d < purchaseFrom)) return false;
      if (purchaseTo && (!d || d > purchaseTo)) return false;
      if (purchaseVendor && String(b.vendor || '').trim() !== purchaseVendor) return false;
      return true;
    });
  }

  function applyPurchaseFilter() {
    purchaseFrom = document.getElementById('purchaseFilterFrom')?.value || '';
    purchaseTo = document.getElementById('purchaseFilterTo')?.value || '';
    purchaseVendor = document.getElementById('purchaseFilterVendor')?.value || '';
    render();
  }

  function resetPurchaseFilter() {
    purchaseFrom = '';
    purchaseTo = '';
    purchaseVendor = '';
    render();
  }

  function purchasePage() {
    const filtered = getFilteredPurchases();
    const vendors = [...new Set(data.purchases.map(b => String(b.vendor || '').trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b));
    const totalNet = filtered.reduce((n, b) => n + Number(b.net || 0), 0);
    const totalVat = filtered.reduce((n, b) => n + Number(b.vat || 0), 0);
    const rows = filtered.slice().sort((a, b) => byDateDesc(a.date, b.date, a.id, b.id)).map(b => `<tr>
      <td><b>${esc(b.invoiceNo)}</b></td>
      <td>${esc(b.vendor)}${b.vendorTrn ? `<div class="ledgerly-smallmuted">TRN: ${esc(b.vendorTrn)}</div>` : ''}</td>
      <td>${showDate(b.date)}</td>
      <td>${(b.allocations || []).map(a => `${esc(a.category)} (${a.bucket === 'Project' ? esc(data.projects.find(p => p.id === a.projectId)?.name || 'Project') : 'Overhead'})`).join(', ')}</td>
      <td class="num">${AED(b.net)}</td>
      <td class="num">${AED(b.vat)}</td>
      <td class="num"><b>${AED(b.net + b.vat)}</b></td>
      <td><span class="ledgerly-actgroup"><button type="button" class="ledgerly-link" onclick="LedgerlyApp.editPurchase('${safeId(b.id)}')">Edit</button><button type="button" class="ledgerly-link danger" onclick="LedgerlyApp.deletePurchase('${safeId(b.id)}')">Delete</button></span></td>
    </tr>`).join('');

    const rangeLabel = (purchaseFrom || purchaseTo || purchaseVendor)
      ? `${filtered.length} bills · Net ${AED(totalNet)} · VAT ${AED(totalVat)} · Total ${AED(totalNet + totalVat)}`
      : `All ${filtered.length} bills · Total ${AED(totalNet + totalVat)}`;

    return `${heading('Purchase bills & costs', 'Record supplier invoices and allocate costs to projects or general overhead.', 'New purchase bill', 'LedgerlyApp.newPurchase()')}
    <section class="ledgerly-card ledgerly-panel" style="margin-bottom:14px;">
      <div style="display:flex;flex-wrap:wrap;align-items:flex-end;gap:12px;">
        <div class="ledgerly-field" style="min-width:160px;"><label>From date</label><input type="date" id="purchaseFilterFrom" value="${esc(purchaseFrom)}"></div>
        <div class="ledgerly-field" style="min-width:160px;"><label>To date</label><input type="date" id="purchaseFilterTo" value="${esc(purchaseTo)}"></div>
        <div class="ledgerly-field" style="min-width:180px;"><label>Supplier</label><select id="purchaseFilterVendor"><option value="">All suppliers</option>${vendors.map(v => `<option value="${esc(v)}" ${purchaseVendor === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select></div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" class="ledgerly-btn primary" onclick="LedgerlyApp.applyPurchaseFilter()">Filter</button>
          <button type="button" class="ledgerly-btn" onclick="LedgerlyApp.resetPurchaseFilter()">Reset</button>
          <button type="button" class="ledgerly-btn" onclick="LedgerlyApp.printPurchaseReport()">Print filtered</button>
        </div>
        <span class="ledgerly-smallmuted" style="margin-left:auto;align-self:center;">${rangeLabel}</span>
      </div>
    </section>
    <section class="ledgerly-card ledgerly-panel">${table(['Supplier bill no.', 'Supplier', 'Date', 'Allocation', 'Net AED', 'VAT AED', 'Total AED', 'Actions'], rows)}</section>`;
  }

  function newPurchase(existing) {
    const b = existing || {};
    const alloc = (b.allocations && b.allocations[0]) || {};
    const vendorSuggestions = [...new Set([
      ...(data.vendors || []),
      ...data.purchases.map(x => x.vendor)
    ].map(v => String(v || '').trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b));
    const vendorTrnMap = {};
    data.purchases.forEach(x => {
      const vName = String(x.vendor || '').trim();
      if (vName && x.vendorTrn) vendorTrnMap[vName] = String(x.vendorTrn).trim();
    });
    if (data.vendorTrns && typeof data.vendorTrns === 'object') {
      Object.assign(vendorTrnMap, data.vendorTrns);
    }
    const initTrn = b.vendorTrn || (b.vendor ? vendorTrnMap[String(b.vendor).trim()] || '' : '');
    openModal(
      existing ? 'Edit purchase bill' : 'New purchase bill',
      existing ? 'Update supplier invoice details, TRN, or cost allocation.' : 'Log a supplier invoice or site expense.',
      `<div class="ledgerly-formgrid">
        <div class="ledgerly-field"><label>Supplier / shop name</label><input name="vendor" id="lpPurchaseVendor" list="ledgerlyVendorList" autocomplete="off" required value="${esc(b.vendor || '')}" placeholder="e.g. Ducab / ABB"><datalist id="ledgerlyVendorList">${vendorSuggestions.map(v => `<option value="${esc(v)}">`).join('')}</datalist></div>
        <div class="ledgerly-field"><label>Supplier TRN</label><input name="vendorTrn" id="lpPurchaseVendorTrn" value="${esc(initTrn)}" placeholder="e.g. 100xxxxxxxxx003"></div>
        <div class="ledgerly-field"><label>Supplier bill no.</label><input name="invoiceNo" required value="${esc(b.invoiceNo || '')}" placeholder="e.g. SUP-1042"></div>
        <div class="ledgerly-field"><label>Date</label><input name="date" type="date" value="${esc(b.date || iso(new Date()))}"></div>
        <div class="ledgerly-field"><label>Category</label><select name="category">${data.expenseCategories.map(c => `<option ${alloc.category === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></div>
        <div class="ledgerly-field"><label>Project (optional)</label><select name="projectId"><option value="">None (General Overhead)</option>${data.projects.map(p => `<option value="${safeId(p.id)}" ${alloc.projectId === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></div>
        <div class="ledgerly-field"><label>Net amount (excl. VAT) AED</label><input name="net" type="number" step="0.01" required value="${esc(b.net ?? '')}"></div>
        <div class="ledgerly-field"><label>VAT amount AED</label><input name="vat" type="number" step="0.01" value="${esc(b.vat ?? 0)}"></div>
        <div class="ledgerly-field"><label>Purchased items / description</label><input name="description" value="${esc(alloc.description || '')}" placeholder="Cables, switchgear, consumables..."></div>
      </div>
      <div id="lpPurchaseTrnErr" style="display:none;margin-top:10px;padding:8px 12px;border-radius:8px;background:rgba(239,68,68,0.14);border:1px solid rgba(239,68,68,0.35);color:#fca5a5;font-size:12px;"></div>
      <div class="ledgerly-dialogfoot">
        <button type="button" class="ledgerly-btn" onclick="LedgerlyApp.closeModal()">Cancel</button>
        <button type="submit" class="ledgerly-btn primary">${existing ? 'Save changes' : 'Save purchase bill'}</button>
      </div>`
    );
    const vInput = document.getElementById('lpPurchaseVendor');
    const trnInput = document.getElementById('lpPurchaseVendorTrn');
    const trnErr = document.getElementById('lpPurchaseTrnErr');
    const findTrnConflict = (vendorName, trnVal) => {
      const trn = String(trnVal || '').trim();
      const vNorm = String(vendorName || '').trim().toLowerCase();
      if (!trn) return null;
      if (data.company?.trn && String(data.company.trn).trim() === trn) {
        return data.company.name || 'Your company';
      }
      for (const [k, v] of Object.entries(vendorTrnMap)) {
        if (String(v || '').trim() === trn && k.trim().toLowerCase() !== vNorm) {
          return k;
        }
      }
      return null;
    };
    const validatePurchaseTrn = () => {
      if (!vInput || !trnInput) return null;
      const conflict = findTrnConflict(vInput.value, trnInput.value);
      if (trnErr) {
        trnErr.textContent = conflict ? `TRN "${trnInput.value.trim()}" is already assigned to "${conflict}". One company's TRN cannot be used for another company.` : '';
        trnErr.style.display = conflict ? 'block' : 'none';
      }
      trnInput.style.borderColor = conflict ? '#ef4444' : '';
      return conflict;
    };
    if (vInput && trnInput) {
      const syncVendorTrn = () => {
        const knownTrn = vendorTrnMap[vInput.value.trim()];
        if (trnInput.dataset.auto === '1') {
          trnInput.value = knownTrn || '';
        } else if (knownTrn && !trnInput.value) {
          trnInput.value = knownTrn;
          trnInput.dataset.auto = '1';
        }
        validatePurchaseTrn();
      };
      if (!trnInput.value) trnInput.dataset.auto = '1';
      vInput.addEventListener('input', syncVendorTrn);
      vInput.addEventListener('change', syncVendorTrn);
      trnInput.addEventListener('input', () => {
        trnInput.dataset.auto = trnInput.value ? '0' : '1';
        validatePurchaseTrn();
      });
      validatePurchaseTrn();
    }
    document.getElementById('ledgerlyMform').onsubmit = e => {
      e.preventDefault();
      if (validatePurchaseTrn()) {
        trnInput?.focus();
        return;
      }
      const f = new FormData(e.target);
      const pid = f.get('projectId');
      const net = +f.get('net') || 0;
      const vat = +f.get('vat') || 0;
      const vendorName = String(f.get('vendor') || '').trim();
      const vendorTrn = String(f.get('vendorTrn') || '').trim();
      if (vendorName && !data.vendors.includes(vendorName)) {
        data.vendors.push(vendorName);
      }
      if (vendorName && vendorTrn) {
        data.vendorTrns = data.vendorTrns || {};
        data.vendorTrns[vendorName] = vendorTrn;
      }
      const saved = {
        id: existing?.id || 'b_' + Date.now(),
        vendor: vendorName,
        vendorTrn,
        invoiceNo: f.get('invoiceNo'),
        date: f.get('date'),
        net,
        vat,
        allocations: [{
          bucket: pid ? 'Project' : 'Overhead',
          projectId: pid || null,
          category: f.get('category'),
          description: f.get('description'),
          net,
          vat
        }]
      };
      if (existing) data.purchases = data.purchases.map(x => x.id === existing.id ? saved : x);
      else data.purchases.push(saved);
      save(); closeModal(); render();
    };
  }

  function editPurchase(id) {
    const b = data.purchases.find(x => x.id === id);
    if (b) newPurchase(b);
  }

  function printPurchaseReport() {
    const filtered = getFilteredPurchases().slice().sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));
    if (!filtered.length) {
      alert('No purchase bills match the current filter.');
      return;
    }
    const org = data.company || seed.company;
    const fmt = n => Number(n || 0).toLocaleString('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const totalNet = filtered.reduce((n, b) => n + Number(b.net || 0), 0);
    const totalVat = filtered.reduce((n, b) => n + Number(b.vat || 0), 0);
    const grandTotal = +(totalNet + totalVat).toFixed(2);
    const periodLabel = (purchaseFrom || purchaseTo)
      ? `${purchaseFrom ? showDate(purchaseFrom) : 'Start'} to ${purchaseTo ? showDate(purchaseTo) : 'Today'}`
      : 'All dates';

    const rowsHtml = filtered.map((b, idx) => {
      const allocText = (b.allocations || []).map(a => `${esc(a.category)} (${a.bucket === 'Project' ? esc(data.projects.find(p => p.id === a.projectId)?.name || 'Project') : 'Overhead'})`).join(', ');
      const net = Number(b.net || 0);
      const vat = Number(b.vat || 0);
      return `<tr>
        <td class="ctr">${idx + 1}</td>
        <td><b>${esc(b.invoiceNo || '—')}</b></td>
        <td>${esc(b.vendor || '—')}${b.vendorTrn ? `<div class="co-meta">TRN: ${esc(b.vendorTrn)}</div>` : ''}</td>
        <td>${showDate(b.date)}</td>
        <td>${allocText || '—'}</td>
        <td class="num">${fmt(net)}</td>
        <td class="num">${fmt(vat)}</td>
        <td class="num"><b>${fmt(net + vat)}</b></td>
      </tr>`;
    }).join('');

    const w = window.open('', '_blank', 'width=960,height=950');
    if (!w) { alert('Please allow pop-ups to print the purchase report.'); return; }
    w.document.write(`<!doctype html><html><head><title>PURCHASE BILLS REPORT</title>
      <style>
        *{box-sizing:border-box;}
        body{font-family:system-ui,-apple-system,sans-serif;color:#111827;padding:24px 30px;max-width:900px;margin:0 auto;font-size:12px;}
        .co-box{border:1px solid #d1d5db;border-radius:8px;padding:12px 16px;background:#f9fafb;margin-bottom:12px;}
        .co-name{font-size:17px;font-weight:800;color:#070e1e;margin-bottom:3px;}
        .co-meta{font-size:11px;color:#4b5563;line-height:1.45;}
        .doc-title{text-align:center;font-size:17px;font-weight:800;letter-spacing:0.06em;margin:8px 0 12px;color:#070e1e;}
        .grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;}
        .box{border:1px solid #d1d5db;border-radius:6px;padding:7px 11px;background:#fff;display:flex;justify-content:space-between;gap:10px;}
        .lbl{color:#6b7280;font-size:11px;}
        .val{font-weight:700;color:#111827;font-size:11.5px;}
        table.main{width:100%;border-collapse:collapse;margin-top:10px;}
        table.main th{background:#1f2937;color:#fff;padding:7px 8px;font-size:11px;text-align:left;border:1px solid #1f2937;}
        table.main td{border:1px solid #d1d5db;padding:7px 8px;font-size:11.5px;vertical-align:top;}
        table.main tr.tot td{background:#f3f4f6;font-weight:800;}
        .num{text-align:right;font-variant-numeric:tabular-nums;}
        .ctr{text-align:center;}
        .foot{text-align:center;color:#6b7280;font-size:10px;margin-top:18px;padding-top:8px;border-top:1px solid #e5e7eb;}
        @page{size:A4;margin:10mm;}
        @media print{body{padding:0;font-size:11px;} .no-print{display:none;}}
      </style></head><body>
      <div class="co-box" style="display:flex;align-items:center;gap:14px;">
        ${safeImg(org.logo) ? `<img src="${safeImg(org.logo)}" alt="Logo" style="max-width:100px;max-height:54px;object-fit:contain;">` : ''}
        <div>
          <div class="co-name">${esc(org.name)}</div>
          <div class="co-meta">${esc(org.email || 'info@alhashimillc.com')}${org.address ? ' &middot; ' + esc(org.address) : ''}${org.phone ? ' &middot; ' + esc(org.phone) : ''}<br><b>TRN:</b> ${esc(org.trn || '—')}</div>
        </div>
      </div>
      <div class="doc-title">PURCHASE BILLS SUMMARY</div>
      <div class="grid2">
        <div class="box"><span class="lbl">Period</span><span class="val">${periodLabel}</span></div>
        <div class="box"><span class="lbl">Supplier filter</span><span class="val">${esc(purchaseVendor || 'All suppliers')} (${filtered.length} bills)</span></div>
      </div>
      <table class="main">
        <thead>
          <tr>
            <th class="ctr" style="width:36px;">No.</th>
            <th style="width:95px;">Bill no.</th>
            <th>Supplier &amp; TRN</th>
            <th style="width:82px;">Date</th>
            <th>Allocation</th>
            <th class="num" style="width:90px;">Net AED</th>
            <th class="num" style="width:80px;">VAT AED</th>
            <th class="num" style="width:95px;">Total AED</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
          <tr class="tot">
            <td colspan="5" style="text-align:right;">TOTAL</td>
            <td class="num">${fmt(totalNet)}</td>
            <td class="num">${fmt(totalVat)}</td>
            <td class="num">${fmt(grandTotal)}</td>
          </tr>
        </tbody>
      </table>
      <div class="foot">Generated on ${showDate(iso(new Date()))} &middot; ${esc(org.name)}</div>
      <div class="no-print" style="margin-top:16px;text-align:right;"><button onclick="window.print()" style="padding:8px 18px;background:#070e1e;color:#fff;border:0;border-radius:6px;cursor:pointer;font-weight:700;">Print / Save PDF</button></div>
      </body></html>`);
    w.document.close();
  }

  function deletePurchase(id) {
    if (!confirm('Delete this purchase bill?')) return;
    data.purchases = data.purchases.filter(b => b.id !== id);
    save(); render();
  }

  function applyVatFilter() {
    vatFrom = document.getElementById('vatFilterFrom')?.value || '';
    vatTo = document.getElementById('vatFilterTo')?.value || '';
    render();
  }

  function resetVatFilter() {
    vatFrom = '';
    vatTo = '';
    render();
  }

  function vatSummary() {
    const inRange = rawDate => {
      const d = String(rawDate || '').slice(0, 10);
      if (vatFrom && (!d || d < vatFrom)) return false;
      if (vatTo && (!d || d > vatTo)) return false;
      return true;
    };
    const taxBills = data.progressClaims.filter(c => c.taxInvoiceNo && inRange(c.taxDate || c.date)).sort((a, b) => byDateDesc(a.taxDate || a.date, b.taxDate || b.date, a.id, b.id));
    const purchases = data.purchases.filter(b => inRange(b.date)).sort((a, b) => byDateDesc(a.date, b.date, a.id, b.id));
    const outVat = taxBills.reduce((n, c) => n + (c.vat || 0), 0);
    const inVat = purchases.reduce((n, b) => n + (b.vat || 0), 0);
    const netVat = outVat - inVat;
    const outRows = taxBills.map(c => {
      const p = data.projects.find(x => x.id === c.projectId) || {};
      return `<tr>
        <td><b>${esc(c.taxInvoiceNo)}</b><div class="ledgerly-smallmuted">${esc(c.proformaNo || '')}</div></td>
        <td>${showDate(c.taxDate || c.date)}</td>
        <td>${esc(p.name || '—')}</td>
        <td>${esc(p.client || '—')}</td>
        <td class="num">${AED(c.netBeforeVat || 0)}</td>
        <td>${esc(c.vatRate ?? p.vatRate ?? data.taxRate ?? 5)}%</td>
        <td class="num"><b>${AED(c.vat || 0)}</b></td>
        <td class="num">${AED(c.netPayable || 0)}</td>
      </tr>`;
    }).join('');
    const inRows = purchases.map(b => `<tr>
      <td><b>${esc(b.invoiceNo)}</b></td>
      <td>${showDate(b.date)}</td>
      <td>${esc(b.vendor)}${b.vendorTrn ? `<div class="ledgerly-smallmuted">TRN: ${esc(b.vendorTrn)}</div>` : ''}</td>
      <td class="num">${AED(b.net)}</td>
      <td class="num"><b>${AED(b.vat)}</b></td>
      <td class="num">${AED(b.net + b.vat)}</td>
    </tr>`).join('');
    const rangeLabel = (vatFrom || vatTo)
      ? `Filtered: ${vatFrom ? showDate(vatFrom) : 'Start'} to ${vatTo ? showDate(vatTo) : 'Today'}`
      : 'All dates';
    return `${heading('VAT summary', 'UAE 5% VAT collected on tax invoices vs. input VAT on purchases.')}
    <section class="ledgerly-card ledgerly-panel" style="margin-bottom:14px;">
      <div style="display:flex;flex-wrap:wrap;align-items:flex-end;gap:12px;">
        <div class="ledgerly-field" style="min-width:170px;"><label>From date</label><input type="date" id="vatFilterFrom" value="${esc(vatFrom)}"></div>
        <div class="ledgerly-field" style="min-width:170px;"><label>To date</label><input type="date" id="vatFilterTo" value="${esc(vatTo)}"></div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" class="ledgerly-btn primary" onclick="LedgerlyApp.applyVatFilter()">Filter</button>
          <button type="button" class="ledgerly-btn" onclick="LedgerlyApp.resetVatFilter()">Reset</button>
          <button type="button" class="ledgerly-btn" onclick="LedgerlyApp.printVatReport()">Print filtered</button>
        </div>
        <span class="ledgerly-smallmuted" style="margin-left:auto;align-self:center;">${rangeLabel}</span>
      </div>
    </section>
    <div class="ledgerly-stats">
      <div class="ledgerly-card"><div class="ledgerly-stathead">Output VAT (Sales)</div><div class="value">${AED(outVat)}</div><div class="trend">On ${taxBills.length} issued tax invoices</div></div>
      <div class="ledgerly-card"><div class="ledgerly-stathead">Input VAT (Purchases)</div><div class="value">${AED(inVat)}</div><div class="trend">Recoverable on ${purchases.length} bills</div></div>
      <div class="ledgerly-card"><div class="ledgerly-stathead">Net VAT Payable</div><div class="value">${AED(netVat)}</div><div class="trend">${netVat >= 0 ? 'Due to FTA' : 'Refundable'}</div></div>
    </div>
    <section class="ledgerly-card ledgerly-panel" style="margin-bottom:14px;">
      <div class="ledgerly-panelhead"><h3>Output VAT by Tax Invoice</h3><span class="ledgerly-smallmuted">Bill-wise VAT breakdown</span></div>
      ${table(['Tax Invoice No.', 'Date', 'Project', 'Client', 'Amount before VAT', 'VAT %', 'VAT AED', 'Total AED'], outRows)}
    </section>
    <section class="ledgerly-card ledgerly-panel">
      <div class="ledgerly-panelhead"><h3>Input VAT by Purchase Bill</h3><span class="ledgerly-smallmuted">Supplier-wise VAT breakdown</span></div>
      ${table(['Supplier Bill No.', 'Date', 'Supplier', 'Net AED', 'VAT AED', 'Total AED'], inRows)}
    </section>`;
  }

  function printVatReport() {
    const inRange = rawDate => {
      const d = String(rawDate || '').slice(0, 10);
      if (vatFrom && (!d || d < vatFrom)) return false;
      if (vatTo && (!d || d > vatTo)) return false;
      return true;
    };
    const taxBills = data.progressClaims.filter(c => c.taxInvoiceNo && inRange(c.taxDate || c.date)).sort((a, b) => byDateAsc(a.taxDate || a.date, b.taxDate || b.date, a.id, b.id));
    const purchases = data.purchases.filter(b => inRange(b.date)).sort((a, b) => byDateAsc(a.date, b.date, a.id, b.id));
    const outBeforeVat = taxBills.reduce((n, c) => n + Number(c.netBeforeVat || 0), 0);
    const outVat = taxBills.reduce((n, c) => n + Number(c.vat || 0), 0);
    const outTotal = taxBills.reduce((n, c) => n + Number(c.netPayable || 0), 0);
    const inNet = purchases.reduce((n, b) => n + Number(b.net || 0), 0);
    const inVat = purchases.reduce((n, b) => n + Number(b.vat || 0), 0);
    const inTotal = inNet + inVat;
    const netVat = outVat - inVat;

    const org = data.company || seed.company;
    const fmt = n => Number(n || 0).toLocaleString('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const periodLabel = (vatFrom || vatTo)
      ? `${vatFrom ? showDate(vatFrom) : 'Start'} to ${vatTo ? showDate(vatTo) : 'Today'}`
      : 'All dates';

    const outRowsHtml = taxBills.length ? taxBills.map(c => {
      const p = data.projects.find(x => x.id === c.projectId) || {};
      return `<tr>
        <td><b>${esc(c.taxInvoiceNo)}</b><div class="co-meta">${esc(c.proformaNo || '')}</div></td>
        <td>${showDate(c.taxDate || c.date)}</td>
        <td>${esc(p.name || '—')}</td>
        <td>${esc(p.client || '—')}</td>
        <td class="num">${fmt(c.netBeforeVat || 0)}</td>
        <td class="ctr">${esc(c.vatRate ?? p.vatRate ?? data.taxRate ?? 5)}%</td>
        <td class="num"><b>${fmt(c.vat || 0)}</b></td>
        <td class="num">${fmt(c.netPayable || 0)}</td>
      </tr>`;
    }).join('') : `<tr><td colspan="8" class="ctr" style="color:#6b7280;">No tax invoices in this period</td></tr>`;

    const inRowsHtml = purchases.length ? purchases.map(b => `<tr>
      <td><b>${esc(b.invoiceNo || '—')}</b></td>
      <td>${showDate(b.date)}</td>
      <td>${esc(b.vendor || '—')}${b.vendorTrn ? `<div class="co-meta">TRN: ${esc(b.vendorTrn)}</div>` : ''}</td>
      <td class="num">${fmt(b.net || 0)}</td>
      <td class="num"><b>${fmt(b.vat || 0)}</b></td>
      <td class="num">${fmt((b.net || 0) + (b.vat || 0))}</td>
    </tr>`).join('') : `<tr><td colspan="6" class="ctr" style="color:#6b7280;">No purchase bills in this period</td></tr>`;

    const w = window.open('', '_blank', 'width=960,height=950');
    if (!w) { alert('Please allow pop-ups to print the VAT summary.'); return; }
    w.document.write(`<!doctype html><html><head><title>VAT SUMMARY REPORT</title>
      <style>
        *{box-sizing:border-box;}
        body{font-family:system-ui,-apple-system,sans-serif;color:#111827;padding:24px 30px;max-width:900px;margin:0 auto;font-size:12px;}
        .co-box{border:1px solid #d1d5db;border-radius:8px;padding:12px 16px;background:#f9fafb;margin-bottom:12px;}
        .co-name{font-size:17px;font-weight:800;color:#070e1e;margin-bottom:3px;}
        .co-meta{font-size:11px;color:#4b5563;line-height:1.45;}
        .doc-title{text-align:center;font-size:17px;font-weight:800;letter-spacing:0.06em;margin:8px 0 12px;color:#070e1e;}
        .grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;}
        .box{border:1px solid #d1d5db;border-radius:6px;padding:8px 11px;background:#fff;}
        .lbl{color:#6b7280;font-size:11px;display:block;margin-bottom:2px;}
        .val{font-weight:800;color:#111827;font-size:13.5px;}
        h3{font-size:13px;margin:14px 0 6px;color:#070e1e;}
        table.main{width:100%;border-collapse:collapse;}
        table.main th{background:#1f2937;color:#fff;padding:7px 8px;font-size:11px;text-align:left;border:1px solid #1f2937;}
        table.main td{border:1px solid #d1d5db;padding:6px 8px;font-size:11.5px;vertical-align:top;}
        table.main tr.tot td{background:#f3f4f6;font-weight:800;}
        .num{text-align:right;font-variant-numeric:tabular-nums;}
        .ctr{text-align:center;}
        .foot{text-align:center;color:#6b7280;font-size:10px;margin-top:18px;padding-top:8px;border-top:1px solid #e5e7eb;}
        @page{size:A4;margin:10mm;}
        @media print{body{padding:0;font-size:11px;} .no-print{display:none;}}
      </style></head><body>
      <div class="co-box" style="display:flex;align-items:center;gap:14px;">
        ${safeImg(org.logo) ? `<img src="${safeImg(org.logo)}" alt="Logo" style="max-width:100px;max-height:54px;object-fit:contain;">` : ''}
        <div>
          <div class="co-name">${esc(org.name)}</div>
          <div class="co-meta">${esc(org.email || 'info@alhashimillc.com')}${org.address ? ' &middot; ' + esc(org.address) : ''}${org.phone ? ' &middot; ' + esc(org.phone) : ''}<br><b>TRN:</b> ${esc(org.trn || '—')} &middot; <b>Period:</b> ${periodLabel}</div>
        </div>
      </div>
      <div class="doc-title">VAT SUMMARY REPORT</div>
      <div class="grid3">
        <div class="box"><span class="lbl">Output VAT (${taxBills.length} invoices)</span><span class="val">AED ${fmt(outVat)}</span></div>
        <div class="box"><span class="lbl">Input VAT (${purchases.length} bills)</span><span class="val">AED ${fmt(inVat)}</span></div>
        <div class="box"><span class="lbl">${netVat >= 0 ? 'Net VAT Payable (Due to FTA)' : 'Net VAT Refundable'}</span><span class="val">AED ${fmt(netVat)}</span></div>
      </div>
      <h3>Output VAT by Tax Invoice</h3>
      <table class="main">
        <thead>
          <tr><th>Tax Invoice No.</th><th>Date</th><th>Project</th><th>Client</th><th class="num">Before VAT</th><th class="ctr">VAT %</th><th class="num">VAT AED</th><th class="num">Total AED</th></tr>
        </thead>
        <tbody>
          ${outRowsHtml}
          <tr class="tot"><td colspan="4" style="text-align:right;">TOTAL OUTPUT</td><td class="num">${fmt(outBeforeVat)}</td><td></td><td class="num">${fmt(outVat)}</td><td class="num">${fmt(outTotal)}</td></tr>
        </tbody>
      </table>
      <h3>Input VAT by Purchase Bill</h3>
      <table class="main">
        <thead>
          <tr><th>Supplier Bill No.</th><th>Date</th><th>Supplier &amp; TRN</th><th class="num">Net AED</th><th class="num">VAT AED</th><th class="num">Total AED</th></tr>
        </thead>
        <tbody>
          ${inRowsHtml}
          <tr class="tot"><td colspan="3" style="text-align:right;">TOTAL INPUT</td><td class="num">${fmt(inNet)}</td><td class="num">${fmt(inVat)}</td><td class="num">${fmt(inTotal)}</td></tr>
        </tbody>
      </table>
      <div class="foot">Generated on ${showDate(iso(new Date()))} &middot; ${esc(org.name)}</div>
      <div class="no-print" style="margin-top:16px;text-align:right;"><button onclick="window.print()" style="padding:8px 18px;background:#070e1e;color:#fff;border:0;border-radius:6px;cursor:pointer;font-weight:700;">Print / Save PDF</button></div>
      </body></html>`);
    w.document.close();
  }

  function openCompany() {
    const c = data.company || seed.company;
    document.getElementById('ledgerlyContent').innerHTML = `${heading('Company & print setup', 'Company details printed on proformas and tax invoices.')}
    <section class="ledgerly-card ledgerly-panel">
      <form id="ledgerlyCompanyForm" class="ledgerly-formgrid">
        <div class="ledgerly-field"><label>Company name</label><input name="name" required value="${esc(c.name || '')}"></div>
        <div class="ledgerly-field"><label>UAE TRN</label><input name="trn" value="${esc(c.trn || '')}" placeholder="15-digit Tax Registration Number"></div>
        <div class="ledgerly-field"><label>Contact person</label><input name="contactName" value="${esc(c.contactName || '')}"></div>
        <div class="ledgerly-field"><label>Phone</label><input name="phone" value="${esc(c.phone || '')}"></div>
        <div class="ledgerly-field"><label>Email</label><input name="email" value="${esc(c.email || '')}"></div>
        <div class="ledgerly-field"><label>Tax invoice number prefix</label><input name="taxPrefix" value="${esc(c.taxPrefix || 'TI')}"></div>
        <div class="ledgerly-field"><label>Serial starts at</label><input name="taxSerialStart" type="number" value="${esc(c.taxSerialStart ?? 1)}"></div>
        <div class="ledgerly-field"><label>Serial digits</label><input name="taxSerialDigits" type="number" value="${esc(c.taxSerialDigits ?? 4)}"></div>
        <div class="ledgerly-field"><label>Tax invoice number format</label><input name="taxFormat" value="${esc(c.taxFormat || '{PREFIX}-{YEAR}-{SEQ}')}"></div>
        <div class="ledgerly-field"><label>Address</label><input name="address" value="${esc(c.address || '')}"></div>
        <div class="ledgerly-field"><label>Date format</label><select name="dateFormat"><option ${c.dateFormat === 'DD/MM/YYYY' ? 'selected' : ''}>DD/MM/YYYY</option><option ${c.dateFormat === 'MM/DD/YYYY' ? 'selected' : ''}>MM/DD/YYYY</option><option ${c.dateFormat === 'YYYY-MM-DD' ? 'selected' : ''}>YYYY-MM-DD</option></select></div>
        <div style="grid-column:1/-1;display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:6px;">
          <div class="ledgerly-field"><label>Company Logo</label><input type="file" accept="image/*" id="ledgerlyLogoInput"><div id="ledgerlyLogoPrev" style="margin-top:6px;">${safeImg(c.logo) ? `<img src="${safeImg(c.logo)}" style="max-width:120px;max-height:60px;">` : '<span class="ledgerly-smallmuted">No logo</span>'}</div></div>
          <div class="ledgerly-field"><label>Company Stamp</label><input type="file" accept="image/*" id="ledgerlyStampInput"><div id="ledgerlyStampPrev" style="margin-top:6px;">${safeImg(c.stamp) ? `<img src="${safeImg(c.stamp)}" style="max-width:120px;max-height:60px;">` : '<span class="ledgerly-smallmuted">No stamp</span>'}</div></div>
          <div class="ledgerly-field"><label>Authorized Signature</label><input type="file" accept="image/*" id="ledgerlySigInput"><div id="ledgerlySigPrev" style="margin-top:6px;">${safeImg(c.signature) ? `<img src="${safeImg(c.signature)}" style="max-width:120px;max-height:60px;">` : '<span class="ledgerly-smallmuted">No signature</span>'}</div></div>
        </div>
        <div style="grid-column:1/-1;display:flex;justify-content:flex-end;margin-top:6px;">
          <button type="submit" class="ledgerly-btn primary">Save company profile</button>
        </div>
      </form>
    </section>`;
    let logo = c.logo || '', stamp = c.stamp || '', signature = c.signature || '';
    [['ledgerlyLogoInput', 'ledgerlyLogoPrev', 'logo'], ['ledgerlyStampInput', 'ledgerlyStampPrev', 'stamp'], ['ledgerlySigInput', 'ledgerlySigPrev', 'signature']].forEach(([inp, prev, key]) => {
      const el = document.getElementById(inp);
      if (!el) return;
      el.onchange = e => {
        const f = e.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          const safeSrc = safeImg(r.result);
          if (!safeSrc) {
            alert('Please upload a valid PNG, JPEG, GIF, or WebP image.');
            return;
          }
          if (key === 'logo') logo = safeSrc;
          else if (key === 'stamp') stamp = safeSrc;
          else signature = safeSrc;
          const pEl = document.getElementById(prev);
          if (pEl) pEl.innerHTML = `<img src="${safeSrc}" style="max-width:120px;max-height:60px;">`;
        };
        r.readAsDataURL(f);
      };
    });
    document.getElementById('ledgerlyCompanyForm').onsubmit = e => {
      e.preventDefault();
      const raw = Object.fromEntries(new FormData(e.target));
      data.company = {
        ...data.company,
        ...raw,
        taxSerialStart: Number(raw.taxSerialStart) || 1,
        taxSerialDigits: Number(raw.taxSerialDigits) || 4,
        logo,
        stamp,
        signature
      };
      save(); render(); alert('Company profile saved.');
    };
  }

  function render() {
    const nav = document.getElementById('ledgerlyNav');
    const content = document.getElementById('ledgerlyContent');
    const crumb = document.getElementById('ledgerlyCrumb');
    if (!nav || !content) return;

    nav.querySelectorAll('button[data-page]').forEach(b => b.classList.toggle('active', b.dataset.page === page));
    if (crumb) crumb.innerHTML = `Project billing / <b>${esc(page)}</b>`;
    const sideOrg = document.getElementById('ledgerlySideOrgName');
    if (sideOrg && data.company?.name) sideOrg.textContent = data.company.name;

    if (page === 'Company') { openCompany(); return; }
    if (page === 'Admin') { content.innerHTML = adminPage(); return; }
    if (activeProjectId && data.projects.some(x => x.id === activeProjectId)) {
      projectLedger(activeProjectId);
      return;
    }
    activeProjectId = null;
    content.innerHTML =
      page === 'Overview' ? homeProgress() :
      page === 'Projects' ? projectsPage() :
      page === 'Progress bills' ? progressBillsPage() :
      page === 'Purchases' ? purchasePage() :
      page === 'VAT Summary' ? vatSummary() : homeProgress();
  }

  function applyRoleNav() {
    const nav = document.getElementById('ledgerlyNav');
    if (!nav) return;
    nav.querySelectorAll('button[data-page]').forEach(b => {
      const p = b.dataset.page;
      b.style.display = hasPerm(p) ? '' : 'none';
    });
    if (!hasPerm(page)) {
      const firstAllowed = VALID_PAGES.find(p => hasPerm(p)) || 'Overview';
      setPage(firstAllowed);
    }
  }

  function adminPage() {
    if (!hasPerm('Admin')) {
      return `${heading('Access restricted', 'Only authorized admins can manage user roles.')}`;
    }
    const users = Object.entries(billingUsers || {}).map(([k, u]) => ({ key: k, ...(u || {}) }))
      .sort((a, b) => String(a.email || '').localeCompare(String(b.email || '')));
    const rows = users.map(u => {
      const perms = Object.entries(u.permissions || {}).filter(([, v]) => v).map(([k]) => esc(k)).join(', ') || 'None';
      return `<tr>
        <td><b>${esc(u.email)}</b><div class="ledgerly-smallmuted">${esc(u.name || '')}</div></td>
        <td>${esc(u.role || 'Custom')}</td>
        <td>${perms}</td>
        <td>${badge(u.active !== false ? 'Active' : 'Disabled')}</td>
        <td><span class="ledgerly-actgroup">
          <button type="button" class="ledgerly-link" onclick="LedgerlyApp.openUserRoleForm('${esc(u.key)}')">Edit</button>
          <button type="button" class="ledgerly-link danger" onclick="LedgerlyApp.deleteUserRole('${esc(u.key)}')">Remove</button>
        </span></td>
      </tr>`;
    }).join('');
    return `${heading('Admin & role access', 'Assign module-level access to staff accounts.', 'Add user role', 'LedgerlyApp.openUserRoleForm()')}
    <section class="ledgerly-card ledgerly-panel">
      ${table(['User email', 'Role', 'Allowed modules', 'Status', 'Actions'], rows)}
    </section>
    <div class="ledgerly-notice"><b>Note:</b> Primary owners (<code>info@alhashimill.com</code> / <code>info@alhashimillc.com</code>) always have full access. Enter a password when adding a new user to create their login automatically; if left blank, the Email/Password account must already exist in <b>Firebase Console &rarr; Authentication &rarr; Users</b>.</div>`;
  }

  function openUserRoleForm(userKey) {
    if (!hasPerm('Admin')) return;
    const existing = userKey ? billingUsers[userKey] : null;
    const u = existing || { email: '', name: '', role: 'Accountant', active: true, permissions: { ...ROLE_PRESETS['Accountant'] } };
    const perms = u.permissions || {};
    openModal(
      existing ? 'Edit user role & permissions' : 'Add user role',
      'Select which billing modules this user can access after signing in.',
      `<div class="ledgerly-formgrid">
        <div class="ledgerly-field"><label>User email</label><input name="email" type="email" required ${existing ? 'readonly' : ''} value="${esc(u.email || '')}" placeholder="staff@alhashimillc.com"></div>
        ${existing ? '' : '<div class="ledgerly-field"><label>Password (min 6 chars)</label><input name="password" type="password" minlength="6" placeholder="Create login password"></div>'}
        <div class="ledgerly-field"><label>Full name</label><input name="name" value="${esc(u.name || '')}" placeholder="e.g. Ahmed / Accountant"></div>
        <div class="ledgerly-field"><label>Role preset</label><select name="role" id="lpUserRolePreset">
          ${Object.keys(ROLE_PRESETS).map(r => `<option value="${esc(r)}" ${u.role === r ? 'selected' : ''}>${esc(r)}</option>`).join('')}
          <option value="Custom" ${u.role === 'Custom' ? 'selected' : ''}>Custom</option>
        </select></div>
        <div class="ledgerly-field"><label>Account status</label><select name="active"><option value="true" ${u.active !== false ? 'selected' : ''}>Active</option><option value="false" ${u.active === false ? 'selected' : ''}>Disabled</option></select></div>
        <div style="grid-column:1/-1;margin-top:4px;">
          <label style="display:block;font-size:12px;font-weight:600;color:#cbd5e1;margin-bottom:8px;">Allowed modules</label>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;">
            ${VALID_PAGES.map(p => `<label style="display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px solid rgba(148,163,184,0.25);border-radius:8px;cursor:pointer;font-size:13px;"><input type="checkbox" class="lp-perm-cb" name="perm_${esc(p)}" ${perms[p] ? 'checked' : ''}> ${esc(p)}</label>`).join('')}
          </div>
        </div>
      </div>
      <div class="ledgerly-dialogfoot">
        <button type="button" class="ledgerly-btn" onclick="LedgerlyApp.closeModal()">Cancel</button>
        <button type="submit" class="ledgerly-btn primary">${existing ? 'Save changes' : 'Save user role'}</button>
      </div>`
    );
    const presetSel = document.getElementById('lpUserRolePreset');
    if (presetSel) {
      presetSel.addEventListener('change', () => {
        const preset = ROLE_PRESETS[presetSel.value];
        if (!preset) return;
        document.querySelectorAll('.lp-perm-cb').forEach(cb => {
          const pName = cb.name.replace(/^perm_/, '');
          cb.checked = Boolean(preset[pName]);
        });
      });
    }
    document.getElementById('ledgerlyMform').onsubmit = async e => {
      e.preventDefault();
      const f = new FormData(e.target);
      const email = String(f.get('email') || '').trim().toLowerCase();
      const password = String(f.get('password') || '');
      if (!email) return;
      if (password && password.length < 6) {
        alert('Password must be at least 6 characters.');
        return;
      }
      if (password && typeof firebase !== 'undefined' && typeof window !== 'undefined' && window.FIREBASE_CONFIG) {
        let creatorApp = null;
        try {
          creatorApp = firebase.initializeApp(window.FIREBASE_CONFIG, 'BillingUserCreator_' + Date.now());
          await creatorApp.auth().createUserWithEmailAndPassword(email, password);
          await creatorApp.auth().signOut().catch(() => {});
        } catch (authErr) {
          if (authErr?.code !== 'auth/email-already-in-use') {
            alert('Could not create login: ' + (authErr?.message || authErr?.code));
            if (creatorApp) await creatorApp.delete().catch(() => {});
            return;
          }
        } finally {
          if (creatorApp) await creatorApp.delete().catch(() => {});
        }
      }
      const key = emailToKey(email);
      const permissions = {};
      VALID_PAGES.forEach(p => { permissions[p] = f.get('perm_' + p) === 'on'; });
      const payload = {
        email,
        name: String(f.get('name') || '').trim(),
        role: String(f.get('role') || 'Custom'),
        active: f.get('active') === 'true',
        permissions,
        updatedAt: new Date().toISOString()
      };
      const { rtdb: dbRef } = getFirebaseServices();
      if (dbRef) {
        dbRef.ref('billing_users/' + key).set(payload)
          .then(() => {
            billingUsers[key] = payload;
            closeModal(); render();
          })
          .catch(err => alert('Could not save user role: ' + (err.message || err.code)));
      }
    };
  }

  function deleteUserRole(userKey) {
    if (!hasPerm('Admin') || !userKey) return;
    const u = billingUsers[userKey];
    if (!confirm(`Remove role access for "${u?.email || userKey}"?`)) return;
    const { rtdb: dbRef } = getFirebaseServices();
    if (dbRef) {
      dbRef.ref('billing_users/' + userKey).remove()
        .then(() => {
          delete billingUsers[userKey];
          render();
        })
        .catch(err => alert('Could not remove user: ' + (err.message || err.code)));
    }
  }

  function go(p) {
    setPage(p);
    render();
  }

  function toggleFullscreen() {
    const root = document.getElementById('ledgerlyRoot');
    const btn = document.getElementById('ledgerlyFullscreenBtn');
    if (!root) return;

    if (!document.fullscreenElement) {
      if (root.requestFullscreen) {
        root.requestFullscreen().catch(() => {
          const adminModal = document.getElementById('adminProjectModal');
          if (adminModal) adminModal.classList.toggle('admin-modal-fullscreen');
        });
      } else {
        const adminModal = document.getElementById('adminProjectModal');
        if (adminModal) adminModal.classList.toggle('admin-modal-fullscreen');
      }
      if (btn) btn.textContent = '✕ Exit Fullscreen';
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
      if (btn) btn.textContent = '⛶ Fullscreen';
    }
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('fullscreenchange', () => {
      const btn = document.getElementById('ledgerlyFullscreenBtn');
      if (btn) {
        btn.textContent = document.fullscreenElement ? '✕ Exit Fullscreen' : '⛶ Fullscreen';
      }
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        const m = document.getElementById('ledgerlyModal');
        if (m && m.classList.contains('show')) {
          e.preventDefault();
          closeModal();
        }
      }
    });
  }

  const toArray = v => Array.isArray(v) ? v : (v && typeof v === 'object' ? Object.values(v) : []);

  function attachCloudListener() {
    const { rtdb: dbRef, auth: authRef } = getFirebaseServices();
    if (!dbRef || !authRef || !authRef.currentUser || window._ledgerlyCloudListening) return;
    window._ledgerlyCloudListening = true;
    dbRef.ref('billing_ledger').on('value', snapshot => {
      const cloud = snapshot.val();
      if (cloud) {
        const localTime = data.billingUpdatedAt ? Date.parse(data.billingUpdatedAt) : 0;
        const cloudTime = cloud.billingUpdatedAt ? Date.parse(cloud.billingUpdatedAt) : 0;
        const hasLocalData = data.projects.length || data.progressClaims.length || data.purchases.length;
        if (hasLocalData && localTime > cloudTime) {
          save();
          return;
        }
        data.projects = toArray(cloud.projects);
        data.progressClaims = toArray(cloud.progressClaims);
        data.receipts = toArray(cloud.receipts);
        data.purchases = toArray(cloud.purchases).map(b => ({ ...b, allocations: toArray(b.allocations) }));
        data.vendors = toArray(cloud.vendors);
        if (cloud.vendorTrns && typeof cloud.vendorTrns === 'object') data.vendorTrns = cloud.vendorTrns;
        if (cloud.expenseCategories) data.expenseCategories = toArray(cloud.expenseCategories);
        if (cloud.company) data.company = { ...seed.company, ...cloud.company };
        if (cloud.billingUpdatedAt) data.billingUpdatedAt = cloud.billingUpdatedAt;
        try {
          localStorage.setItem('ledgerlyData', JSON.stringify(data));
        } catch (e) {}
        setSyncStatus('● Cloud Synced', '#4ade80');
        render();
      } else if (data.projects.length || data.progressClaims.length || data.purchases.length) {
        save();
      } else {
        setSyncStatus('● Cloud Ready', '#4ade80');
      }
    }, err => {
      console.warn('Billing cloud listener notice:', err);
      setSyncStatus('⚠ Sync Error: ' + (err.code || err.message || 'unknown'), '#f87171');
    });
  }

  function attachUsersListener() {
    const { rtdb: dbRef, auth: authRef } = getFirebaseServices();
    if (!dbRef || !authRef || !authRef.currentUser) return;
    if (isSuperAdmin()) {
      if (!window._ledgerlyUsersListening) {
        window._ledgerlyUsersListening = true;
        dbRef.ref('billing_users').on('value', snap => {
          billingUsers = snap.val() || {};
          if (page === 'Admin') render();
        });
      }
    }
  }

  function detachCloudListener() {
    const { rtdb: dbRef } = getFirebaseServices();
    if (dbRef && window._ledgerlyCloudListening) {
      dbRef.ref('billing_ledger').off();
    }
    if (dbRef && window._ledgerlyUsersListening) {
      dbRef.ref('billing_users').off();
    }
    window._ledgerlyCloudListening = false;
    window._ledgerlyUsersListening = false;
  }

  function signOut() {
    if (typeof window !== 'undefined' && !window._ledgerlyStorageListening) {
      window._ledgerlyStorageListening = true;
      window.addEventListener('storage', e => {
        if (e.key === 'ledgerlyData' && e.newValue) {
          try {
            const next = JSON.parse(e.newValue);
            data.projects = toArray(next.projects);
            data.progressClaims = toArray(next.progressClaims);
            data.receipts = toArray(next.receipts);
            data.purchases = toArray(next.purchases).map(b => ({ ...b, allocations: toArray(b.allocations) }));
            data.vendors = toArray(next.vendors);
            if (next.vendorTrns && typeof next.vendorTrns === 'object') data.vendorTrns = next.vendorTrns;
            if (next.expenseCategories) data.expenseCategories = toArray(next.expenseCategories);
            if (next.company) data.company = { ...seed.company, ...next.company };
            if (next.billingUpdatedAt) data.billingUpdatedAt = next.billingUpdatedAt;
            render();
          } catch (err) {}
        }
      });
    }

    const { auth: authRef } = getFirebaseServices();
    if (authRef) {
      authRef.signOut().catch(err => console.warn('Sign out error:', err));
    }
  }

  function initBillingModule() {
    const nav = document.getElementById('ledgerlyNav');
    if (nav && !nav.dataset.bound) {
      nav.dataset.bound = '1';
      nav.addEventListener('click', e => {
        const b = e.target.closest('button[data-page]');
        if (b) { setPage(b.dataset.page); render(); }
      });
    }
    // Modal closes only via Cancel or Submit (no accidental backdrop close)

    if (typeof window !== 'undefined' && !window._ledgerlyStorageListening) {
      window._ledgerlyStorageListening = true;
      window.addEventListener('storage', e => {
        if (e.key === 'ledgerlyData' && e.newValue) {
          try {
            const next = JSON.parse(e.newValue);
            data.projects = toArray(next.projects);
            data.progressClaims = toArray(next.progressClaims);
            data.receipts = toArray(next.receipts);
            data.purchases = toArray(next.purchases).map(b => ({ ...b, allocations: toArray(b.allocations) }));
            data.vendors = toArray(next.vendors);
            if (next.vendorTrns && typeof next.vendorTrns === 'object') data.vendorTrns = next.vendorTrns;
            if (next.expenseCategories) data.expenseCategories = toArray(next.expenseCategories);
            if (next.company) data.company = { ...seed.company, ...next.company };
            if (next.billingUpdatedAt) data.billingUpdatedAt = next.billingUpdatedAt;
            render();
          } catch (err) {}
        }
      });
    }

    const { auth: authRef } = getFirebaseServices();
    const authGate = document.getElementById('billingAuthGate');
    const rootEl = document.getElementById('ledgerlyRoot');
    const authForm = document.getElementById('billingAuthForm');
    const authErr = document.getElementById('billingAuthError');

    if (authForm && !authForm.dataset.bound) {
      authForm.dataset.bound = '1';
      authForm.addEventListener('submit', e => {
        e.preventDefault();
        if (!authRef) {
          if (authErr) {
            authErr.textContent = 'Firebase Authentication is not initialized.';
            authErr.style.display = 'block';
          }
          return;
        }
        const email = document.getElementById('billingEmailInput')?.value?.trim() || '';
        const password = document.getElementById('billingPasswordInput')?.value || '';
        const btn = document.getElementById('billingSignInBtn');
        if (authErr) authErr.style.display = 'none';
        if (btn) { btn.disabled = true; btn.textContent = 'Signing in...'; }
        authRef.signInWithEmailAndPassword(email, password)
          .catch(err => {
            if (authErr) {
              authErr.textContent = err.message || 'Sign in failed. Check email and password.';
              authErr.style.display = 'block';
            }
          })
          .finally(() => {
            if (btn) { btn.disabled = false; btn.textContent = 'Sign In'; }
          });
      });
    }

    if (authRef) {
      if (!window._ledgerlyAuthListening) {
        window._ledgerlyAuthListening = true;
        authRef.onAuthStateChanged(user => {
          if (user) {
            currentUserEmail = String(user.email || '').trim().toLowerCase();
            if (isSuperAdmin()) {
              currentUserPerms = null;
              setUserBadge(currentUserEmail, 'Owner');
              if (authGate) authGate.style.display = 'none';
              if (rootEl) rootEl.style.display = '';
              applyRoleNav();
              attachUsersListener();
              attachCloudListener();
              render();
            } else {
              const { rtdb: dbRef } = getFirebaseServices();
              if (dbRef) {
                dbRef.ref('billing_users/' + emailToKey(currentUserEmail)).once('value')
                  .then(snap => {
                    const uDoc = snap.val();
                    if (!uDoc || uDoc.active === false) {
                      if (authErr) {
                        authErr.textContent = 'Access denied. Ask Admin to enable your role.';
                        authErr.style.display = 'block';
                      }
                      authRef.signOut();
                      return;
                    }
                    currentUserPerms = uDoc.permissions || {};
                    setUserBadge(currentUserEmail, uDoc.role || 'Staff');
                    if (authGate) authGate.style.display = 'none';
                    if (rootEl) rootEl.style.display = '';
                    applyRoleNav();
                    attachUsersListener();
                    attachCloudListener();
                    render();
                  })
                  .catch(() => {
                    if (authErr) {
                      authErr.textContent = 'Unable to verify user role permissions.';
                      authErr.style.display = 'block';
                    }
                    authRef.signOut();
                  });
              }
            }
          } else {
            currentUserEmail = '';
            currentUserPerms = null;
            billingUsers = {};
            setUserBadge('', '');
            detachCloudListener();
            if (authGate) authGate.style.display = 'flex';
            if (rootEl && authGate) rootEl.style.display = 'none';
            setSyncStatus('○ Sign in for Cloud Sync', '#94a3b8');
          }
        });
      }
    } else {
      currentUserEmail = '';
      currentUserPerms = null;
      if (authGate) authGate.style.display = 'none';
      if (rootEl) rootEl.style.display = '';
      applyRoleNav();
      render();
    }
  }

  if (typeof window !== 'undefined') {
    window.LedgerlyApp = {
      init: initBillingModule,
      go,
      render,
      exportData,
      openProjectForm,
      editProject,
      deleteProject,
      projectLedger,
      newProgressClaim,
      editProgressClaim,
      creditDebitNote,
      deleteProgressClaim,
      claimAction,
      printClaim,
      newPurchase,
      editPurchase,
      deletePurchase,
      applyPurchaseFilter,
      resetPurchaseFilter,
      printPurchaseReport,
      applyVatFilter,
      resetVatFilter,
      printVatReport,
      openUserRoleForm,
      deleteUserRole,
      closeModal,
      toggleFullscreen,
      signOut
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initBillingModule };
  }
})();
