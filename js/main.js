import { initNavigation } from './navigation.js';
import { initAnimations } from './animations.js';

const HERO_STACKS = {
  web: {
    label: 'Web Application Layer',
    nodes: ['Next.js (TypeScript)', 'Laravel (PHP)', 'Vue.js', 'CodeIgniter 3', 'Tailwind CSS', 'ApexCharts & Recharts'],
  },
  mobile: {
    label: 'Mobile Application Layer',
    nodes: ['Flutter', 'Dart', 'React Native', 'REST API Sync', 'Barcode / AWB Scan', 'Android Testing'],
  },
  data: {
    label: 'Database, API & Tooling',
    nodes: ['MySQL (CDM/PDM)', 'Prisma ORM', 'SQL Triggers & Views', 'Postman', 'Git / GitHub', 'Figma'],
  },
};

const STOCKFLOW_VIEWS = {
  overview: {
    title: 'Inventory Cash & Movement Overview',
    html: `
      <div class="sf-kpis">
        <div class="sf-kpi">
          <div class="sf-kpi__label">Total SKU Aktif</div>
          <div class="sf-kpi__val">248 Items</div>
        </div>
        <div class="sf-kpi">
          <div class="sf-kpi__label">Stok Masuk (Bulan Ini)</div>
          <div class="sf-kpi__val">+1,420</div>
        </div>
        <div class="sf-kpi">
          <div class="sf-kpi__label">Stok Minimum Alert</div>
          <div class="sf-kpi__val">6 SKU</div>
        </div>
      </div>
      <div class="sf-chart-box">
        <div class="sf-chart-head">
          <span>Stock Movement (Recharts Visualization Concept)</span>
          <span class="sf-role-pill" id="sf-role-badge">Role: Admin</span>
        </div>
        <svg viewBox="0 0 360 98" width="100%" height="96" role="img" aria-label="Ilustrasi grafik pergerakan stok bulanan">
          <line x1="20" y1="80" x2="346" y2="80" stroke="#E2E8F0" stroke-width="1"/>
          <line x1="20" y1="50" x2="346" y2="50" stroke="#E2E8F0" stroke-dasharray="3 3" stroke-width="1"/>
          <line x1="20" y1="20" x2="346" y2="20" stroke="#E2E8F0" stroke-dasharray="3 3" stroke-width="1"/>
          <rect x="34" y="34" width="22" height="46" rx="4" fill="#2563EB"/>
          <rect x="60" y="52" width="22" height="28" rx="4" fill="#93C5FD"/>
          <rect x="104" y="24" width="22" height="56" rx="4" fill="#2563EB"/>
          <rect x="130" y="42" width="22" height="38" rx="4" fill="#93C5FD"/>
          <rect x="174" y="16" width="22" height="64" rx="4" fill="#2563EB"/>
          <rect x="200" y="38" width="22" height="42" rx="4" fill="#93C5FD"/>
          <rect x="244" y="28" width="22" height="52" rx="4" fill="#2563EB"/>
          <rect x="270" y="46" width="22" height="34" rx="4" fill="#93C5FD"/>
          <rect x="314" y="20" width="22" height="60" rx="4" fill="#17243A"/>
        </svg>
      </div>
    `,
  },
  products: {
    title: 'Produk, Kategori & Supplier (MySQL + Prisma ORM)',
    html: `
      <table class="sf-table">
        <thead>
          <tr>
            <th>Produk</th>
            <th>Supplier</th>
            <th>Stok</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Scanner Barcode USB</td>
            <td>PT Karya Tech</td>
            <td>42 unit</td>
            <td><span class="status-pill status-pill--ok">Aman</span></td>
          </tr>
          <tr>
            <td>Label Thermal 100x150</td>
            <td>CV Prima Media</td>
            <td>9 roll</td>
            <td><span class="status-pill status-pill--warn">Menipis</span></td>
          </tr>
          <tr>
            <td>Kardus Packing M</td>
            <td>Mitra Kemasan</td>
            <td>185 pcs</td>
            <td><span class="status-pill status-pill--ok">Aman</span></td>
          </tr>
        </tbody>
      </table>
    `,
  },
  activity: {
    title: 'Riwayat Aktivitas & Ekspor Laporan CSV',
    html: `
      <table class="sf-table">
        <thead>
          <tr>
            <th>Aktivitas</th>
            <th>User (RBAC)</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Restock +50 Label Thermal</td>
            <td>Staff Gudang</td>
            <td><span class="status-pill status-pill--info">Stock In</span></td>
          </tr>
          <tr>
            <td>Update Data Supplier</td>
            <td>Admin</td>
            <td><span class="status-pill status-pill--ok">Verified</span></td>
          </tr>
          <tr>
            <td>Export Laporan Bulanan.csv</td>
            <td>Admin</td>
            <td><span class="status-pill status-pill--info">CSV Ready</span></td>
          </tr>
        </tbody>
      </table>
    `,
  },
};

