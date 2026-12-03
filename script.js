/**
 * Construction & Solution (C&S) — Interactive Catalog, Navigation & RFQ Builder
 */

const CATALOG_DATA = {
  electrical: {
    label: 'Electrical Equipment & Solutions',
    divisionOption: 'Electrical & T&D (up to 33kV)',
    capability:
      'Supply, installation, testing and maintenance of LT/HT panels, switchgear, protection and cabling, up to 33kV.',
    items: [
      {
        title: 'Power Transmission & Distribution',
        applications: '11kV and 33kV overhead line construction, sub-station erection',
        scope: 'Transformer installation, Panels & Switchgears',
      },
      {
        title: 'LT / HT Panels & Distribution Boards',
        applications: 'Power distribution, MCC/PCC, plant utilities and process areas',
        scope: 'Design support, supply, modification, testing and site support',
      },
      {
        title: 'MCB / MCCB / ACB / VCB',
        applications: 'Protection and switching of electrical systems',
        scope: 'Selection, supply and replacement support',
      },
      {
        title: 'Contactors, Relays & Protection Devices',
        applications: 'Motor starters, control circuits and protection',
        scope: 'Industrial make-to-specification supply',
      },
      {
        title: 'Cables, Glands & Cable Accessories',
        applications: 'Power, control and instrumentation cabling',
        scope: 'Supply, accessories and installation support',
      },
      {
        title: 'Transformers & Power Quality Equipment',
        applications: 'Power conversion and plant distribution',
        scope: 'Supply coordination and technical support',
      },
      {
        title: 'Industrial Lighting & Accessories',
        applications: 'Plant, workshop and outdoor illumination',
        scope: 'Industrial fixtures, emergency lighting and accessories',
      },
      {
        title: 'Earthing & Lightning Protection',
        applications: 'Personnel and equipment protection',
        scope: 'Materials, installation and testing support',
      },
      {
        title: 'Electrical Tools & Consumables',
        applications: 'Maintenance and project execution',
        scope: 'Industrial consumables and maintenance items',
      },
    ],
  },

  automation: {
    label: 'Automation Equipment & Solutions',
    divisionOption: 'Industrial Automation (PLC/SCADA)',
    capability:
      'PLC, HMI, SCADA and drive supply, backed by panel building, programming, commissioning and breakdown support.',
    items: [
      {
        title: 'PLC Systems',
        applications: 'Machine and process control',
        scope: 'PLC hardware, I/O, processors, communication modules and engineering support',
      },
      {
        title: 'HMI / Operator Panels',
        applications: 'Local machine and process visualization',
        scope: 'Panel PCs, HMIs, graphics, alarm and recipe support',
      },
      {
        title: 'SCADA Systems',
        applications: 'Plant-wide monitoring, historian and reporting',
        scope: 'SCADA software, system configuration, backup and restoration support',
      },
      {
        title: 'VFD / AC Drives & Soft Starters',
        applications: 'Motor speed and starting control',
        scope: 'Selection, parameterization, commissioning and troubleshooting',
      },
      {
        title: 'Industrial Ethernet / Control Networks',
        applications: 'PLC, SCADA, I/O and intelligent-device communication',
        scope: 'Network architecture, switches, media and troubleshooting',
      },
      {
        title: 'Remote I/O & Distributed Control',
        applications: 'Field signal acquisition and remote control',
        scope: 'I/O modules, adapters, marshalling and configuration support',
      },
      {
        title: 'Instrumentation & Process Devices',
        applications: 'Measurement and process feedback',
        scope: 'Transmitters, switches, meters and signal-conditioning equipment',
      },
      {
        title: 'Automation Panels',
        applications: 'Integrated control and interface systems',
        scope: 'Panel building, wiring, FAT support and site commissioning',
      },
    ],
  },

  mechanical: {
    label: 'Mechanical Equipment & Solutions',
    divisionOption: 'Mechanical & Fabrication',
    capability:
      'Pumps, valves, motors and gearboxes supplied with installation, fabrication and critical-spares support.',
    items: [
      {
        title: 'Industrial Pumps',
        applications: 'Water, process fluids, utilities and transfer applications',
        scope: 'Pump selection, supply, replacement and maintenance support',
      },
      {
        title: 'Valves & Actuation',
        applications: 'Process isolation and flow control',
        scope: 'Manual/control valves, actuators and accessories',
      },
      {
        title: 'Gearboxes & Power Transmission',
        applications: 'Conveyors, mixers and rotating equipment',
        scope: 'Gearboxes, couplings, chains, sprockets and spares',
      },
      {
        title: 'Industrial Motors',
        applications: 'Pumps, fans, conveyors and process machinery',
        scope: 'Motor supply, replacement and application support',
      },
      {
        title: 'Conveyors & Material Handling',
        applications: 'Bulk material and production handling',
        scope: 'Equipment, components and project support',
      },
      {
        title: 'Fabricated Structures',
        applications: 'Platforms, supports, guards and equipment bases',
        scope: 'Fabrication coordination and site execution support',
      },
      {
        title: 'Piping / Mechanical Accessories',
        applications: 'Plant utility and process systems',
        scope: 'Fittings, flexible connections and associated components',
      },
      {
        title: 'Mechanical Maintenance Spares',
        applications: 'Plant maintenance and breakdown requirements',
        scope: 'Critical spares sourcing and replacement support',
      },
    ],
  },

  earthmoving: {
    label: 'Heavy Earthmoving & Site Logistics',
    divisionOption: 'Heavy Earthmoving & Hydraulics',
    capability:
      'Excavators, JCBs and heavy earthmovers on rental, with hydraulic servicing and repairs to keep your site running.',
    items: [
      {
        title: 'Excavators, JCBs & Heavy Earthmovers',
        applications: 'Major civil, industrial and national highway infrastructure projects',
        scope: 'Deployment and rental of high-capacity excavators, JCBs and heavy earthmovers',
      },
      {
        title: 'Excavator & Hydraulic Services',
        applications: 'Site equipment servicing and breakdown support',
        scope: 'All types of hydraulic maintenance, component repairs and technical support',
      },
    ],
  },

  engineering: {
    label: 'Engineering & Project Services',
    divisionOption: 'Engineering & Turnkey SITC',
    capability:
      'Engineering support from design and panel building to installation, commissioning and procurement.',
    items: [
      {
        title: 'Engineering & Design Support',
        applications: 'Plant system architecture & electrical/control engineering',
        scope: 'Basic engineering, equipment selection, system architecture, panel and control philosophy support',
      },
      {
        title: 'Panel Building & Modification',
        applications: 'MCC, PLC/HMI and power distribution upgrades',
        scope: 'Control panels, MCC interfaces, PLC/HMI panels, field wiring and modification work',
      },
      {
        title: 'Installation & Commissioning',
        applications: 'Greenfield and brownfield plant startups',
        scope: 'Equipment installation, loop checking, I/O checks, testing, startup and commissioning assistance',
      },
      {
        title: 'PLC / HMI / SCADA Services',
        applications: 'Plant automation programming & visualization',
        scope: 'Logic modification, HMI graphics, SCADA development, alarm/trend configuration and backup management',
      },
      {
        title: 'Troubleshooting & Maintenance',
        applications: 'Rapid plant breakdown & fault recovery',
        scope: 'Breakdown support, communication faults, drive faults, instrumentation issues and preventive maintenance',
      },
      {
        title: 'Supply & Procurement',
        applications: 'Industrial spares & scheduled project deliveries',
        scope: 'Technical sourcing, equivalent product identification, vendor coordination and scheduled delivery support',
      },
    ],
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const siteHeader = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const tabBtns = document.querySelectorAll('.tab-btn');
  const catalogGrid = document.getElementById('catalogGrid');
  const capabilityText = document.getElementById('capabilityText');
  const capabilityBanner = document.getElementById('capabilityBanner');
  const catalogSearch = document.getElementById('catalogSearch');
  const catalogEmpty = document.getElementById('catalogEmpty');
  const emptyQuery = document.getElementById('emptyQuery');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const rfqForm = document.getElementById('rfqForm');
  const sendEmailBtn = document.getElementById('sendEmailBtn');
  const divisionSelect = document.getElementById('divisionSelect');
  const requirementDetails = document.getElementById('requirementDetails');
  const formToast = document.getElementById('formToast');
  const currentYear = document.getElementById('currentYear');

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // Sticky Header Shadow
  window.addEventListener('scroll', () => {
    siteHeader?.classList.toggle('is-scrolled', window.scrollY > 12);
  });

  // Mobile Menu Toggle
  menuToggle?.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  let activeTab = 'electrical';

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderCatalog() {
    const query = (catalogSearch?.value || '').trim().toLowerCase();
    let cards = [];

    if (query) {
      // Cross-division search so engineers immediately find any matching equipment
      Object.entries(CATALOG_DATA).forEach(([key, div]) => {
        div.items.forEach((item) => {
          const haystack = `${div.label} ${item.title} ${item.applications} ${item.scope}`.toLowerCase();
          if (haystack.includes(query)) {
            cards.push({ ...item, divisionKey: key, divisionLabel: div.label, divisionOption: div.divisionOption });
          }
        });
      });
      capabilityBanner.classList.add('hidden');
    } else {
      const div = CATALOG_DATA[activeTab];
      capabilityBanner.classList.remove('hidden');
      capabilityText.textContent = div.capability;
      cards = div.items.map((item) => ({
        ...item,
        divisionKey: activeTab,
        divisionLabel: div.label,
        divisionOption: div.divisionOption,
      }));
    }

    if (cards.length === 0) {
      catalogGrid.innerHTML = '';
      emptyQuery.textContent = catalogSearch.value.trim();
      catalogEmpty.classList.remove('hidden');
      return;
    }

    catalogEmpty.classList.add('hidden');

    catalogGrid.innerHTML = cards
      .map(
        (item) => `
      <article class="catalog-card">
        <div>
          <span class="catalog-card__div">${escapeHtml(item.divisionLabel)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <div class="catalog-spec">
            <div>
              <strong>Typical Applications</strong>
              <span>${escapeHtml(item.applications)}</span>
            </div>
            <div>
              <strong>Supply / Service Scope</strong>
              <span>${escapeHtml(item.scope)}</span>
            </div>
          </div>
        </div>
        <div class="catalog-card__foot">
          <button
            type="button"
            class="quote-pill"
            data-inquire-title="${escapeHtml(item.title)}"
            data-inquire-div="${escapeHtml(item.divisionOption)}"
          >
            Request Quote &rarr;
          </button>
        </div>
      </article>
    `
      )
      .join('');
  }

  function setActiveTab(tabKey) {
    if (!CATALOG_DATA[tabKey]) return;
    activeTab = tabKey;
    if (catalogSearch) catalogSearch.value = '';
    tabBtns.forEach((btn) => {
      const match = btn.dataset.tab === tabKey;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-selected', String(match));
    });
    renderCatalog();
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => setActiveTab(btn.dataset.tab));
  });

  // Jump links from Hero 4-Quadrant card, Capability cards, and Footer
  document.querySelectorAll('[data-jump-tab]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const targetTab = el.getAttribute('data-jump-tab');
      setActiveTab(targetTab);
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Search filter
  catalogSearch?.addEventListener('input', renderCatalog);
  clearSearchBtn?.addEventListener('click', () => {
    if (catalogSearch) catalogSearch.value = '';
    renderCatalog();
    catalogSearch?.focus();
  });

  // Delegate "Request Quote" button on catalog cards
  catalogGrid?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-inquire-title]');
    if (!btn) return;
    const itemTitle = btn.getAttribute('data-inquire-title');
    const itemDiv = btn.getAttribute('data-inquire-div');

    if (divisionSelect && itemDiv) {
      divisionSelect.value = itemDiv;
    }
    if (requirementDetails) {
      requirementDetails.value = `Inquiry for: ${itemTitle}\nSpecifications / Quantity / Site Location: `;
      requirementDetails.focus();
    }
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Build formatted RFQ text
  function buildInquiryPayload() {
    const name = document.getElementById('clientName')?.value.trim() || '';
    const company = document.getElementById('companyName')?.value.trim() || 'N/A';
    const phone = document.getElementById('clientPhone')?.value.trim() || '';
    const email = document.getElementById('clientEmail')?.value.trim() || '';
    const division = divisionSelect?.value || '';
    const details = requirementDetails?.value.trim() || '';

    return {
      name,
      company,
      phone,
      email,
      division,
      details,
      message: [
        '*New RFQ / Project Inquiry — Construction & Solution*',
        `Name: ${name}`,
        `Company / Plant: ${company}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Division: ${division}`,
        `Requirement: ${details}`,
      ].join('\n'),
    };
  }

  function showToast(text) {
    if (!formToast) return;
    formToast.textContent = text;
    formToast.classList.remove('hidden');
    setTimeout(() => {
      formToast.classList.add('hidden');
    }, 6000);
  }

  // WhatsApp submission
  rfqForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!rfqForm.reportValidity()) return;
    const payload = buildInquiryPayload();
    const waUrl = `https://wa.me/919658010007?text=${encodeURIComponent(payload.message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your structured inquiry to +91 9658010007.');
  });

  // Email draft submission
  sendEmailBtn?.addEventListener('click', () => {
    if (!rfqForm.reportValidity()) return;
    const payload = buildInquiryPayload();
    const bodyText = payload.message.replace(/\*/g, '');
    const subject = `RFQ: ${payload.division} — ${payload.company !== 'N/A' ? payload.company : payload.name}`;
    const mailtoUrl = `mailto:electrical09.cs@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyText)}`;
    window.open(mailtoUrl, '_blank', 'noopener,noreferrer');
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(`To: electrical09.cs@gmail.com\nSubject: ${subject}\n\n${bodyText}`).catch(() => {});
    }
    showToast('Drafting email to electrical09.cs@gmail.com (and copied inquiry details to clipboard).');
  });

  // Initial render
  renderCatalog();
});
