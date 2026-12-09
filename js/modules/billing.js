/**
 * Al Hashimi Electrical Installation Works LLC
 * Module: Project Billing & Accounting (Ledgerly Integration)
 * Scoped inside Admin Dashboard -> Billing & Accounting tab
 */

(function () {
  const AED = n => 'AED\u00A0' + Number(n || 0).toLocaleString('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const iso = d => d.toISOString().slice(0, 10);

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
      trn: '',
      contactName: 'Mr. Binoji K. Varghese',
      phone: '+971 52 897 4123',
      email: 'info@alhashimillc.com',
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

  let db = null;
  function getDb() {
    if (db) return db;
    try {
      if (typeof firebase !== 'undefined') {
        if (!firebase.apps.length && typeof window !== 'undefined' && window.FIREBASE_CONFIG) {
          firebase.initializeApp(window.FIREBASE_CONFIG);
        }
        if (firebase.apps.length) {
          db = firebase.firestore();
        }
      }
    } catch (e) {
      console.warn('Billing Firestore init notice:', e);
    }
    return db;
  }

  function save() {
    try {
      localStorage.setItem('ledgerlyData', JSON.stringify(data));
    } catch (e) {
      console.warn('Could not save billing data:', e);
    }
    const firestore = getDb();
    if (firestore) {
      firestore.collection('billing_ledger').doc('main_ledger').set({
        ...data,
        updatedAt: new Date().toISOString()
      }).catch(err => console.warn('Cloud billing sync warning:', err));
    }
  }

  let page = 'Overview';

  function badge(s) {
    const cls = String(s || '').toLowerCase().replace(/\s+/g, '-');
    return `<span class="ledgerly-badge ${cls}">${s}</span>`;
  }

  function table(headers, rows) {
    return `<div class="ledgerly-tablewrap"><table class="ledgerly-table"><thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows || `<tr><td colspan="${headers.length}" class="empty">Nothing here yet</td></tr>`}</tbody></table></div>`;
  }

  function heading(title, sub, button = '', callback = '') {
    const orgName = (data.company?.name || 'AL HASHIMI ELECTRICAL INSTALLATION WORKS LLC').toUpperCase();
    return `<div class="ledgerly-heading">
      <div>
        <div class="ledgerly-eyebrow">${orgName} &middot; AED</div>
        <h1>${title}</h1>
        <div class="ledgerly-sub">${sub}</div>
      </div>
      <div>${button ? `<button type="button" class="ledgerly-btn primary" onclick="${callback}">+ ${button}</button>` : ''}</div>
    </div>`;
  }

  function showDate(value) {
    if (!value) return '—';
    const parts = String(value).slice(0, 10).split('-');
    if (parts.length !== 3) return value;
    const [y, m, d] = parts;
    return data.company?.dateFormat === 'MM/DD/YYYY' ? `${m}/${d}/${y}` : data.company?.dateFormat === 'YYYY-MM-DD' ? `${y}-${m}-${d}` : `${d}/${m}/${y}`;
  }

  const cashReceived = c => data.receipts.filter(r => r.claimId === c.id).reduce((s, r) => s + r.amount, 0);
  const projectClaims = p => data.progressClaims.filter(c => c.projectId === p.id);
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
        const alloc = data.purchases.flatMap(b => b.allocations.filter(a => a.bucket === 'Project' && a.projectId === p.id).map(a => ({ b, a })));
        const cost = alloc.reduce((n, x) => n + x.a.net, 0);
        const income = cs.filter(c => c.taxInvoiceNo).reduce((n, c) => n + (c.certifiedAmount || 0), 0);
        return `<tr><td><button type="button" class="ledgerly-link" onclick="LedgerlyApp.projectLedger('${p.id}')">${p.name}</button><div class="ledgerly-smallmuted">${p.site || ''}</div></td><td class="num">${AED(p.contractValue)}</td><td>${cs.length}</td><td class="num">${AED(payment + left)}</td><td class="num">${AED(Math.max(0, inv - post - left))}</td><td>${new Set(alloc.map(x => x.b.id)).size}</td><td class="num">${AED(cost)}</td><td class="num">${AED(income - cost)}</td></tr>`;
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
        const alloc = data.purchases.flatMap(b => b.allocations.filter(a => a.bucket === 'Project' && a.projectId === p.id).map(a => ({ b, a })));
        const cost = alloc.reduce((n, x) => n + x.a.net, 0);
        const income = cs.filter(c => c.taxInvoiceNo).reduce((n, c) => n + (c.certifiedAmount || 0), 0);
        return `<tr><td><b>${p.name}</b><div class="ledgerly-smallmuted">${p.site || ''}</div></td><td>${p.client}</td><td class="num">${AED(p.contractValue)}</td><td class="num">${AED(p.advanceReceived || 0)}</td><td>${p.advanceRecoveryRate ? `${p.advanceRecoveryRate}%` : 'N/A'}</td><td>${p.retentionEnabled ? `${p.retentionRate || 0}%` : 'N/A'}</td><td>${cs.length}</td><td class="num">${AED(payments + left)}</td><td class="num">${AED(Math.max(0, invoiced - later - left))}</td><td class="num">${AED(cost)}</td><td class="num">${AED(income - cost)}</td><td><span class="ledgerly-actgroup"><button type="button" class="ledgerly-link" onclick="LedgerlyApp.editProject('${p.id}')">Edit</button><button type="button" class="ledgerly-link" onclick="LedgerlyApp.projectLedger('${p.id}')">Review &rarr;</button></span></td></tr>`;
      }).join(''))}
    </section>
    <div class="ledgerly-notice">Use <b>Edit</b> to change the advance amount or recovery percentage, and to switch retention or VAT rules on or off.</div>`;
  }

  function projectLedger(id) {
    const p = data.projects.find(x => x.id === id);
    if (!p) return;
    const cs = projectClaims(p), ids = new Set(cs.map(c => c.id));
    const linked = data.receipts.filter(r => ids.has(r.claimId));
    const paid = linked.reduce((n, r) => n + r.amount, 0);
    const unallocated = openingLeft(p);
    const invoiced = cs.filter(c => c.taxInvoiceNo).reduce((n, c) => n + (c.netBeforeVat || 0), 0);
    const post = cs.filter(c => c.taxInvoiceNo).reduce((n, c) => n + Math.max(0, cashReceived(c) - (c.receiptsIncludedAtIssue || 0)), 0);
    const balance = Math.max(0, invoiced - post - unallocated);
    const received = paid + unallocated;
    const alloc = data.purchases.flatMap(b => b.allocations.filter(a => a.bucket === 'Project' && a.projectId === p.id).map(a => ({ bill: b, line: a })));
    const cost = alloc.reduce((n, x) => n + x.line.net, 0);
    const income = cs.filter(c => c.taxInvoiceNo).reduce((n, c) => n + (c.certifiedAmount || 0), 0);

    document.getElementById('ledgerlyContent').innerHTML = `${heading(p.name + ' — Project review', `${p.client} &middot; ${p.clientType}`, 'New proforma', `LedgerlyApp.newProgressClaim('${p.id}')`)}
    <div class="ledgerly-stats">
      <div class="ledgerly-card"><div class="ledgerly-stathead">Project value</div><div class="value">${AED(p.contractValue)}</div><div class="trend">${cs.reduce((n, c) => n + c.progressPercent, 0)}% progress</div></div>
      <div class="ledgerly-card"><div class="ledgerly-stathead">Received &middot; excl. VAT</div><div class="value">${AED(received)}</div><div class="trend">${linked.length} bill receipts</div></div>
      <div class="ledgerly-card"><div class="ledgerly-stathead">Balance &middot; excl. VAT</div><div class="value">${AED(balance)}</div><div class="trend">Issued bill balance</div></div>
      <div class="ledgerly-card"><div class="ledgerly-stathead">Purchase bills</div><div class="value">${new Set(alloc.map(x => x.bill.id)).size}</div><div class="trend">Site cost ${AED(cost)}</div></div>
      <div class="ledgerly-card"><div class="ledgerly-stathead">VAT on issued bills</div><div class="value">${AED(cs.reduce((n, c) => n + (c.taxInvoiceNo ? c.vat || 0 : 0), 0))}</div></div>
      <div class="ledgerly-card"><div class="ledgerly-stathead">Profit estimate</div><div class="value">${AED(income - cost)}</div><div class="trend">Certified less cost</div></div>
    </div>
    <section class="ledgerly-card ledgerly-panel">
      <div class="ledgerly-panelhead"><h3>Progress bills</h3><button type="button" class="ledgerly-btn" onclick="LedgerlyApp.editProject('${p.id}')">Edit project</button></div>
      ${table(['Proforma / RAB', 'Issue date', 'Progress', 'Bill amount', 'Received', 'Balance', 'Retention', 'Tax inv no.', 'VAT', 'Total', 'Stage'], cs.map(c => `<tr><td>${c.proformaNo}<div class="ledgerly-smallmuted">${c.runningBillNo || ''}</div></td><td>${showDate(c.taxDate || c.date)}</td><td>${c.progressPercent}%</td><td class="num">${AED(c.taxInvoiceNo ? c.certifiedAmount : c.claimAmount)}</td><td class="num">${AED(c.taxInvoiceNo ? c.receiptsIncludedAtIssue || 0 : c.proformaReceived || 0)}</td><td class="num">${AED(c.taxInvoiceNo ? dueAmount(c) : Math.max(0, (c.claimAmount || 0) - (c.proformaReceived || 0)))}</td><td>${c.retentionRate || 0}% &middot; ${AED(c.retention || 0)}</td><td>${c.taxInvoiceNo || '—'}</td><td class="num">${AED(c.taxInvoiceNo ? c.vat || 0 : c.proformaVat || 0)}</td><td class="num">${AED(c.taxInvoiceNo ? c.netPayable : c.proformaTotal || 0)}</td><td>${badge(c.status)}</td></tr>`).join(''))}
    </section>
    <section class="ledgerly-card ledgerly-panel" style="margin-top:14px">
      <div class="ledgerly-panelhead"><h3>Payment receipts by bill</h3><span class="ledgerly-smallmuted">Excluding VAT</span></div>
      ${table(['Date', 'Proforma / tax invoice', 'Reference', 'Amount'], [...linked.map(r => { const c = cs.find(x => x.id === r.claimId); return `<tr><td>${showDate(r.date)}</td><td>${c?.proformaNo || ''} &middot; ${c?.taxInvoiceNo || c?.runningBillNo || ''}</td><td>${r.reference || '—'}</td><td class="num">${AED(r.amount)}</td></tr>`; }), ...(unallocated ? [`<tr><td>Opening balance</td><td>Not assigned to bill</td><td>Before Ledgerly</td><td class="num">${AED(unallocated)}</td></tr>`] : [])].join(''))}
    </section>
    <section class="ledgerly-card ledgerly-panel" style="margin-top:14px">
      <div class="ledgerly-panelhead"><h3>Purchase bills allocated to this project</h3><span class="ledgerly-smallmuted">${new Set(alloc.map(x => x.bill.id)).size} bills &middot; ${AED(cost)} before VAT</span></div>
      ${table(['Supplier bill no.', 'Shop / supplier', 'Date', 'Category', 'Description', 'Allocated net', 'VAT', 'Total'], alloc.map(x => `<tr><td>${x.bill.invoiceNo}</td><td>${x.bill.vendor}</td><td>${showDate(x.bill.date)}</td><td>${x.line.category}</td><td>${x.line.description || '—'}</td><td class="num">${AED(x.line.net)}</td><td class="num">${AED(x.line.vat)}</td><td class="num">${AED(x.line.net + x.line.vat)}</td></tr>`).join(''))}
    </section>`;
  }

  function progressBillsPage() {
    const rows = data.progressClaims.slice().reverse().map(c => {
      const p = data.projects.find(x => x.id === c.projectId) || {};
      const gross = c.taxInvoiceNo ? (c.certifiedAmount || 0) : c.claimAmount;
      const received = c.taxInvoiceNo ? (c.receiptsIncludedAtIssue || 0) : (c.proformaReceived || 0);
      const balance = Math.max(0, gross - received);
      const ret = c.retention || 0;
      const vat = c.taxInvoiceNo ? c.vat || 0 : c.proformaVat || 0;
      const total = c.taxInvoiceNo ? c.netPayable : c.proformaTotal;
      const next = c.status === 'Proforma submitted' ? 'Client review' : c.status === 'Certified' ? 'Issue tax invoice' : c.taxInvoiceNo && dueAmount(c) > 0 ? 'Record receipt' : 'View';
      return `<tr>
        <td><b>${c.proformaNo}</b><div class="ledgerly-smallmuted">${c.runningBillNo || '—'}</div></td>
        <td>${p.name || ''} &middot; ${p.site || ''}</td>
        <td>${showDate(c.taxDate || c.date)}</td>
        <td class="num">${AED(p.contractValue)}</td>
        <td>${c.progressPercent}%</td>
        <td class="num">${AED(gross)}</td>
        <td class="num">${AED(received)}</td>
        <td class="num">${AED(balance)}</td>
        <td class="num">${AED(ret)}</td>
        <td>${c.taxInvoiceNo || '—'}</td>
        <td class="num">${AED(vat)}</td>
        <td class="num"><b>${AED(total || 0)}</b></td>
        <td>${badge(c.status)}</td>
        <td><span class="ledgerly-actgroup">
          <button type="button" class="ledgerly-link" onclick="LedgerlyApp.editProgressClaim('${c.id}')">Edit</button>
          <button type="button" class="ledgerly-link danger" onclick="LedgerlyApp.deleteProgressClaim('${c.id}')">Delete</button>
          <button type="button" class="ledgerly-link" onclick="LedgerlyApp.printClaim('${c.id}')">Print</button>
          <button type="button" class="ledgerly-link" onclick="LedgerlyApp.claimAction('${c.id}')">${next}</button>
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
        <div class="ledgerly-field"><label>Project name</label><input name="name" required value="${p.name || ''}"></div>
        <div class="ledgerly-field"><label>Client / contracting company</label><input name="client" required value="${p.client || ''}"></div>
        <div class="ledgerly-field"><label>Client contact name</label><input name="clientContact" value="${p.clientContact || ''}"></div>
        <div class="ledgerly-field"><label>Work awarded by</label><select name="clientType"><option ${p.clientType === 'Main contractor' ? 'selected' : ''}>Main contractor</option><option ${p.clientType === 'Owner direct' ? 'selected' : ''}>Owner direct</option></select></div>
        <div class="ledgerly-field"><label>Site / location</label><input name="site" value="${p.site || ''}"></div>
        <div class="ledgerly-field"><label>Project value AED</label><input name="contractValue" type="number" step="0.01" value="${p.contractValue || 0}"></div>
        <div class="ledgerly-field"><label>Previously received (excl. VAT)</label><input name="openingReceived" type="number" step="0.01" value="${p.openingReceived || 0}"></div>
        <div class="ledgerly-field"><label>Client billing address</label><input name="clientAddress" value="${p.clientAddress || ''}"></div>
        <div class="ledgerly-field"><label>Client TRN</label><input name="clientTrn" value="${p.clientTrn || ''}"></div>
        <div class="ledgerly-field"><label>Retention applicable?</label><select name="retentionEnabled"><option value="true" ${p.retentionEnabled ? 'selected' : ''}>Yes</option><option value="false" ${!p.retentionEnabled ? 'selected' : ''}>No</option></select></div>
        <div class="ledgerly-field"><label>Retention rate (%)</label><input name="retentionRate" type="number" step="0.01" value="${p.retentionRate ?? 10}"></div>
        <div class="ledgerly-field"><label>Advance received AED</label><input name="advanceReceived" type="number" step="0.01" value="${p.advanceReceived || 0}"></div>
        <div class="ledgerly-field"><label>Advance recovery rate (%) &middot; 0 = N/A</label><input name="advanceRecoveryRate" type="number" step="0.01" value="${p.advanceRecoveryRate || 0}"></div>
        <div class="ledgerly-field"><label>VAT applicable?</label><select name="vatEnabled"><option value="true" ${p.vatEnabled !== false ? 'selected' : ''}>Yes</option><option value="false" ${p.vatEnabled === false ? 'selected' : ''}>No</option></select></div>
        <div class="ledgerly-field"><label>VAT rate (%)</label><input name="vatRate" type="number" step="0.01" value="${p.vatRate ?? 5}"></div>
      </div>
      <div class="ledgerly-dialogfoot">
        <button type="button" class="ledgerly-btn" onclick="LedgerlyApp.closeModal()">Cancel</button>
        <button type="submit" class="ledgerly-btn primary">${existing ? 'Save changes' : 'Save project'}</button>
      </div>`
    );
    document.getElementById('ledgerlyMform').onsubmit = e => {
      e.preventDefault();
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

  function newProgressClaim(projectId) {
    if (!data.projects.length) {
      alert('Add a project first before creating a proforma.');
      openProjectForm();
      return;
    }
    const num = data.progressClaims.length + 1;
    openModal(
      'New proforma / progress bill',
      'Enter the running bill amount and any payment already received.',
      `<div class="ledgerly-formgrid">
        <div class="ledgerly-field"><label>Project</label><select name="projectId">${data.projects.map(p => `<option value="${p.id}" ${p.id === projectId ? 'selected' : ''}>${p.name} &mdash; ${p.client}</option>`).join('')}</select></div>
        <div class="ledgerly-field"><label>Proforma number</label><input name="proformaNo" required value="PF-${String(num).padStart(3, '0')}"></div>
        <div class="ledgerly-field"><label>Running bill no. (RAB)</label><input name="runningBillNo" value="RAB-${String(num).padStart(2, '0')}"></div>
        <div class="ledgerly-field"><label>Issue date</label><input name="date" type="date" value="${iso(new Date())}"></div>
        <div class="ledgerly-field"><label>Progress (%)</label><input name="progressPercent" type="number" step="0.01" required value="10"></div>
        <div class="ledgerly-field"><label>Bill amount (excl. VAT) AED</label><input name="claimAmount" type="number" step="0.01" required></div>
        <div class="ledgerly-field"><label>Payment already received (excl. VAT)</label><input name="proformaReceived" type="number" step="0.01" value="0"></div>
        <div class="ledgerly-field"><label>Work summary</label><input name="description" value="Electrical installation progress works"></div>
      </div>
      <div class="ledgerly-dialogfoot">
        <button type="button" class="ledgerly-btn" onclick="LedgerlyApp.closeModal()">Cancel</button>
        <button type="submit" class="ledgerly-btn primary">Create proforma</button>
      </div>`
    );
    document.getElementById('ledgerlyMform').onsubmit = e => {
      e.preventDefault();
      const f = new FormData(e.target);
      const p = data.projects.find(x => x.id === f.get('projectId'));
      const amt = +f.get('claimAmount') || 0;
      const rec = +f.get('proformaReceived') || 0;
      const ret = p.retentionEnabled ? +(amt * (p.retentionRate || 0) / 100).toFixed(2) : 0;
      const adv = p.advanceRecoveryRate ? +(amt * (p.advanceRecoveryRate || 0) / 100).toFixed(2) : 0;
      const taxable = Math.max(0, amt - ret - adv);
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
    openModal(
      'Edit progress bill',
      'Update bill details or certified amounts.',
      `<div class="ledgerly-formgrid">
        <div class="ledgerly-field"><label>Proforma no.</label><input name="proformaNo" required value="${c.proformaNo || ''}"></div>
        <div class="ledgerly-field"><label>Running bill no.</label><input name="runningBillNo" value="${c.runningBillNo || ''}"></div>
        <div class="ledgerly-field"><label>Issue date</label><input name="date" type="date" value="${c.date || iso(new Date())}"></div>
        <div class="ledgerly-field"><label>Progress (%)</label><input name="progressPercent" type="number" step="0.01" value="${c.progressPercent || 0}"></div>
        <div class="ledgerly-field"><label>Bill amount (excl. VAT)</label><input name="claimAmount" type="number" step="0.01" value="${c.claimAmount || 0}"></div>
        <div class="ledgerly-field"><label>Payment received (excl. VAT)</label><input name="proformaReceived" type="number" step="0.01" value="${c.proformaReceived || 0}"></div>
        <div class="ledgerly-field"><label>Work summary</label><input name="description" value="${c.description || ''}"></div>
      </div>
      <div class="ledgerly-dialogfoot">
        <button type="button" class="ledgerly-btn" onclick="LedgerlyApp.closeModal()">Cancel</button>
        <button type="submit" class="ledgerly-btn primary">Save changes</button>
      </div>`
    );
    document.getElementById('ledgerlyMform').onsubmit = e => {
      e.preventDefault();
      const f = new FormData(e.target);
      c.proformaNo = f.get('proformaNo');
      c.runningBillNo = f.get('runningBillNo');
      c.date = f.get('date');
      c.progressPercent = +f.get('progressPercent') || 0;
      c.claimAmount = +f.get('claimAmount') || 0;
      c.proformaReceived = +f.get('proformaReceived') || 0;
      c.description = f.get('description');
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
      const ret = p.retentionEnabled ? +(cert * (p.retentionRate || 0) / 100).toFixed(2) : 0;
      const adv = p.advanceRecoveryRate ? +(cert * (p.advanceRecoveryRate || 0) / 100).toFixed(2) : 0;
      const netBeforeVat = Math.max(0, cert - ret - adv);
      const vat = p.vatEnabled !== false ? +(netBeforeVat * ((p.vatRate ?? data.taxRate) / 100)).toFixed(2) : 0;
      const invNo = 'INV-' + String(data.progressClaims.filter(x => x.taxInvoiceNo).length + 1).padStart(4, '0');
      openModal(
        'Issue Tax Invoice',
        'Confirm tax invoice number and date.',
        `<div class="ledgerly-formgrid">
          <div class="ledgerly-field"><label>Tax Invoice No.</label><input name="taxInvoiceNo" required value="${invNo}"></div>
          <div class="ledgerly-field"><label>Invoice Date</label><input name="taxDate" type="date" value="${iso(new Date())}"></div>
          <div class="ledgerly-field"><label>Net Before VAT AED</label><input readonly value="${netBeforeVat}"></div>
          <div class="ledgerly-field"><label>VAT (${p.vatRate ?? data.taxRate}%) AED</label><input readonly value="${vat}"></div>
        </div>
        <div class="ledgerly-dialogfoot">
          <button type="button" class="ledgerly-btn" onclick="LedgerlyApp.closeModal()">Cancel</button>
          <button type="submit" class="ledgerly-btn primary">Issue Tax Invoice</button>
        </div>`
      );
      document.getElementById('ledgerlyMform').onsubmit = e => {
        e.preventDefault();
        const f = new FormData(e.target);
        c.taxInvoiceNo = f.get('taxInvoiceNo');
        c.taxDate = f.get('taxDate');
        c.retention = ret;
        c.advanceRecovery = adv;
        c.netBeforeVat = netBeforeVat;
        c.vat = vat;
        c.netPayable = +(netBeforeVat + vat).toFixed(2);
        c.receiptsIncludedAtIssue = c.proformaReceived || 0;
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

  function printClaim(id) {
    const c = data.progressClaims.find(x => x.id === id);
    if (!c) return;
    const p = data.projects.find(x => x.id === c.projectId) || {};
    const org = data.company || seed.company;
    const isTax = Boolean(c.taxInvoiceNo);
    const title = isTax ? 'TAX INVOICE' : 'PROFORMA RUNNING BILL';
    const docNo = isTax ? c.taxInvoiceNo : c.proformaNo;
    const gross = isTax ? (c.certifiedAmount || c.claimAmount) : c.claimAmount;
    const vat = isTax ? (c.vat || 0) : (c.proformaVat || 0);
    const total = isTax ? (c.netPayable || 0) : (c.proformaTotal || 0);

    const w = window.open('', '_blank', 'width=860,height=900');
    if (!w) { alert('Please allow pop-ups to print the invoice.'); return; }
    w.document.write(`<!doctype html><html><head><title>${title} - ${docNo}</title>
      <style>
        body{font-family:system-ui,-apple-system,sans-serif;color:#111827;padding:36px;max-width:780px;margin:0 auto;}
        .hdr{display:flex;justify-content:space-between;border-bottom:2px solid #b8860b;padding-bottom:16px;margin-bottom:24px;}
        .co{font-size:20px;font-weight:800;color:#070e1e;}
        .meta{font-size:12px;color:#4b5563;margin-top:4px;line-height:1.5;}
        .doc{text-align:right;}
        .doc h2{margin:0;color:#b8860b;font-size:22px;}
        table{width:100%;border-collapse:collapse;margin-top:20px;}
        th,td{border:1px solid #e5e7eb;padding:10px 12px;text-align:left;font-size:13px;}
        th{background:#f9fafb;font-weight:700;}
        .num{text-align:right;font-variant-numeric:tabular-nums;}
        .tot{font-weight:800;background:#fefce8;}
        @media print{button{display:none;}}
      </style></head><body>
      <div class="hdr">
        <div>
          <div class="co">${org.name}</div>
          <div class="meta">${org.address || ''}<br>${org.phone || ''} &middot; ${org.email || ''}${org.trn ? '<br>TRN: ' + org.trn : ''}</div>
        </div>
        <div class="doc">
          <h2>${title}</h2>
          <div class="meta"><b>No:</b> ${docNo}<br><b>Date:</b> ${showDate(c.taxDate || c.date)}<br><b>RAB:</b> ${c.runningBillNo || '—'}</div>
        </div>
      </div>
      <div><b>Bill To:</b> ${p.client || '—'} (${p.name || ''} &mdash; ${p.site || ''}) ${p.clientTrn ? '&middot; TRN: ' + p.clientTrn : ''}</div>
      <table>
        <thead><tr><th>Description</th><th class="num">Progress</th><th class="num">Amount (AED)</th></tr></thead>
        <tbody>
          <tr><td>${c.description || 'Electrical MEP Progress Works'}</td><td class="num">${c.progressPercent}%</td><td class="num">${AED(gross)}</td></tr>
          ${c.retention ? `<tr><td>Less: Retention (${c.retentionRate || 0}%)</td><td class="num">—</td><td class="num">-${AED(c.retention)}</td></tr>` : ''}
          ${c.advanceRecovery ? `<tr><td>Less: Advance Recovery</td><td class="num">—</td><td class="num">-${AED(c.advanceRecovery)}</td></tr>` : ''}
          <tr><td>VAT (${p.vatRate ?? data.taxRate}%)</td><td class="num">—</td><td class="num">${AED(vat)}</td></tr>
          <tr class="tot"><td colspan="2">Net Payable Total</td><td class="num">${AED(total)}</td></tr>
        </tbody>
      </table>
      <div style="margin-top:28px;text-align:right;"><button onclick="window.print()" style="padding:8px 18px;background:#070e1e;color:#fff;border:0;border-radius:6px;cursor:pointer;">Print / Save PDF</button></div>
      </body></html>`);
    w.document.close();
  }

  function purchasePage() {
    const rows = data.purchases.slice().reverse().map(b => `<tr>
      <td><b>${b.invoiceNo}</b></td>
      <td>${b.vendor}</td>
      <td>${showDate(b.date)}</td>
      <td>${b.allocations.map(a => `${a.category} (${a.bucket === 'Project' ? (data.projects.find(p => p.id === a.projectId)?.name || 'Project') : 'Overhead'})`).join(', ')}</td>
      <td class="num">${AED(b.net)}</td>
      <td class="num">${AED(b.vat)}</td>
      <td class="num"><b>${AED(b.net + b.vat)}</b></td>
      <td><button type="button" class="ledgerly-link danger" onclick="LedgerlyApp.deletePurchase('${b.id}')">Delete</button></td>
    </tr>`).join('');

    return `${heading('Purchase bills & costs', 'Record supplier invoices and allocate costs to projects or general overhead.', 'New purchase bill', 'LedgerlyApp.newPurchase()')}
    <section class="ledgerly-card ledgerly-panel">${table(['Supplier bill no.', 'Supplier', 'Date', 'Allocation', 'Net AED', 'VAT AED', 'Total AED', 'Actions'], rows)}</section>`;
  }

  function newPurchase() {
    openModal(
      'New purchase bill',
      'Log a supplier invoice or site expense.',
      `<div class="ledgerly-formgrid">
        <div class="ledgerly-field"><label>Supplier / shop name</label><input name="vendor" required placeholder="e.g. Ducab / ABB"></div>
        <div class="ledgerly-field"><label>Supplier bill no.</label><input name="invoiceNo" required placeholder="e.g. SUP-1042"></div>
        <div class="ledgerly-field"><label>Date</label><input name="date" type="date" value="${iso(new Date())}"></div>
        <div class="ledgerly-field"><label>Category</label><select name="category">${data.expenseCategories.map(c => `<option>${c}</option>`).join('')}</select></div>
        <div class="ledgerly-field"><label>Allocate to</label><select name="projectId"><option value="">General Overhead</option>${data.projects.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}</select></div>
        <div class="ledgerly-field"><label>Net amount (excl. VAT) AED</label><input name="net" type="number" step="0.01" required></div>
        <div class="ledgerly-field"><label>VAT amount AED</label><input name="vat" type="number" step="0.01" value="0"></div>
        <div class="ledgerly-field"><label>Description</label><input name="description" placeholder="Cables, switchgear, consumables..."></div>
      </div>
      <div class="ledgerly-dialogfoot">
        <button type="button" class="ledgerly-btn" onclick="LedgerlyApp.closeModal()">Cancel</button>
        <button type="submit" class="ledgerly-btn primary">Save purchase bill</button>
      </div>`
    );
    document.getElementById('ledgerlyMform').onsubmit = e => {
      e.preventDefault();
      const f = new FormData(e.target);
      const pid = f.get('projectId');
      const net = +f.get('net') || 0;
      const vat = +f.get('vat') || 0;
      data.purchases.push({
        id: 'b_' + Date.now(),
        vendor: f.get('vendor'),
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
      });
      save(); closeModal(); render();
    };
  }

  function deletePurchase(id) {
    if (!confirm('Delete this purchase bill?')) return;
    data.purchases = data.purchases.filter(b => b.id !== id);
    save(); render();
  }

  function vatSummary() {
    const outVat = data.progressClaims.filter(c => c.taxInvoiceNo).reduce((n, c) => n + (c.vat || 0), 0);
    const inVat = data.purchases.reduce((n, b) => n + (b.vat || 0), 0);
    const netVat = outVat - inVat;
    return `${heading('VAT summary', 'UAE 5% VAT collected on tax invoices vs. input VAT on purchases.')}
    <div class="ledgerly-stats">
      <div class="ledgerly-card"><div class="ledgerly-stathead">Output VAT (Sales)</div><div class="value">${AED(outVat)}</div><div class="trend">On issued tax invoices</div></div>
      <div class="ledgerly-card"><div class="ledgerly-stathead">Input VAT (Purchases)</div><div class="value">${AED(inVat)}</div><div class="trend">Recoverable on bills</div></div>
      <div class="ledgerly-card"><div class="ledgerly-stathead">Net VAT Payable</div><div class="value">${AED(netVat)}</div><div class="trend">${netVat >= 0 ? 'Due to FTA' : 'Refundable'}</div></div>
    </div>`;
  }

  function openCompany() {
    const c = data.company || seed.company;
    document.getElementById('ledgerlyContent').innerHTML = `${heading('Company & print setup', 'Company details printed on proformas and tax invoices.')}
    <section class="ledgerly-card ledgerly-panel">
      <form id="ledgerlyCompanyForm" class="ledgerly-formgrid">
        <div class="ledgerly-field"><label>Company name</label><input name="name" required value="${c.name || ''}"></div>
        <div class="ledgerly-field"><label>UAE TRN</label><input name="trn" value="${c.trn || ''}" placeholder="15-digit Tax Registration Number"></div>
        <div class="ledgerly-field"><label>Contact person</label><input name="contactName" value="${c.contactName || ''}"></div>
        <div class="ledgerly-field"><label>Phone</label><input name="phone" value="${c.phone || ''}"></div>
        <div class="ledgerly-field"><label>Email</label><input name="email" value="${c.email || ''}"></div>
        <div class="ledgerly-field"><label>Address</label><input name="address" value="${c.address || ''}"></div>
        <div class="ledgerly-field"><label>Date format</label><select name="dateFormat"><option ${c.dateFormat === 'DD/MM/YYYY' ? 'selected' : ''}>DD/MM/YYYY</option><option ${c.dateFormat === 'MM/DD/YYYY' ? 'selected' : ''}>MM/DD/YYYY</option><option ${c.dateFormat === 'YYYY-MM-DD' ? 'selected' : ''}>YYYY-MM-DD</option></select></div>
        <div style="grid-column:1/-1;display:flex;justify-content:flex-end;margin-top:6px;">
          <button type="submit" class="ledgerly-btn primary">Save company profile</button>
        </div>
      </form>
    </section>`;
    document.getElementById('ledgerlyCompanyForm').onsubmit = e => {
      e.preventDefault();
      data.company = { ...data.company, ...Object.fromEntries(new FormData(e.target)) };
      save(); render(); alert('Company profile saved.');
    };
  }

  function render() {
    const nav = document.getElementById('ledgerlyNav');
    const content = document.getElementById('ledgerlyContent');
    const crumb = document.getElementById('ledgerlyCrumb');
    if (!nav || !content) return;

    nav.querySelectorAll('button[data-page]').forEach(b => b.classList.toggle('active', b.dataset.page === page));
    if (crumb) crumb.innerHTML = `Project billing / <b>${page}</b>`;
    const sideOrg = document.getElementById('ledgerlySideOrgName');
    if (sideOrg && data.company?.name) sideOrg.textContent = data.company.name;

    if (page === 'Company') { openCompany(); return; }
    content.innerHTML =
      page === 'Overview' ? homeProgress() :
      page === 'Projects' ? projectsPage() :
      page === 'Progress bills' ? progressBillsPage() :
      page === 'Purchases' ? purchasePage() :
      page === 'VAT Summary' ? vatSummary() : homeProgress();
  }

  function go(p) {
    page = p;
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
  }

  function initBillingModule() {
    const nav = document.getElementById('ledgerlyNav');
    if (nav && !nav.dataset.bound) {
      nav.dataset.bound = '1';
      nav.addEventListener('click', e => {
        const b = e.target.closest('button[data-page]');
        if (b) { page = b.dataset.page; render(); }
      });
    }
    const modal = document.getElementById('ledgerlyModal');
    if (modal && !modal.dataset.bound) {
      modal.dataset.bound = '1';
      modal.addEventListener('click', e => {
        if (e.target.id === 'ledgerlyModal') closeModal();
      });
    }

    const firestore = getDb();
    if (firestore && !window._ledgerlyCloudListening) {
      window._ledgerlyCloudListening = true;
      firestore.collection('billing_ledger').doc('main_ledger').onSnapshot(doc => {
        if (doc.exists) {
          const cloud = doc.data();
          data.projects = cloud.projects || [];
          data.progressClaims = cloud.progressClaims || [];
          data.receipts = cloud.receipts || [];
          data.purchases = cloud.purchases || [];
          data.vendors = cloud.vendors || [];
          if (cloud.expenseCategories) data.expenseCategories = cloud.expenseCategories;
          if (cloud.company) data.company = { ...seed.company, ...cloud.company };
          try {
            localStorage.setItem('ledgerlyData', JSON.stringify(data));
          } catch (e) {}
          render();
        } else if (data.projects.length || data.progressClaims.length || data.purchases.length) {
          save();
        }
      }, err => console.warn('Billing cloud listener notice:', err));
    }

    render();
  }

  if (typeof window !== 'undefined') {
    window.LedgerlyApp = {
      init: initBillingModule,
      go,
      render,
      exportData,
      openProjectForm,
      editProject,
      projectLedger,
      newProgressClaim,
      editProgressClaim,
      deleteProgressClaim,
      claimAction,
      printClaim,
      newPurchase,
      deletePurchase,
      closeModal,
      toggleFullscreen
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initBillingModule };
  }
})();