const COURIER_VIEWS = {
  dashboard: {
    title: 'Courier Ops',
    badge: 'PKL App',
    html: `
      <div class="phone-card">
        <div class="phone-card__title">Ringkasan Pengiriman Hari Ini</div>
        <div class="phone-card__meta">24 Paket Aktif · 18 Terkirim · 6 On Delivery</div>
      </div>
      <div class="phone-card">
        <div class="phone-card__title">Rute Pengiriman Aktif</div>
        <div class="phone-card__meta">Sinkronisasi REST API: Connected</div>
      </div>
      <div class="phone-card">
        <div class="phone-card__title">Master Data Kurir & Area</div>
        <div class="phone-card__meta">Data rute dan hub tujuan tervalidasi</div>
      </div>
    `,
  },
  manifest: {
    title: 'Manifest Rute',
    badge: '6 Paket',
    html: `
      <div class="phone-card">
        <div class="phone-card__title">AWB #GCA-202511-084</div>
        <div class="phone-card__meta">Status: Out for Delivery · Rute BKS-02</div>
      </div>
      <div class="phone-card">
        <div class="phone-card__title">AWB #GCA-202511-091</div>
        <div class="phone-card__meta">Status: Picked Up · Prioritas Reguler</div>
      </div>
      <div class="phone-card">
        <div class="phone-card__title">AWB #GCA-202511-103</div>
        <div class="phone-card__meta">Status: Delivered · POD Tersimpan</div>
      </div>
    `,
  },
  pod: {
    title: 'Proof of Delivery',
    badge: 'Photo + Sign',
    html: `
      <div class="phone-card">
        <div class="phone-card__title">AWB #GCA-202511-103</div>
        <div class="phone-card__meta">Penerima: Resepsionis Kantor · Terverifikasi</div>
      </div>
      <div class="phone-card">
        <div class="phone-card__title">Lampiran Foto Paket</div>
        <div class="phone-card__meta">Terunggah ke backend via REST API</div>
      </div>
      <div class="phone-card">
        <div class="phone-card__title">Tanda Tangan Digital</div>
        <div class="phone-card__meta">Canvas signature tersimpan untuk arsip POD</div>
      </div>
    `,
  },
  scan: {
    title: 'AWB Scanner',
    badge: 'Camera Ready',
    html: `
      <div class="awb-scanner">
        <div class="phone-card__title">Pindai Barcode / Nomor Resi</div>
        <div class="barcode-lines" aria-hidden="true"></div>
        <div class="phone-card__meta">Arahkan kamera ke label AWB untuk input & pelacakan otomatis</div>
      </div>
      <div class="phone-card">
        <div class="phone-card__title">Hasil Scan Terakhir</div>
        <div class="phone-card__meta">GCA-202511-084 · Status: Valid di Manifest</div>
      </div>
    `,
  },
};

