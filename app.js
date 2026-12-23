/* ==========================================================================
   SITE_CONFIG — Edit these values once to point this site to your repo.
   Leave empty strings ("") to auto-detect from window.location on GitHub Pages.
   ========================================================================== */
const SITE_CONFIG = {
  githubUsername: 'vnshpvjn',
  repoName: 'aura.app',
  pagesUrl: 'https://vnshpvjn.github.io/aura.app/',
  webAppUrl: 'https://vnshpvjn.github.io/aura.app/', // Replace if your hosted web app runs at a separate URL
  defaultVersion: 'v1.0.0',
  screenshotsDir: './assets/screenshots',
  branch: 'main',
  licensePath: 'LICENSE',
};

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Resolve repository & GitHub Pages URLs with automatic location fallback
     ------------------------------------------------------------------------ */
  function resolveSiteUrls() {
    const host = window.location.hostname || '';
    const pathParts = (window.location.pathname || '').split('/').filter(Boolean);

    let owner = SITE_CONFIG.githubUsername.trim();
    let repo = SITE_CONFIG.repoName.trim();

    if (host.endsWith('.github.io')) {
      const detectedOwner = host.replace(/\.github\.io$/i, '');
      if (!owner) owner = detectedOwner;
      if (!repo && pathParts.length > 0) repo = pathParts[0];
    }

    if (!owner) owner = 'vnshpvjn';
    if (!repo) repo = 'aura.app';

    const repoUrl = `https://github.com/${owner}/${repo}`;
    const pagesUrl = SITE_CONFIG.pagesUrl.trim() || `https://${owner}.github.io/${repo}/`;
    const webAppUrl = SITE_CONFIG.webAppUrl.trim() || pagesUrl;

    return {
      owner,
      repo,
      repoUrl,
      releasesUrl: `${repoUrl}/releases`,
      latestReleaseUrl: `${repoUrl}/releases/latest`,
      issuesUrl: `${repoUrl}/issues`,
      licenseUrl: `${repoUrl}/blob/${SITE_CONFIG.branch}/${SITE_CONFIG.licensePath}`,
      apiReleasesUrl: `https://api.github.com/repos/${owner}/${repo}/releases?per_page=8`,
      pagesUrl,
      webAppUrl,
    };
  }

  const URLS = resolveSiteUrls();

  /* ------------------------------------------------------------------------
     Minimal Lucide-compatible inline SVG icons
     ------------------------------------------------------------------------ */
  const ICONS = {
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    calc: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h4"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.7l-.5 1.2 5.4 3.5-2.6 2.6-2.2-.5-1 1 3 2 2 3 1-1-.5-2.2 2.6-2.6 3.5 5.4 1.2-.5c.5-.2.8-.6.7-1.1Z"/>',
    tv: '<rect x="2" y="7" width="20" height="15" rx="2"/><path d="m17 2-5 5-5-5"/>',
    share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/>',
    baby: '<path d="M9 12h.01M15 12h.01M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><circle cx="12" cy="12" r="9"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    drop: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
    shirt: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23Z"/>',
    pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
    salad: '<path d="M7 21h10M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"/><path d="M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7"/>',
    chef: '<path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"/><line x1="6" y1="17" x2="18" y2="17"/>',
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    spray: '<path d="M3 3h.01M7 5h.01M11 7h.01M3 7h.01M7 9h.01M3 11h.01M15 5h4v4h-4z"/><path d="m19 9 2 2v10c0 .6-.4 1-1 1h-6c-.6 0-1-.4-1-1V11l2-2"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    paw: '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/>',
    wallet: '<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    arrowRight: '<path d="M5 12h14M13 5l7 7-7 7"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  };

  function iconSvg(name, size) {
    const px = size || 18;
    const body = ICONS[name] || ICONS.target;
    return `<svg viewBox="0 0 24 24" width="${px}" height="${px}" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  /* ------------------------------------------------------------------------
     Complete 24 AURA Apps Data
     ------------------------------------------------------------------------ */
  const CATEGORY_LABELS = {
    tools: 'Tools & Utilities',
    care: 'Personal & Care',
    health: 'Health & Food',
    home: 'Home & Assets',
    money: 'Money & Work',
  };

  const APPS = [
    // Standalone Tools & Utilities (7)
    {
      id: 'time',
      name: 'Time',
      category: 'tools',
      icon: 'clock',
      desc: 'Alarms, world clock, matrix word clock, stopwatch, and Pomodoro/focus timers.',
      features: [
        'Multi-city world clock with instant timezone search',
        'Visual matrix word clock and precision stopwatch',
        'Pomodoro and repeating custom focus timers',
        'Offline alarms synced with per-section alert tones',
      ],
      data: 'Saved cities, alarm schedules, active timer presets, and completed focus durations stored locally.',
      flow: 'Time → Alerts → Zen Mode → Insights',
    },
    {
      id: 'calendar',
      name: 'Calendar',
      category: 'tools',
      icon: 'calendar',
      desc: 'Unified Day, Week, Month, and Agenda views with .ics import/export.',
      features: [
        'Day, Week, Month, and scrollable Agenda layouts',
        'Standard .ics calendar import and export',
        'Cross-app visibility for shifts, trips, and due bills',
        'Quick event capture with clean conflict scanning',
      ],
      data: 'Local events, recurring schedules, imported .ics entries, and linked household dates.',
      flow: 'Calendar → Work / Travel / Medicine → Reminders',
    },
    {
      id: 'calculator',
      name: 'Calculator',
      category: 'tools',
      icon: 'calc',
      desc: 'Basic, Scientific, Financial (Compound/Simple Interest, Loan EMI), Programmer, Statistics, Unit Converter, Date Diff, and pinned calculation tape.',
      features: [
        '8 dedicated modes including Scientific, Programmer, and Statistics',
        'Financial calculators for Compound/Simple Interest and Loan EMI',
        'Compact unit converter and calendar Date Diff tool',
        'Pinned calculation tape you can save and reuse offline',
      ],
      data: 'Pinned calculation history tape, preferred unit pairs, and recent calculator mode.',
      flow: 'Calculator → Finance / Purchases → Exports',
    },
    {
      id: 'alerts',
      name: 'Alerts',
      category: 'tools',
      icon: 'bell',
      desc: 'Custom notification studio with per-section tones, quiet rules, and discreet lock-screen wording.',
      features: [
        'Per-section notification tones and repeat nudges',
        'Quiet hours and focus-safe mute schedules',
        'Discreet lock-screen wording for sensitive health or care reminders',
        'Instant audio preview right inside each rule card',
      ],
      data: 'Rule preferences, quiet window schedules, tone mappings, and discreet wording toggles.',
      flow: 'Alerts → Medicine / Cycle Care / Time / Reminders',
    },
    {
      id: 'travel',
      name: 'Travel',
      category: 'tools',
      icon: 'plane',
      desc: 'Trip itineraries, transport/stay details, packing checklists, and restaurant dining reservations.',
      features: [
        'Compact day-by-day itineraries with transport and hotel details',
        'Smart packing checklists with reusable trip templates',
        'Dining reservation tracker alongside trip budgets',
        'One-tap Share, PDF itinerary export, and QR sync',
      ],
      data: 'Trip records, bookings, packing items, dining notes, and travel checklist progress.',
      flow: 'Travel → Calendar / Finance → Exports (QR & PDF)',
    },
    {
      id: 'watchlist',
      name: 'Watchlist',
      category: 'tools',
      icon: 'tv',
      desc: 'Balanced daily screen-time tracker for movies, series, sports, and events.',
      features: [
        'Track movies, series episodes, sports, and live events',
        'Configurable daily screen-time limit bar',
        'Completion status filters and quick-add entries',
        'Balanced leisure metrics inside personal Insights',
      ],
      data: 'Titles, episode progress, daily watch limit minutes, and completion logs.',
      flow: 'Watchlist → Calendar → Insights',
    },
    {
      id: 'exports',
      name: 'Exports',
      category: 'tools',
      icon: 'share',
      desc: 'Card & A4 PDF studio (4:5 social cards, 9:16 stories, multi-page A4 PDFs, CSV ledgers, and .aura backups).',
      features: [
        '4:5 social cards and 9:16 vertical story export templates',
        'Multi-page print-ready A4 PDFs and care cards',
        'CSV spreadsheet ledgers for household finance audits',
        'Full .aura backup archive export and restore',
      ],
      data: 'Export presets and selected section scopes—files are generated strictly on-device.',
      flow: 'All 24 Apps → Exports → PDF / CSV / QR / .aura Backup',
    },

    // Personal & Care (4)
    {
      id: 'parenting',
      name: 'Parenting',
      category: 'care',
      icon: 'baby',
      desc: 'Child profiles, school day/weekend/exam routines, early care logs, and growth/wellbeing tracking.',
      features: [
        'Individual child profiles with age-aware privacy defaults',
        'School day, weekend, and exam-period routine schedules',
        'Early care logs plus height, weight, and milestone tracking',
        'Local-only lock control right inside the app header',
      ],
      data: 'Child profiles, daily routines, activity logs, growth measurements, and wellbeing notes.',
      flow: 'Parenting → Calendar / Alerts → Protected Insights',
    },
    {
      id: 'elder-care',
      name: 'Elder Care',
      category: 'care',
      icon: 'heart',
      desc: 'Bedside schedules, pressure-relief turn timers, continence/comfort logs, and caregiver shift handovers.',
      features: [
        'Dedicated older-adult profiles with turn-interval timers',
        'Bedside medication, hydration, and comfort check logs',
        'Continence tracking and concise caregiver shift handover notes',
        'One-tap Care PDF export and shareable shift summary',
      ],
      data: 'Care profiles, pressure-relief turn intervals, comfort logs, and shift handover reports.',
      flow: 'Elder Care → Medicine / Alerts → Exports (Care PDF)',
    },
    {
      id: 'cycle-care',
      name: 'Cycle Care',
      category: 'care',
      icon: 'drop',
      desc: 'Discreet cycle diary, 12-week symptom heat maps, nutrition/relief guides, and pad/supply stock alerts.',
      features: [
        'Private cycle diary with discreet lock-screen reminders',
        '12-week symptom and mood heat map visualization',
        'Nutrition, hydration, and practical comfort relief guides',
        'Pad and supply stock countdown with low-stock reminders',
      ],
      data: 'Cycle dates, cycle/period length settings, symptom logs, and supply stock counts.',
      flow: 'Cycle Care → Alerts / Grocery → Protected Insights',
    },
    {
      id: 'style',
      name: 'Style',
      category: 'care',
      icon: 'shirt',
      desc: 'Wardrobe & belongings inventory, outfit planner, and skincare routines.',
      features: [
        'Organize clothes, accessories, and personal belongings',
        'Plan daily dresses and outfits for work, travel, or events',
        'Morning and evening skincare step routines',
        'Cross-reference packing lists before upcoming trips',
      ],
      data: 'Belongings inventory, outfit plans, garment notes, and skincare routine checklists.',
      flow: 'Style → Travel (Packing) / Calendar → Purchases',
    },

    // Health & Food (4)
    {
      id: 'medicine',
      name: 'Medicine',
      category: 'health',
      icon: 'pill',
      desc: 'Prescription schedules, tablet stock countdowns, refill alerts, doctor/pharmacy contacts, and Care Card PDFs.',
      features: [
        'Exact dose logs with automatic tablet stock countdown',
        'Refill alerts and one-tap send to Grocery / Buy List',
        'Patient profile, doctor, and pharmacy emergency contacts',
        'Printable Care Card and Schedule PDF exports',
      ],
      data: 'Prescriptions, dose history, stock counts, pause/complete status, and clinic contacts.',
      flow: 'Medicine → Alerts / Grocery → Care Card PDF → Protected Insights',
    },
    {
      id: 'healthy-diet',
      name: 'Healthy Diet',
      category: 'health',
      icon: 'salad',
      desc: 'Calorie/macro/fiber tracking, hydration counter, regional food guides, and 6-week consistency heat maps.',
      features: [
        'Daily calorie, protein, and fiber logging per family profile',
        'Fast one-tap hydration counter throughout the day',
        'Regional food texture and dietary preference guides',
        '6-week meal and hydration consistency heat maps',
      ],
      data: 'Meal entries, macro targets, daily water intake, profile preferences, and heat map history.',
      flow: 'Healthy Diet → Recipes / Elder Care → Insights',
    },
    {
      id: 'recipes',
      name: 'Recipes',
      category: 'health',
      icon: 'chef',
      desc: 'Multi-serving ingredient scaler, pantry stock matching, step-by-step appliance timers, and one-tap missing-item sync to Grocery.',
      features: [
        'Automatic ingredient scaling by serving count',
        'Live pantry stock matching to show what you already own',
        'Step-by-step cooking mode with duration and flame timers',
        'One-tap sync of missing ingredients straight to Grocery',
      ],
      data: 'Saved recipes, prep/cook times, favorites, archive status, and custom step timers.',
      flow: 'Recipes → Pantry → Grocery → Finance',
    },
    {
      id: 'workout',
      name: 'Workout',
      category: 'health',
      icon: 'activity',
      desc: 'Exercise logs, active recovery minutes, distance/duration tracking, and mobility sessions.',
      features: [
        'Quick session presets, inline editing, and duplication',
        '7-day active-minute bar view and weekly breakdown',
        'Track distance, duration, mobility, and recovery sessions',
        'Copyable workout summary with clean minimalist metrics',
      ],
      data: 'Workout sessions, duration, distance, activity categories, and weekly active-minute totals.',
      flow: 'Workout → Healthy Diet / Time → Insights',
    },

    // Home & Assets (5)
    {
      id: 'grocery',
      name: 'Grocery',
      category: 'home',
      icon: 'cart',
      desc: 'Smart shopping lists, MRP vs. Offer discount calculator, expiry/shelf-life pantry tracker, and receipt checkout.',
      features: [
        'Compact segmented Lists and Pantry view with inline rename',
        'MRP vs. Offer discount calculator for real savings',
        'Shelf-life and expiry date alerts for pantry items',
        'Complete Shopping Trip checkout that logs expenses cleanly',
      ],
      data: 'Shopping lists, item quantities, pantry stock, expiry dates, and checkout totals.',
      flow: 'Recipes / Cleaning → Grocery → Pantry → Finance',
    },
    {
      id: 'cleaning',
      name: 'Cleaning',
      category: 'home',
      icon: 'spray',
      desc: 'Room-by-room chores, disinfection schedules, and low cleaning-supply alerts.',
      features: [
        'Room-by-room recurring cleaning and disinfection checklists',
        'Repairs and appliance warranty log tab',
        'Automatic low cleaning-supply alerts connected to Audit',
        'Printable cleaning schedule PDF export',
      ],
      data: 'Room chore schedules, disinfection history, supply stock levels, and warranty notes.',
      flow: 'Cleaning → Audit Engine → Grocery → Calendar',
    },
    {
      id: 'gardening',
      name: 'Gardening',
      category: 'home',
      icon: 'leaf',
      desc: 'Plant care, watering reminders, and harvest logs.',
      features: [
        'Individual plant profiles with sun, soil, and watering cadence',
        'One-tap watering reminder links to Alerts and Plan',
        'Activity log for pruning, fertilizing, and seasonal harvests',
        'Safe deletion dialogs that preserve historical care logs',
      ],
      data: 'Plant roster, watering intervals, care activity entries, and harvest logs.',
      flow: 'Gardening → Reminders / Calendar → Insights',
    },
    {
      id: 'vehicles',
      name: 'Vehicles',
      category: 'home',
      icon: 'car',
      desc: 'Maintenance schedules, fuel logs, and service alerts.',
      features: [
        'Multi-vehicle garage profiles with odometer tracking',
        'Maintenance schedule, insurance, and service reminders',
        'Fuel fill-up logging and service history timeline',
        'One-tap Fleet PDF summary export',
      ],
      data: 'Vehicle profiles, service records, fuel logs, due dates, and linked alerts.',
      flow: 'Vehicles → Finance / Reminders → Fleet PDF',
    },
    {
      id: 'pets',
      name: 'Pets',
      category: 'home',
      icon: 'paw',
      desc: 'Feeding routines, walk logs, and vet/care tracking.',
      features: [
        'Per-pet profiles with species, age, and vet notes',
        'Feeding routines, walk logs, and vaccination records',
        'Compact veterinary safety notice right inside the workspace',
        'Schedule upcoming checkups straight into reminders',
      ],
      data: 'Pet profiles, feeding checklists, walk durations, medication, and vet visit logs.',
      flow: 'Pets → Calendar / Alerts / Finance',
    },

    // Money & Work (4)
    {
      id: 'finance',
      name: 'Finance',
      category: 'money',
      icon: 'wallet',
      desc: 'Monthly budgets, income vs. expense tracking, household bills, and 6-month trend insights.',
      features: [
        'Personal and household scopes across Day, Week, Month, and Year',
        'Income vs. expense tracking with double-pay bill protection',
        '6-month cash-flow trends kept locked under Protected Insights',
        'One-tap CSV ledger, Share Summary, and PDF Report exports',
      ],
      data: 'Accounts, transactions, transfers, budgets, recurring bills, and multi-currency balances.',
      flow: 'Grocery / Purchases / Vehicles → Finance → Exports (CSV/PDF)',
    },
    {
      id: 'purchases',
      name: 'Purchases',
      category: 'money',
      icon: 'bag',
      desc: 'Planned buys, savings progress bars, and purchase conversion.',
      features: [
        'Side-by-side Planned (Est.) vs. Purchased (Actual) totals',
        'Monthly headroom tracking against household budget',
        'Double-confirm safe conversion to a single Finance transaction',
        'Price-drop and purchase-date reminder shortcuts',
      ],
      data: 'Planned purchases, estimated vs. actual prices, priority notes, and conversion links.',
      flow: 'Purchases → Finance / Reminders → Insights',
    },
    {
      id: 'projects',
      name: 'Projects',
      category: 'money',
      icon: 'target',
      desc: 'Goal tracking, habit streaks, and linked task lists.',
      features: [
        'Track multi-step personal goals with clear milestones',
        'Daily habit streak tracker with gentle consistency feedback',
        'Link projects directly to tasks in your Plan workspace',
        'Compact progress views across mobile and desktop',
      ],
      data: 'Goals, milestones, habit check-ins, streak counts, and linked task IDs.',
      flow: 'Projects → Plan / Calendar → Insights',
    },
    {
      id: 'work',
      name: 'Work',
      category: 'money',
      icon: 'briefcase',
      desc: 'Shift schedules, deep-work blocks, and open work tasks.',
      features: [
        'Organize rotating shift patterns and work hours',
        'Block deep-work sessions synced with focus timers',
        'Track open work tasks without cluttering personal care logs',
        'Editable work profile details and shift summaries',
      ],
      data: 'Work profile, shift schedules, deep-work blocks, and linked work task states.',
      flow: 'Work → Time (Focus) / Calendar → Insights',
    },
  ];

  /* ------------------------------------------------------------------------
     Screenshot Gallery Data (Auto-loads PNG from docs/assets/screenshots/
     with crisp built-in UI preview card fallbacks!)
     ------------------------------------------------------------------------ */
  const SCREENSHOT_VERSIONS = {
    latest: 'Latest Release',
    'mobile-refresh': 'Mobile UI Refresh',
    'desktop-split': 'Desktop Split-View',
  };

  const SCREENSHOT_SCREENS = [
    {
      key: 'home',
      title: 'Home Overview',
      caption: 'Unified daily priorities, medication countdowns, low-stock alerts, and quick dock navigation.',
      badge: 'Local-only',
      rows: [
        { k: 'Morning medication', v: '08:00' },
        { k: 'Grocery restock', v: '5 items' },
        { k: 'Focus session', v: '25 min' },
      ],
      bars: [42, 68, 54, 82, 76, 62],
    },
    {
      key: 'plan',
      title: 'Plan & Tasks',
      caption: 'Structured task queue, recurring reminders, and natural-language quick capture.',
      badge: 'Agenda',
      rows: [
        { k: 'Water balcony herbs', v: 'Today' },
        { k: 'Renew car service', v: 'Fri' },
        { k: 'Electricity bill', v: 'Due Mon' },
      ],
      bars: [35, 60, 74, 52, 88, 70],
    },
    {
      key: 'manage',
      title: 'Manage Household',
      caption: 'Family care, cleaning schedules, pantry stock, and home maintenance in one organized hub.',
      badge: 'Home Care',
      rows: [
        { k: 'Kitchen disinfection', v: 'Done' },
        { k: 'Elder turn check', v: '2h timer' },
        { k: 'Kids school routine', v: 'Active' },
      ],
      bars: [65, 58, 72, 80, 64, 90],
    },
    {
      key: 'medicine',
      title: 'Medicine Tracker',
      caption: 'Compact single-row toolbar with tablet stock countdowns, Share Care Card, and PDF export.',
      badge: 'Refill Alert',
      rows: [
        { k: 'Vitamin D3 (1 tab)', v: '28 left' },
        { k: 'Morning Rx', v: '6 left' },
        { k: 'Care Card PDF', v: 'Ready' },
      ],
      bars: [90, 82, 76, 68, 58, 42],
    },
    {
      key: 'grocery',
      title: 'Grocery & Pantry',
      caption: 'Redesigned compact top header with segmented Lists / Pantry tabs, icon-only Share & PDF, and Trip checkout.',
      badge: 'Lists · Pantry',
      rows: [
        { k: 'Brown rice (2 kg)', v: 'MRP -18%' },
        { k: 'Olive oil (1 L)', v: 'In pantry' },
        { k: 'Fresh oats', v: 'Expiring' },
      ],
      bars: [48, 72, 60, 84, 50, 66],
    },
    {
      key: 'insights',
      title: 'Insights & Audit',
      caption: '7D / 30D / YTD consistency trends with automated pantry/cleaning gap fixes and privacy locks.',
      badge: 'Protected',
      rows: [
        { k: 'Planned vs. actual', v: '84%' },
        { k: 'Missing supplies', v: 'Fix All' },
        { k: 'Finance & health', v: 'Locked' },
      ],
      bars: [50, 64, 58, 78, 86, 92],
    },
  ];

  /* ------------------------------------------------------------------------
     Fallback Release & Changelog Data (used offline / if GitHub API rate-limits)
     ------------------------------------------------------------------------ */
  const FALLBACK_CHANGELOG = [
    {
      tag: SITE_CONFIG.defaultVersion || 'v1.0.0',
      date: 'December 2026',
      title: 'AURA v1.0.0 — Complete 24-App Local-First Suite',
      groups: [
        {
          heading: 'New Features',
          items: [
            'Unified all 24 built-in apps across Tools, Personal & Care, Health & Food, Home & Assets, and Money & Work.',
            'Added zero-server QR & deep-link sync (?auraSync=), A4 PDF studio, CSV ledgers, and full .aura backups.',
            'Introduced Protected Insights privacy locks, distraction-free Zen Mode, and 5 accessible accent themes.',
          ],
        },
        {
          heading: 'Mobile UI Improvements',
          items: [
            'Compact minimalist headers across all 24 apps including Grocery Lists/Pantry segmented controls.',
            'Icon-only Share, PDF, and CSV actions on narrow screens with full desktop labels preserved.',
            'Eliminated duplicate headers, clipped sub-tabs, and unbordered mobile inputs.',
          ],
        },
        {
          heading: 'Bug Fixes',
          items: [
            'Hardened integer minor-unit finance calculations and double-confirm safeguards on Purchase conversion.',
            'Fixed Medicine stock transitions and ensured linked reminders clean up safely on item deletion.',
          ],
        },
      ],
    },
    {
      tag: 'v0.9.5',
      date: 'November 2026',
      title: 'Cross-Platform Packaging & Accessibility Audit',
      groups: [
        {
          heading: 'New Features',
          items: [
            'Added Tauri v2 desktop and Android/iOS build workflows (.msi, .exe, .dmg, .AppImage, .deb, .apk).',
            'Expanded localization support to 10+ languages with regional emergency contacts.',
          ],
        },
        {
          heading: 'Bug Fixes',
          items: [
            'Resolved axe-core keyboard focus order and WCAG AA contrast across Light and Dark modes.',
          ],
        },
      ],
    },
  ];

  const FAQ_ITEMS = [
    {
      q: 'Where is my data stored, and can anyone else see it?',
      a: 'All your records—tasks, medications, recipes, grocery lists, care logs, and finances—are stored locally on your device inside the app’s offline storage. AURA does not require an account, does not send personal data to external servers, and never shares or sells telemetry.',
    },
    {
      q: 'Does AURA work 100% offline without internet?',
      a: 'Yes. Every one of the 24 built-in apps, calculators, timers, PDF generators, and backup tools works completely offline once installed or loaded. Internet is only needed when you voluntarily check GitHub Releases for a new update.',
    },
    {
      q: 'How do I move my data or share a list with family members?',
      a: 'Open Exports or use the Share icon inside supported apps to create a compressed QR code or ?auraSync= link for offline device-to-device sharing. To move everything to a new phone or laptop, export a full .aura backup file and import it on your new device.',
    },
    {
      q: 'How do I update AURA when a new version is released?',
      a: 'Download the latest installer for your operating system from the Download section on this page (or directly from GitHub Releases). Installing over the previous version preserves your local data, and keeping an occasional .aura backup is always recommended.',
    },
    {
      q: 'Which devices and operating systems are supported?',
      a: 'AURA provides native release bundles for Windows (.msi, .exe), macOS universal (.dmg), Linux (.AppImage, .deb), and Android (.apk), plus iOS (.ipa) build workflows and an offline-capable Web App that runs in any modern browser.',
    },
    {
      q: 'How do I add my own screenshots to this GitHub Pages site?',
      a: 'Place PNG files inside docs/assets/screenshots/ using the naming pattern {screen}-{version}-{device}.png (for example, home-latest-mobile.png or grocery-latest-desktop.png). The gallery detects and renders them automatically while gracefully showing built-in preview cards for any missing slots.',
    },
  ];

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  let activeCategory = 'all';
  let searchQuery = '';
  let activeShotVersion = 'latest';
  let activeShotDevice = 'mobile';
  let lightboxIndex = 0;
  let lastFocusedEl = null;
  let latestReleaseState = {
    tag: SITE_CONFIG.defaultVersion || 'v1.0.0',
    assets: [],
  };

  /* ------------------------------------------------------------------------
     Wire static links from resolved SITE_CONFIG URLs
     ------------------------------------------------------------------------ */
  function wireSiteLinks() {
    const map = [
      ['hero-github-link', URLS.repoUrl],
      ['drawer-github-link', URLS.repoUrl],
      ['hero-launch-web', URLS.webAppUrl],
      ['download-all-releases', URLS.releasesUrl],
      ['download-web-fallback', URLS.repoUrl],
      ['footer-repo-link', URLS.repoUrl],
      ['footer-releases-link', URLS.latestReleaseUrl],
      ['footer-issues-link', URLS.issuesUrl],
      ['footer-license-link', URLS.licenseUrl],
    ];
    map.forEach(([id, href]) => {
      const el = document.getElementById(id);
      if (el) el.setAttribute('href', href);
    });

    const launchBtn = document.getElementById('hero-launch-web');
    if (launchBtn && URLS.webAppUrl && URLS.webAppUrl !== URLS.pagesUrl) {
      launchBtn.setAttribute('target', '_blank');
      launchBtn.setAttribute('rel', 'noopener noreferrer');
    }

    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Theme (Light / Dark) & Accent Theme Switcher
     ------------------------------------------------------------------------ */
  function initTheme() {
    const toggleBtn = document.getElementById('theme-toggle-btn');
    const swatches = document.querySelectorAll('[data-accent-pick]');

    function applyTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      try { localStorage.setItem('aura-site-theme', theme); } catch (_) {}
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      }
    }

    function applyAccent(accent) {
      document.documentElement.setAttribute('data-accent', accent);
      try { localStorage.setItem('aura-site-accent', accent); } catch (_) {}
      swatches.forEach((btn) => {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-accent-pick') === accent ? 'true' : 'false');
      });
    }

    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(currentTheme);

    const currentAccent = document.documentElement.getAttribute('data-accent') || 'emerald';
    applyAccent(currentAccent);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
      });
    }

    swatches.forEach((btn) => {
      btn.addEventListener('click', () => {
        const accent = btn.getAttribute('data-accent-pick');
        if (accent) applyAccent(accent);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileDrawer() {
    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('drawer-backdrop');

    if (!openBtn || !closeBtn || !drawer || !backdrop) return;

    function setOpen(isOpen) {
      drawer.classList.toggle('open', isOpen);
      backdrop.classList.toggle('open', isOpen);
      drawer.setAttribute('aria-hidden', String(!isOpen));
      backdrop.setAttribute('aria-hidden', String(!isOpen));
      openBtn.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) {
        closeBtn.focus();
      } else {
        openBtn.focus();
      }
    }

    openBtn.addEventListener('click', () => setOpen(true));
    closeBtn.addEventListener('click', () => setOpen(false));
    backdrop.addEventListener('click', () => setOpen(false));

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        setOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     OS Detection & Smart Download CTA
     ------------------------------------------------------------------------ */
  function detectOS() {
    const ua = (navigator.userAgent || '').toLowerCase();
    const platform = (navigator.platform || '').toLowerCase();
    if (/android/.test(ua)) return { id: 'android', label: 'Android', ext: '.apk' };
    if (/iphone|ipad|ipod/.test(ua)) return { id: 'ios', label: 'iOS / Web', ext: 'Web' };
    if (/win/.test(platform) || /windows/.test(ua)) return { id: 'windows', label: 'Windows', ext: '.msi / .exe' };
    if (/mac/.test(platform) || /macintosh/.test(ua)) return { id: 'macos', label: 'macOS', ext: '.dmg' };
    if (/linux/.test(platform) || /linux/.test(ua)) return { id: 'linux', label: 'Linux', ext: '.AppImage / .deb' };
    return { id: 'web', label: 'All Platforms', ext: 'Web & Native' };
  }

  const DETECTED_OS = detectOS();

  function pickAssetForPlatform(assets, platformId) {
    if (!Array.isArray(assets) || assets.length === 0) return null;
    const matchers = {
      windows: [/\.msi$/i, /\.exe$/i],
      macos: [/universal.*\.dmg$/i, /\.dmg$/i],
      linux: [/\.appimage$/i, /\.deb$/i],
      android: [/\.apk$/i],
      ios: [/\.ipa$/i],
    };
    const list = matchers[platformId];
    if (!list) return null;
    for (const rx of list) {
      const found = assets.find((a) => rx.test(a.name || '') && /^https:\/\//.test(a.browser_download_url || ''));
      if (found) return found;
    }
    return null;
  }

  function updateHeroDownloadCta() {
    const cta = document.getElementById('hero-download-cta');
    const label = document.getElementById('hero-download-label');
    const meta = document.getElementById('hero-os-detected');
    if (!cta || !label || !meta) return;

    const matchedAsset = pickAssetForPlatform(latestReleaseState.assets, DETECTED_OS.id);
    if (matchedAsset) {
      cta.setAttribute('href', matchedAsset.browser_download_url);
      label.textContent = `Download for ${DETECTED_OS.label}`;
      meta.textContent = `Recommended: ${matchedAsset.name} (${latestReleaseState.tag})`;
    } else if (DETECTED_OS.id === 'ios') {
      cta.setAttribute('href', '#download');
      label.textContent = 'Get AURA for iOS / Web';
      meta.textContent = `Detected ${DETECTED_OS.label} · Use Web App offline or inspect release builds`;
    } else {
      cta.setAttribute('href', '#download');
      label.textContent = DETECTED_OS.id === 'web' ? 'Download AURA' : `Download for ${DETECTED_OS.label}`;
      meta.textContent = `Detected ${DETECTED_OS.label} (${DETECTED_OS.ext}) · ${latestReleaseState.tag}`;
    }
  }

  /* ------------------------------------------------------------------------
     24 Apps Directory + Search + Detail Modal
     ------------------------------------------------------------------------ */
  function renderApps() {
    const grid = document.getElementById('apps-grid');
    const countNote = document.getElementById('apps-count-note');
    if (!grid || !countNote) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = APPS.filter((app) => {
      const matchesCat = activeCategory === 'all' || app.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = `${app.name} ${app.desc} ${CATEGORY_LABELS[app.category]} ${app.features.join(' ')} ${app.flow}`.toLowerCase();
      return haystack.includes(q);
    });

    countNote.textContent = `Showing ${filtered.length} of ${APPS.length} apps`;

    grid.textContent = '';
    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = `No apps matched “${searchQuery.trim()}”. Try clearing the search or choosing All (24).`;
      grid.appendChild(empty);
      return;
    }

    const frag = document.createDocumentFragment();
    filtered.forEach((app) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'app-card';
      btn.setAttribute('data-app-id', app.id);
      btn.setAttribute('aria-label', `${app.name} — view details`);
      btn.innerHTML = `
        <div class="app-card-top">
          <span class="app-icon-box ${app.category}">${iconSvg(app.icon, 19)}</span>
          <span class="app-cat-text">${CATEGORY_LABELS[app.category]}</span>
        </div>
        <span class="app-card-title">${app.name}</span>
        <span class="app-card-desc">${app.desc}</span>
        <span class="app-card-link">Details ${iconSvg('arrowRight', 14)}</span>
      `;
      btn.addEventListener('click', () => openAppModal(app, btn));
      frag.appendChild(btn);
    });
    grid.appendChild(frag);
  }

  function initAppsDirectory() {
    const tabs = document.querySelectorAll('#app-category-tabs .tab-btn');
    const searchInput = document.getElementById('app-search-input');
    const clearBtn = document.getElementById('app-search-clear');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        activeCategory = tab.getAttribute('data-cat') || 'all';
        tabs.forEach((t) => t.setAttribute('aria-selected', t === tab ? 'true' : 'false'));
        renderApps();
      });
    });

    if (searchInput && clearBtn) {
      searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value;
        clearBtn.classList.toggle('visible', searchQuery.length > 0);
        renderApps();
      });
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        clearBtn.classList.remove('visible');
        searchInput.focus();
        renderApps();
      });
    }

    renderApps();
  }

  function openAppModal(app, triggerEl) {
    const modal = document.getElementById('app-modal');
    const iconBox = document.getElementById('app-modal-icon');
    const titleEl = document.getElementById('app-modal-title');
    const catEl = document.getElementById('app-modal-category');
    const summaryEl = document.getElementById('app-modal-summary');
    const featuresEl = document.getElementById('app-modal-features');
    const dataEl = document.getElementById('app-modal-data');
    const flowEl = document.getElementById('app-modal-flow');
    const closeBtn = document.getElementById('app-modal-close');
    if (!modal || !iconBox || !titleEl || !catEl || !summaryEl || !featuresEl || !dataEl || !flowEl) return;

    lastFocusedEl = triggerEl || document.activeElement;

    iconBox.className = `app-icon-box ${app.category}`;
    iconBox.innerHTML = iconSvg(app.icon, 20);
    titleEl.textContent = app.name;
    catEl.textContent = CATEGORY_LABELS[app.category];
    summaryEl.textContent = app.desc;

    featuresEl.textContent = '';
    app.features.forEach((feat) => {
      const li = document.createElement('li');
      li.textContent = feat;
      featuresEl.appendChild(li);
    });

    dataEl.textContent = app.data;
    flowEl.textContent = app.flow;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function initModals() {
    const appModal = document.getElementById('app-modal');
    const appClose = document.getElementById('app-modal-close');
    const appCta = document.getElementById('app-modal-cta');
    const lbModal = document.getElementById('lightbox-modal');
    const lbClose = document.getElementById('lightbox-close');
    const lbPrev = document.getElementById('lightbox-prev');
    const lbNext = document.getElementById('lightbox-next');

    if (appClose) appClose.addEventListener('click', () => closeModal('app-modal'));
    if (appCta) appCta.addEventListener('click', () => closeModal('app-modal'));
    if (appModal) {
      appModal.addEventListener('click', (e) => {
        if (e.target === appModal) closeModal('app-modal');
      });
    }

    if (lbClose) lbClose.addEventListener('click', () => closeModal('lightbox-modal'));
    if (lbModal) {
      lbModal.addEventListener('click', (e) => {
        if (e.target === lbModal) closeModal('lightbox-modal');
      });
    }
    if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
    if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('app-modal');
        closeModal('lightbox-modal');
      }
      if (lbModal && lbModal.classList.contains('open')) {
        if (e.key === 'ArrowLeft') stepLightbox(-1);
        if (e.key === 'ArrowRight') stepLightbox(1);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Screenshots Gallery with Graceful PNG Auto-Fallback + Lightbox
     ------------------------------------------------------------------------ */
  function buildMockPreviewNode(screen, version, device) {
    const frame = document.createElement('div');
    frame.className = `device-frame ${device}`;

    const chrome = document.createElement('div');
    chrome.className = 'device-chrome';
    const leftLabel = document.createElement('span');
    leftLabel.textContent = device === 'mobile' ? 'AURA' : `AURA · ${screen.title}`;
    const rightLabel = document.createElement('span');
    rightLabel.textContent = SCREENSHOT_VERSIONS[version] || 'Latest';
    chrome.appendChild(leftLabel);
    chrome.appendChild(rightLabel);
    frame.appendChild(chrome);

    const screenBox = document.createElement('div');
    screenBox.className = 'device-screen';

    // Real PNG path check with seamless fallback to the built-in UI preview card
    const imgPath = `${SITE_CONFIG.screenshotsDir}/${screen.key}-${version}-${device}.png`;
    const fallback = document.createElement('div');
    fallback.className = 'mock-ui';

    const head = document.createElement('div');
    head.className = 'mock-head';
    const headTitle = document.createElement('span');
    headTitle.textContent = screen.title;
    const headBadge = document.createElement('span');
    headBadge.textContent = screen.badge;
    head.appendChild(headTitle);
    head.appendChild(headBadge);
    fallback.appendChild(head);

    const barsWrap = document.createElement('div');
    barsWrap.className = 'mock-bar-group';
    screen.bars.forEach((pct, idx) => {
      const bar = document.createElement('div');
      bar.className = idx === 2 ? 'mock-bar muted' : 'mock-bar';
      bar.style.height = `${pct}%`;
      barsWrap.appendChild(bar);
    });
    fallback.appendChild(barsWrap);

    screen.rows.forEach((row) => {
      const item = document.createElement('div');
      item.className = 'mock-item';
      const strong = document.createElement('strong');
      strong.textContent = row.k;
      const em = document.createElement('em');
      em.textContent = row.v;
      item.appendChild(strong);
      item.appendChild(em);
      fallback.appendChild(item);
    });

    const img = document.createElement('img');
    img.className = 'shot-img';
    img.alt = `AURA ${screen.title} (${SCREENSHOT_VERSIONS[version]} · ${device})`;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.style.display = 'none';
    img.addEventListener('load', () => {
      img.style.display = 'block';
      fallback.style.display = 'none';
    });
    img.addEventListener('error', () => {
      img.remove();
      fallback.style.display = 'flex';
    });
    img.src = imgPath;

    screenBox.appendChild(img);
    screenBox.appendChild(fallback);
    frame.appendChild(screenBox);
    return frame;
  }

  function renderGallery() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;
    grid.setAttribute('data-device', activeShotDevice);
    grid.textContent = '';

    SCREENSHOT_SCREENS.forEach((screen, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'shot-card';
      card.setAttribute('aria-label', `Enlarge ${screen.title} preview`);

      const stage = document.createElement('div');
      stage.className = 'shot-stage';
      stage.appendChild(buildMockPreviewNode(screen, activeShotVersion, activeShotDevice));

      const meta = document.createElement('div');
      meta.className = 'shot-meta';
      const copy = document.createElement('div');
      const h3 = document.createElement('h3');
      h3.textContent = screen.title;
      const p = document.createElement('p');
      p.textContent = screen.caption;
      copy.appendChild(h3);
      copy.appendChild(p);

      const enlarge = document.createElement('span');
      enlarge.className = 'shot-enlarge';
      enlarge.textContent = 'Enlarge';

      meta.appendChild(copy);
      meta.appendChild(enlarge);

      card.appendChild(stage);
      card.appendChild(meta);
      card.addEventListener('click', () => openLightbox(idx, card));
      grid.appendChild(card);
    });
  }

  function openLightbox(index, triggerEl) {
    lightboxIndex = (index + SCREENSHOT_SCREENS.length) % SCREENSHOT_SCREENS.length;
    lastFocusedEl = triggerEl || document.activeElement;
    renderLightboxContent();

    const modal = document.getElementById('lightbox-modal');
    const closeBtn = document.getElementById('lightbox-close');
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function stepLightbox(delta) {
    lightboxIndex = (lightboxIndex + delta + SCREENSHOT_SCREENS.length) % SCREENSHOT_SCREENS.length;
    renderLightboxContent();
  }

  function renderLightboxContent() {
    const screen = SCREENSHOT_SCREENS[lightboxIndex];
    const titleEl = document.getElementById('lightbox-title');
    const subEl = document.getElementById('lightbox-subtitle');
    const stage = document.getElementById('lightbox-stage');
    const capEl = document.getElementById('lightbox-caption');
    const counter = document.getElementById('lightbox-counter');
    if (!titleEl || !subEl || !stage || !capEl || !counter) return;

    titleEl.textContent = screen.title;
    subEl.textContent = `${SCREENSHOT_VERSIONS[activeShotVersion]} · ${activeShotDevice.charAt(0).toUpperCase() + activeShotDevice.slice(1)}`;
    capEl.textContent = screen.caption;
    counter.textContent = `${lightboxIndex + 1} / ${SCREENSHOT_SCREENS.length}`;
    stage.textContent = '';
    stage.appendChild(buildMockPreviewNode(screen, activeShotVersion, activeShotDevice));
  }

  function initScreenshots() {
    const vTabs = document.querySelectorAll('#shot-version-tabs .tab-btn');
    const dTabs = document.querySelectorAll('#shot-device-tabs .tab-btn');

    vTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeShotVersion = btn.getAttribute('data-version') || 'latest';
        vTabs.forEach((b) => b.setAttribute('aria-selected', b === btn ? 'true' : 'false'));
        renderGallery();
      });
    });

    dTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeShotDevice = btn.getAttribute('data-device') || 'mobile';
        dTabs.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        renderGallery();
      });
    });

    renderGallery();
  }

  /* ------------------------------------------------------------------------
     Download Center + GitHub Releases Live Integration + Changelog Accordion
     ------------------------------------------------------------------------ */
  function renderPlatformCards(assets) {
    const grid = document.getElementById('platform-grid');
    if (!grid) return;

    const platforms = [
      {
        id: 'windows',
        name: 'Windows',
        desc: '64-bit native desktop installers (.msi and .exe) with offline storage.',
        fallbackLabel: 'Windows Releases',
      },
      {
        id: 'macos',
        name: 'macOS',
        desc: 'Universal Apple Silicon & Intel desktop bundle (.dmg).',
        fallbackLabel: 'macOS Releases',
      },
      {
        id: 'linux',
        name: 'Linux',
        desc: 'Portable .AppImage and Debian/Ubuntu .deb packages.',
        fallbackLabel: 'Linux Releases',
      },
      {
        id: 'android',
        name: 'Android / Web',
        desc: 'Signed Android .apk package or launch the offline-capable Web App.',
        fallbackLabel: 'Android Releases',
      },
    ];

    grid.textContent = '';
    platforms.forEach((p) => {
      const card = document.createElement('article');
      const isRec = DETECTED_OS.id === p.id || (DETECTED_OS.id === 'ios' && p.id === 'android');
      card.className = isRec ? 'platform-card recommended' : 'platform-card';

      const top = document.createElement('div');
      top.className = 'platform-top';
      const h3 = document.createElement('h3');
      h3.textContent = p.name;
      top.appendChild(h3);
      if (isRec) {
        const rec = document.createElement('span');
        rec.className = 'platform-rec';
        rec.textContent = 'Your device';
        top.appendChild(rec);
      }

      const desc = document.createElement('p');
      desc.className = 'platform-files';
      const matched = pickAssetForPlatform(assets, p.id);
      desc.textContent = matched ? `${matched.name} · Ready to download` : p.desc;

      const actions = document.createElement('div');
      actions.className = 'platform-actions';

      const primary = document.createElement('a');
      primary.className = isRec ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
      primary.href = matched ? matched.browser_download_url : URLS.releasesUrl;
      if (!matched) {
        primary.target = '_blank';
        primary.rel = 'noopener noreferrer';
      }
      primary.innerHTML = `${iconSvg('download', 14)}<span>${matched ? 'Download' : p.fallbackLabel}</span>`;
      actions.appendChild(primary);

      if (p.id === 'android') {
        const webLink = document.createElement('a');
        webLink.className = 'btn btn-ghost btn-sm';
        webLink.href = URLS.webAppUrl;
        webLink.textContent = 'Web App';
        actions.appendChild(webLink);
      }

      card.appendChild(top);
      card.appendChild(desc);
      card.appendChild(actions);
      grid.appendChild(card);
    });
  }

  function parseReleaseGroups(bodyText) {
    if (!bodyText || typeof bodyText !== 'string') return [];
    const lines = bodyText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const items = [];
    lines.forEach((line) => {
      const cleaned = line.replace(/^[-*•]\s*/, '').replace(/^#+\s*/, '').trim();
      if (cleaned && cleaned.length < 220) items.push(cleaned);
    });
    if (items.length === 0) return [];
    return [{ heading: 'Release Highlights', items: items.slice(0, 8) }];
  }

  function renderChangelog(entries) {
    const list = document.getElementById('changelog-list');
    if (!list) return;
    list.textContent = '';

    entries.forEach((entry, idx) => {
      const item = document.createElement('div');
      item.className = 'accordion-item';
      item.setAttribute('data-open', idx === 0 ? 'true' : 'false');

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'accordion-trigger';
      btn.setAttribute('aria-expanded', idx === 0 ? 'true' : 'false');

      const main = document.createElement('span');
      main.className = 'accordion-trigger-main';
      const title = document.createElement('span');
      title.textContent = entry.title || entry.tag;
      const meta = document.createElement('span');
      meta.className = 'accordion-meta';
      meta.textContent = `${entry.tag} · ${entry.date}`;
      main.appendChild(title);
      main.appendChild(meta);

      const chev = document.createElement('span');
      chev.className = 'accordion-chevron';
      chev.innerHTML = iconSvg('chevronDown', 18);

      btn.appendChild(main);
      btn.appendChild(chev);

      const panel = document.createElement('div');
      panel.className = 'accordion-panel';

      const notes = document.createElement('div');
      notes.className = 'changelog-notes';
      const groups = entry.groups && entry.groups.length > 0 ? entry.groups : FALLBACK_CHANGELOG[0].groups;
      groups.forEach((g) => {
        const grp = document.createElement('div');
        grp.className = 'changelog-group';
        const h4 = document.createElement('h4');
        h4.textContent = g.heading;
        const ul = document.createElement('ul');
        g.items.forEach((text) => {
          const li = document.createElement('li');
          li.textContent = text;
          ul.appendChild(li);
        });
        grp.appendChild(h4);
        grp.appendChild(ul);
        notes.appendChild(grp);
      });

      panel.appendChild(notes);

      btn.addEventListener('click', () => {
        const open = item.getAttribute('data-open') === 'true';
        item.setAttribute('data-open', String(!open));
        btn.setAttribute('aria-expanded', String(!open));
      });

      item.appendChild(btn);
      item.appendChild(panel);
      list.appendChild(item);
    });
  }

  function formatReleaseDate(iso) {
    try {
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return 'Recent release';
      return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    } catch (_) {
      return 'Recent release';
    }
  }

  async function initDownloadsAndReleases() {
    renderPlatformCards([]);
    renderChangelog(FALLBACK_CHANGELOG);
    updateHeroDownloadCta();

    const titleEl = document.getElementById('release-title');
    const dateEl = document.getElementById('release-date');
    const statusEl = document.getElementById('release-status');
    const navBadge = document.getElementById('nav-version-badge');
    const drawerBadge = document.getElementById('drawer-version-badge');

    try {
      const res = await fetch(URLS.apiReleasesUrl, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const releases = await res.json();
      if (!Array.isArray(releases) || releases.length === 0) {
        if (statusEl) statusEl.textContent = 'Using baseline release info (no published GitHub releases yet)';
        return;
      }

      const latest = releases[0];
      const tag = typeof latest.tag_name === 'string' && latest.tag_name.trim() ? latest.tag_name.trim() : SITE_CONFIG.defaultVersion;
      const assets = Array.isArray(latest.assets) ? latest.assets : [];

      latestReleaseState = { tag, assets };

      if (navBadge) navBadge.textContent = tag;
      if (drawerBadge) drawerBadge.textContent = tag;
      if (titleEl) titleEl.textContent = latest.name ? `${latest.name}` : `AURA ${tag} — Latest Release`;
      if (dateEl) dateEl.textContent = formatReleaseDate(latest.published_at || latest.created_at);
      if (statusEl) statusEl.textContent = `${assets.length} downloadable ${assets.length === 1 ? 'asset' : 'assets'} on GitHub`;

      updateHeroDownloadCta();
      renderPlatformCards(assets);

      const mapped = releases.map((r) => ({
        tag: r.tag_name || 'Release',
        date: formatReleaseDate(r.published_at || r.created_at),
        title: r.name || `AURA ${r.tag_name || ''}`.trim(),
        groups: parseReleaseGroups(r.body),
      }));
      if (mapped.length > 0) renderChangelog(mapped);
    } catch (_) {
      if (statusEl) statusEl.textContent = 'Showing cached release notes (GitHub API unavailable or rate-limited)';
    }
  }

  /* ------------------------------------------------------------------------
     FAQ Accordion
     ------------------------------------------------------------------------ */
  function initFaq() {
    const list = document.getElementById('faq-list');
    if (!list) return;
    list.textContent = '';

    FAQ_ITEMS.forEach((entry, idx) => {
      const item = document.createElement('div');
      item.className = 'accordion-item';
      item.setAttribute('data-open', idx === 0 ? 'true' : 'false');

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'accordion-trigger';
      btn.setAttribute('aria-expanded', idx === 0 ? 'true' : 'false');

      const text = document.createElement('span');
      text.textContent = entry.q;
      const chev = document.createElement('span');
      chev.className = 'accordion-chevron';
      chev.innerHTML = iconSvg('chevronDown', 18);

      btn.appendChild(text);
      btn.appendChild(chev);

      const panel = document.createElement('div');
      panel.className = 'accordion-panel';
      const p = document.createElement('p');
      p.textContent = entry.a;
      panel.appendChild(p);

      btn.addEventListener('click', () => {
        const open = item.getAttribute('data-open') === 'true';
        item.setAttribute('data-open', String(!open));
        btn.setAttribute('aria-expanded', String(!open));
      });

      item.appendChild(btn);
      item.appendChild(panel);
      list.appendChild(item);
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  wireSiteLinks();
  initTheme();
  initMobileDrawer();
  initAppsDirectory();
  initModals();
  initScreenshots();
  initDownloadsAndReleases();
  initFaq();
})();