const ELECTRICITY_VIEWS = {
  billing: `
    <div class="sf-kpis">
      <div class="sf-kpi">
        <div class="sf-kpi__label">Pelanggan Terdaftar</div>
        <div class="sf-kpi__val">128</div>
      </div>
      <div class="sf-kpi">
        <div class="sf-kpi__label">Tagihan Otomatis</div>
        <div class="sf-kpi__val">kWh × Tarif</div>
      </div>
      <div class="sf-kpi">
        <div class="sf-kpi__label">Verifikasi Admin</div>
        <div class="sf-kpi__val">Lunas / Pending</div>
      </div>
    </div>
    <table class="sf-table">
      <thead>
        <tr>
          <th>ID Pelanggan</th>
          <th>Pemakaian</th>
          <th>Total Tagihan</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>PLN-1042 (900 VA)</td>
          <td>145 kWh</td>
          <td>Rp 196.040</td>
          <td><span class="status-pill status-pill--ok">Terverifikasi</span></td>
        </tr>
        <tr>
          <td>PLN-1087 (1300 VA)</td>
          <td>210 kWh</td>
          <td>Rp 303.400</td>
          <td><span class="status-pill status-pill--warn">Menunggu Bayar</span></td>
        </tr>
      </tbody>
    </table>
  `,
  schema: `
    <div class="sf-chart-head" style="margin-bottom: 10px;">
      <span>7-Table Relational Database (CDM -> PDM)</span>
      <span class="sf-role-pill">SQL Triggers & Views</span>
    </div>
    <div class="schema-grid">
      <div class="schema-node"><strong>user</strong><span>Admin & Petugas</span></div>
      <div class="schema-node"><strong>level</strong><span>Hak Akses RBAC</span></div>
      <div class="schema-node"><strong>tarif</strong><span>Daya & Tarif/kWh</span></div>
      <div class="schema-node"><strong>pelanggan</strong><span>FK id_tarif</span></div>
      <div class="schema-node"><strong>penggunaan</strong><span>Meter Awal/Akhir</span></div>
      <div class="schema-node"><strong>tagihan</strong><span>Auto via Trigger</span></div>
      <div class="schema-node"><strong>pembayaran</strong><span>Verifikasi & Struk</span></div>
      <div class="schema-node"><strong>v_laporan</strong><span>SQL View</span></div>
      <div class="schema-node"><strong>sp_bayar</strong><span>Stored Procedure</span></div>
    </div>
  `,
};

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(showToast._timer);
  showToast._timer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2400);
}

function initHeroTabs() {
  const tabs = Array.from(document.querySelectorAll('[data-hero-tab]'));
  const labelEl = document.getElementById('hero-stack-label');
  const nodesEl = document.getElementById('hero-stack-nodes');

  if (!tabs.length || !labelEl || !nodesEl) return;

  const render = (key) => {
    const stack = HERO_STACKS[key];
    if (!stack) return;
    labelEl.textContent = stack.label;
    nodesEl.innerHTML = stack.nodes
      .map((item) => `<span class="arch-node">${item}</span>`)
      .join('');
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      render(tab.getAttribute('data-hero-tab'));
    });
  });

  render('web');
}

function initProjectMockups() {
  // StockFlow tabs + Role switcher
  const sfTabs = Array.from(document.querySelectorAll('[data-sf-tab]'));
  const sfBody = document.getElementById('stockflow-mockup-body');
  const sfRoleBtn = document.getElementById('sf-role-toggle');
  let sfRole = 'Admin';

  if (sfTabs.length && sfBody) {
    const renderStockflow = (key) => {
      const view = STOCKFLOW_VIEWS[key];
      if (!view) return;
      sfBody.innerHTML = view.html;
      const badge = document.getElementById('sf-role-badge');
      if (badge) badge.textContent = `Role: ${sfRole}`;
    };

    sfTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        sfTabs.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderStockflow(btn.getAttribute('data-sf-tab'));
      });
    });

    if (sfRoleBtn) {
      sfRoleBtn.addEventListener('click', () => {
        sfRole = sfRole === 'Admin' ? 'Staff Gudang' : 'Admin';
        sfRoleBtn.textContent = `Switch Role: ${sfRole}`;
        const badge = document.getElementById('sf-role-badge');
        if (badge) badge.textContent = `Role: ${sfRole}`;
      });
    }

    renderStockflow('overview');
  }

  // Courier phone tabs
  const courierBtns = Array.from(document.querySelectorAll('[data-courier-tab]'));
  const courierTitle = document.getElementById('courier-app-title');
  const courierBadge = document.getElementById('courier-app-badge');
  const courierContent = document.getElementById('courier-app-content');

  if (courierBtns.length && courierContent) {
    const renderCourier = (key) => {
      const view = COURIER_VIEWS[key];
      if (!view) return;
      if (courierTitle) courierTitle.textContent = view.title;
      if (courierBadge) courierBadge.textContent = view.badge;
      courierContent.innerHTML = view.html;
    };

    courierBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        courierBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderCourier(btn.getAttribute('data-courier-tab'));
      });
    });

    renderCourier('dashboard');
  }

  // Electricity system tabs
  const elTabs = Array.from(document.querySelectorAll('[data-el-tab]'));
  const elBody = document.getElementById('electricity-mockup-body');

  if (elTabs.length && elBody) {
    const renderElectricity = (key) => {
      if (ELECTRICITY_VIEWS[key]) {
        elBody.innerHTML = ELECTRICITY_VIEWS[key];
      }
    };

    elTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        elTabs.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderElectricity(btn.getAttribute('data-el-tab'));
      });
    });

    renderElectricity('billing');
  }
}

function initFilters() {
  // Project Filter
  const projectBtns = Array.from(document.querySelectorAll('[data-project-filter]'));
  const projectBlocks = Array.from(document.querySelectorAll('[data-project-category]'));

  projectBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-project-filter');
      projectBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      projectBlocks.forEach((block) => {
        const cats = (block.getAttribute('data-project-category') || '').split(' ');
        const match = filter === 'all' || cats.includes(filter);
        block.classList.toggle('is-hidden', !match);
      });
    });
  });

  // Skills Category Filter
  const skillBtns = Array.from(document.querySelectorAll('[data-skill-filter]'));
  const skillGroups = Array.from(document.querySelectorAll('[data-skill-group]'));

  skillBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-skill-filter');
      skillBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      skillGroups.forEach((group) => {
        const key = group.getAttribute('data-skill-group');
        group.classList.toggle('is-hidden', filter !== 'all' && key !== filter);
      });
    });
  });

  // Certificates Year Filter
  const certBtns = Array.from(document.querySelectorAll('[data-cert-filter]'));
  const certRows = Array.from(document.querySelectorAll('[data-cert-year]'));
  const certCountEl = document.getElementById('cert-visible-count');

  certBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-cert-filter');
      certBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      let visible = 0;
      certRows.forEach((row) => {
        const year = row.getAttribute('data-cert-year');
        const match = filter === 'all' || year === filter;
        row.classList.toggle('is-hidden', !match);
        if (match) visible += 1;
      });

      if (certCountEl) {
        certCountEl.textContent = `Menampilkan ${visible} dari ${certRows.length} sertifikasi & pelatihan`;
      }
    });
  });
}

function initCopyButtons() {
  const copyBtns = Array.from(document.querySelectorAll('[data-copy]'));
  copyBtns.forEach((btn) => {
    const copyValue = async () => {
      const value = btn.getAttribute('data-copy');
      const label = btn.getAttribute('data-copy-label') || 'Teks';
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        showToast(`${label} berhasil disalin: ${value}`);
      } catch {
        showToast(`${label}: ${value}`);
      }
    };

    btn.addEventListener('click', () => {
      const selectedText = window.getSelection ? window.getSelection().toString().trim() : '';
      if (selectedText) return;
      copyValue();
    });

    if (btn.tagName !== 'BUTTON') {
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          copyValue();
        }
      });
    }
  });
}

function initSkillLogoFallbacks() {
  const logos = Array.from(document.querySelectorAll('.skill-tile__logo'));
  logos.forEach((img) => {
    img.addEventListener('error', () => {
      const fallback = document.createElement('span');
      fallback.textContent = img.alt.slice(0, 3).toUpperCase();
      fallback.style.fontFamily = 'var(--font-mono)';
      fallback.style.fontWeight = '700';
      fallback.style.color = 'var(--navy)';
      img.replaceWith(fallback);
    });
  });
}

function initDownloadFeedback() {
  const cvLinks = Array.from(document.querySelectorAll('[data-download-cv]'));
  cvLinks.forEach((link) => {
    link.addEventListener('click', () => {
      showToast('Mengunduh CV_Muhammad_Hanif.pdf...');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initAnimations();
  initHeroTabs();
  initProjectMockups();
  initFilters();
  initCopyButtons();
  initDownloadFeedback();
  initSkillLogoFallbacks();
});
