/* RedSling Builder prototype: all state and copy. Exported from the design file. */
const SAMPLE = 'Create a web dashboard for admins and a mobile app for drivers. Admins assign deliveries and track vehicles on Google Maps. Drivers upload proof photos and get push notifications.';
const WORDS = {
  users: [['Admin', 'admins?'], ['Drivers', 'drivers?|delivery partners?'], ['Customers', 'customers?|clients?'], ['Staff', 'staff|workers?|employees?'], ['Managers', 'managers?|supervisors?|hr'], ['Students', 'students?'], ['Restaurants', 'restaurants?']],
  data: [['Deliveries', 'deliver(?:y|ies)(?! partner)|shipments?'], ['Vehicles', 'vehicles?|trucks?'], ['Orders', 'orders?'], ['Stock', 'stock|inventory'], ['Bookings', 'bookings?|appointments?'], ['Products', 'products?'], ['Attendance', 'attendance|leaves?'], ['Payroll', 'payroll|salary|salaries'], ['Flights', 'flights?']],
  links: [['Maps', 'google maps|live map|gps'], ['Notifications', 'push notifications?|notifications?'], ['Photo upload', 'photos?|pictures?|images?'], ['Payments', 'pay online|payments?'], ['Barcode scanner', 'barcodes?|qr codes?'], ['Excel export', 'excel']]
};
const WEB = 'web(?: ?(?:app(?:lication)?|site|dashboard|portal))?|dashboard|portal';
const MOB = 'mobile(?: app(?:lication)?)?|android|ios|iphone';
const rx = (p, f) => new RegExp('\\b(?:' + p + ')\\b', f || 'i');
const ALL = [WEB, MOB].concat(...Object.values(WORDS).map(l => l.map(w => w[1]))).join('|');
const TITLES = { type: 'Web or mobile?', users: 'Who uses it?', data: 'What does it track?', links: 'What should it include?' };
const ACTION = '#18181b';
const OPENERS = [
  { text: 'Create a mobile app for ', ideas: [['drivers to see their deliveries', ' and upload proof photos.'], ['customers to book a time', ' and get notifications.'], ['staff to request leave', ' and see their attendance.']] },
  { text: 'Create a web app for ', ideas: [['my team to track stock', ' and get an alert when it runs low.'], ['managers to approve leave', ' and export attendance to Excel.'], ['customers to order products', ' and make payments.']] },
  { text: 'Create a website like ', ideas: [['an online store', ', where customers order products and make payments.'], ['a booking site', ', where customers choose a time and staff see their bookings.'], ['a job board', ', where companies post jobs and people apply.']] }
];
const CREW = [['Priya Nair', '6 people', 'RS-106'], ['Tom Ellis', '3 people', 'RS-105'], ['Priya Nair', '4 people', 'RS-104'], ['Mei Lin', '2 people', 'RS-103'], ['Tom Ellis', '5 people', 'RS-102'], ['Mei Lin', '2 people', 'RS-101']].map(([owner, team, code]) => ({ owner, team, code }));
const OLD = [
  ['Fleet dashboard', 'Assign deliveries and follow vehicles', 'web', 'Edited today'],
  ['Staff leave', 'Leave requests and approvals for the office', 'web', 'Edited yesterday'],
  ['Stock counter', 'Scan and update warehouse stock', 'mobile', 'Edited 18 Dec 2026'],
  ['Salon bookings', 'Customers book a time, staff see their day', 'web', 'Edited 9 Dec 2026'],
  ['Site inspections', 'Checklists and photos from the field', 'mobile', 'Edited 27 Nov 2026'],
  ['Event sign-up', 'Registration for the 2025 open day', 'web', 'Edited 3 Nov 2025', true]
].map(([name, about, type, when, archived], id) => ({ id, name, about, type, when, archived: !!archived, ...CREW[id] }));

const I = {"wait": "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Z", "spin": "M232,128a104,104,0,0,1-208,0c0-41,23.81-78.36,60.66-95.27a8,8,0,0,1,6.68,14.54C60.15,61.59,40,93.27,40,128a88,88,0,0,0,176,0c0-34.73-20.15-66.41-51.34-80.73a8,8,0,0,1,6.68-14.54C208.19,49.64,232,87,232,128Z", "ok": "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z", "err": "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm-8,56a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm8,104a12,12,0,1,1,12-12A12,12,0,0,1,128,184Z", "info": "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z", "off": "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z", "help": "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm39.1,131.79a47.84,47.84,0,0,0,0-55.58l28.5-28.49a87.83,87.83,0,0,1,0,112.56ZM96,128a32,32,0,1,1,32,32A32,32,0,0,1,96,128Zm88.28-67.6L155.79,88.9a47.84,47.84,0,0,0-55.58,0L71.72,60.4a87.83,87.83,0,0,1,112.56,0ZM60.4,71.72l28.5,28.49a47.84,47.84,0,0,0,0,55.58L60.4,184.28a87.83,87.83,0,0,1,0-112.56ZM71.72,195.6l28.49-28.5a47.84,47.84,0,0,0,55.58,0l28.49,28.5a87.83,87.83,0,0,1-112.56,0Z", "web": "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V88H40V56Zm0,144H40V104H216v96Z", "mobile": "M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z", "ask": "M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z", "pen": "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z"};
// Error red is deeper and browner than the logo red, always with an icon and never on a button.
const TONE = { ok: '#1f8a53', err: '#b42318', info: '#5f5f66', off: '#b42318' };
const NOLOGIN = '(?:with )?(?:no|without)(?: a| any)? (?:log ?ins?|sign ?ups?|accounts?)', OWN = '(?:only )?(?:their|his|her) own \\w+';
const WHO = [['Customers', 'customers'], ['My team', 'my staff'], ['Drivers', 'drivers'], ['Managers', 'managers'], ['Students', 'students']];
const DO = [['Make bookings', 'make bookings'], ['Place orders', 'place orders'], ['Track stock', 'track stock'], ['Request leave', 'request leave'], ['See deliveries', 'see their deliveries']];
const WHERE = [['Web app', 'web app'], ['Mobile app', 'mobile app']];
const GOALS = [['Take bookings', 'take bookings'], ['Sell products', 'sell products'], ['Track stock', 'track stock'], ['Manage staff leave', 'manage staff leave'], ['Follow deliveries', 'follow deliveries'], ['Take payments', 'take payments']];
const NOTES = [
  { id: 1, kind: 'ok', title: 'Fleet dashboard is ready', when: 'Today, 9:40', unread: true },
  { id: 2, kind: 'err', title: 'Stock counter didn\u2019t build', when: 'Today, 9:12', unread: true },
  { id: 3, kind: 'info', title: 'Mei Lin joined Salon bookings', when: 'Yesterday' },
  { id: 4, kind: 'info', title: 'AI credits reset on 1 January', when: '21 Dec' }
];
const OKFILE = /\.(png|jpe?g|gif|webp|svg|heic|pdf|docx?|xlsx?|csv|pptx?|txt|md)$/i;
const and = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1];

// Every line names something from the user's own plan. In the product each step must come from a real build event.
const STEPS = ({ users, data, links, kind, shared }) => [
  { now: 'Reading your plan', done: 'Plan read', got: '', subs: ['Finding who will use it', 'Finding what it keeps track of'] },
  shared ? { now: 'Connecting the shared database', done: 'Shared database connected', got: shared, subs: ['Matching records with ' + shared, 'Checking who can change them'] }
    : { now: 'Structuring the database', done: 'Database ready', got: data.join(', '), subs: [data.length ? 'Creating tables for ' + and(data).toLowerCase() : 'Creating the first table', 'Linking related records'] },
  users.length && { now: 'Setting up logins', done: 'Logins ready', got: users.join(', '), subs: ['Creating logins for ' + and(users).toLowerCase(), 'Deciding what each person can see'] },
  { now: 'Designing the pages', done: 'Pages ready', got: kind, subs: ['Laying out the main pages', 'Adding forms and lists'] },
  links.length && { now: 'Adding features', done: 'Features added', got: links.join(', '), subs: links.map(l => 'Adding ' + l.toLowerCase()) },
  { now: 'Testing everything', done: 'Tested', got: '', subs: ['Opening every page', 'Trying the main tasks'] }
].filter(Boolean);
const spot = (steps, n) => { let i = 0; while (i < steps.length && n >= steps[i].subs.length) n -= steps[i++].subs.length; return [i, n]; };

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.box = null;
    this.picker = null;
    this.linkBox = null;
    this.plus = null;
    this.state = { projects: OLD, query: '', shelf: 'active', row: null, me: false, meNote: '', draft: null, toast: null, pop: null, stage: 0, job: null, running: false, slow: false, notes: NOTES, noteOpen: false, noCredits: false, exp: 'new', method: null, ...this.seed(props.screen ?? 'newer user') };
  }
  seed(s) {
    const base = { view: 'prompt', text: '', seen: '', type: null, ov: {}, name: null, menu: null, db: 'new', shared: false, second: false, from: 'prompt', checked: false, tried: false, files: [], addOpen: false, linkOpen: false, link: '', issue: null, help: false, pick: { who: null, what: [], where: null }, goals: [], agreed: null, nudge: false, fileErr: '', owner: null, tap: { who: [], what: [], where: null }, tapped: '', unsure: false, dbOpen: false };
    if (s === 'start') return base;
    if (s === 'projects') return { ...base, view: 'home' };
    const taps = { who: ['Customers'], what: ['Make bookings'], where: 'Mobile app' }, booked = 'Create a mobile app for customers to make bookings.';
    if (s === 'newer user') return base;
    if (s === 'tapped') return { ...base, text: booked, tap: taps, tapped: booked };
    if (s === 'experienced user') return { ...base, view: 'manual', from: 'manual', exp: 'old' };
    if (s === 'simple database' || s === 'database open') return { ...base, text: booked, seen: booked, checked: true, view: 'plan', tap: taps, tapped: booked, dbOpen: s === 'database open' };
    const say = text => ({ ...base, text, seen: text, checked: true });
    const salon = 'Create a mobile app for my salon, where customers make bookings and staff see their day.';
    if (s === 'help') return { ...base, help: true, pick: { who: 'Customers', what: ['Make bookings'], where: null } };
    if (s === 'vague') return { ...say('app for my shop'), goals: ['Sell products'] };
    if (s === 'conflict') return say('Create a web app for my shop with no login, where customers see only their own orders.');
    if (s === 'draft') return { ...base, view: 'home', draft: { ...base, text: salon, view: 'prompt' } };
    if (s === 'ai error') return { ...base, text: salon, issue: 'ai' };
    if (s === 'no credits') return { ...base, text: salon, issue: 'credits', noCredits: true };
    if (s === 'file error') return { ...base, text: salon, files: [{ id: 'a', name: 'salon-front.jpg', kind: 'Image' }], fileErr: 'salon-tour.mov can\u2019t be added. Use images, PDF, Office or text files.' };
    if (s === 'missing fields') return { ...base, view: 'manual', from: 'manual', tried: true };
    if (s === 'notifications') return { ...base, view: 'home', noteOpen: true };
    if (s === 'toast') return { ...base, view: 'home', projects: OLD.map(p => p.id === 4 ? { ...p, archived: true } : p), toast: { kind: 'ok', text: 'Site inspections archived', act: { label: 'Undo', run: () => this.shelve(4, false) } } };
    const full = { ...base, text: SAMPLE, seen: SAMPLE, checked: true };
    if (s === 'manual') return { ...full, view: 'manual', type: 'web', from: 'manual' };
    if (s === 'database') return { ...full, view: 'plan', type: 'mobile', name: 'Driver app', db: 'share', second: true };
    const web = { name: 'Deliveries web app', type: 'web' };
    if (s === 'building' || s === 'slow build') return { ...full, view: 'plan', type: 'web', pop: 'building', stage: s === 'building' ? 6 : 9, slow: s === 'slow build', running: true, job: web };
    if (s === 'in background') return { ...full, view: 'home', type: 'web', stage: 2, running: true, job: web };
    if (s === 'success') return { ...full, view: 'done', type: 'web', pop: s, job: web };
    if (s === 'build failed') return { ...full, view: 'plan', type: 'mobile', name: 'Driver app', db: 'share', shared: true, second: true, pop: 'failed', stage: 4, job: { name: 'Driver app', type: 'mobile' } };
    return full;
  }
  componentDidMount() {
    this.offline = () => this.say('off', 'You\u2019re offline. Your text is safe.');
    this.online = () => this.say('ok', 'Back online');
    try { window.addEventListener('offline', this.offline); window.addEventListener('online', this.online); } catch (e) {}
    let calm = false; try { calm = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    if ((this.props.screen ?? 'newer user') === 'building' && !calm) this.demo = setInterval(() => { if (this.state.pop === 'building') this.setState(p => ({ stage: (p.stage + 1) % this.total })); }, 1500);
  }
  say(kind, text, act) {
    clearTimeout(this.toastTimer);
    this.setState({ toast: { kind, text, act } });
    if (TONE[kind] !== TONE.err) this.toastTimer = setTimeout(() => this.setState({ toast: null }), act ? 8000 : 5000);
  }
  shelve(id, archived) {
    const p = this.state.projects.find(x => x.id === id);
    this.setState(o => ({ projects: o.projects.map(x => x.id === id ? { ...x, archived } : x), row: null }));
    this.say('ok', p.name + (archived ? ' archived' : ' restored'), { label: 'Undo', run: () => this.shelve(id, !archived) });
  }
  build(job) {
    clearTimeout(this.work); clearInterval(this.demo);
    this.focusPop = true;
    this.setState({ pop: 'building', stage: 0, job, toast: null, running: true, slow: false, draft: null });
    const total = job.steps.reduce((n, x) => n + x.subs.length, 0);
    const tick = n => {
      clearTimeout(this.late);
      this.late = setTimeout(() => this.setState({ slow: true }), 20000);
      this.work = setTimeout(() => { if (n < total) { this.setState({ stage: n, slow: false }); tick(n + 1); } else this.finish(job); }, 900);
    };
    tick(1);
  }
  finish(job) {
    clearTimeout(this.late);
    const watching = this.state.pop === 'building';
    this.setState(o => ({ running: false, slow: false, projects: [job, ...o.projects], notes: [{ id: job.id, kind: 'ok', title: job.name + ' is ready', when: 'Just now', unread: !watching }, ...o.notes], ...(watching ? { pop: 'success', view: o.view === 'plan' ? 'done' : o.view } : {}) }));
    if (!watching) this.say('ok', job.name + ' is ready');
  }
  componentDidUpdate(prev) {
    if (prev && prev.screen !== this.props.screen) this.setState(this.seed(this.props.screen ?? 'newer user'));
  }
  componentWillUnmount() {
    [this.toastTimer, this.work, this.idle, this.late].forEach(clearTimeout); clearInterval(this.demo);
    try { window.removeEventListener('offline', this.offline); window.removeEventListener('online', this.online); } catch (e) {}
  }
  // Typing stays quiet: nothing is read until the user presses Continue.
  setText(text) {
    clearTimeout(this.idle);
    this.idle = setTimeout(() => { const o = this.state; if (o.view === 'prompt' && !o.checked && o.text.trim().length < 40) this.setState({ nudge: true }); }, 20000);
    this.setState({ issue: null, help: false, agreed: null, nudge: false });
    this.setState(text.trim() || this.state.view !== 'prompt' ? { text } : { tap: { who: [], what: [], where: null }, tapped: '', text, seen: '', checked: false, menu: null, type: null, ov: {}, name: null });
  }
  found(kind) {
    return this.state.ov[kind] ?? WORDS[kind].filter(w => rx(w[1]).test(this.state.seen)).map(w => w[0]);
  }
  renderVals() {
    const s = this.state;
    const set = v => this.setState(v);
    const web = rx(WEB).test(s.seen), mob = rx(MOB).test(s.seen);
    const both = web && mob;
    const type = s.type ?? (both ? null : web ? 'web' : mob ? 'mobile' : null);
    const typeName = { web: 'Web app', mobile: 'Mobile app' };
    const users = this.found('users'), data = this.found('data'), links = this.found('links');
    const has = s.text.trim() !== '';
    const settled = s.seen === s.text;
    const sel = on => ({ on, bg: on ? '#18181b' : 'linear-gradient(180deg, #ffffff, #f4f4f5)', ink: on ? '#ffffff' : '#18181b', edge: on ? '#18181b' : '#c9c9ce' });
    const list = (kind) => WORDS[kind].map(w => {
      const cur = this.found(kind), on = cur.includes(w[0]);
      return { label: w[0], ...sel(on), pick: () => set({ ov: { ...s.ov, [kind]: on ? cur.filter(x => x !== w[0]) : [...cur, w[0]] } }) };
    });
    const chip = (id, label, vals, empty) => ({ label, value: vals.length > 3 ? vals.slice(0, 3).join(', ') + ' +' + (vals.length - 3) : vals.join(', ') || empty,
      open: s.menu === id, dash: vals.length ? 'solid' : 'dashed', edge: s.menu === id ? '#18181b' : vals.length ? '#cfcfd4' : '#77777b', bg: s.menu === id ? '#e4e4e7' : vals.length ? '#f4f4f5' : 'transparent',
      toggle: () => set({ menu: s.menu === id ? null : id }) });
    const platforms = [['web', 'Web app', 'Opens in a browser on any device'], ['mobile', 'Mobile app', 'Installed on a phone']].map(([k, label, hint]) => ({ label, hint, ...sel(type === k), ...(s.tried && !type ? { edge: '#b42318' } : {}), pick: () => set({ type: k, menu: null }) }));

    const clash = rx(NOLOGIN).test(s.seen) && rx(OWN).test(s.seen) && !s.agreed;
    const vague = !users.length && !data.length && !links.length;
    const problem = s.view !== 'prompt' ? null : s.help ? 'help' : s.issue ? s.issue : !s.checked || !settled ? null : clash ? 'clash' : vague ? 'vague' : null;
    const segs = [];
    let i = 0;
    if (s.checked && settled) for (const m of s.text.matchAll(rx(problem === 'clash' ? NOLOGIN + '|' + OWN : !s.menu ? ALL : s.menu === 'type' ? WEB + '|' + MOB : WORDS[s.menu].map(w => w[1]).join('|'), 'gi'))) {
      if (m.index > i) segs.push({ t: s.text.slice(i, m.index), ink: 'inherit', bg: 'transparent', line: 'none' });
      segs.push({ t: m[0], ink: '#18181b', ...(problem === 'clash' ? { bg: '#fde5b0', line: '0 0 0 2px #fde5b0' } : { bg: '#e2e2e6', line: '0 0 0 2px #e2e2e6' }) });
      i = m.index + m[0].length;
    }
    segs.push({ t: s.text.slice(i) + '\u200b', ink: 'inherit', bg: 'transparent', line: 'none' });

    const guess = data[0] ? data[0] + ' ' + (type === 'web' ? 'web app' : type === 'mobile' ? 'mobile app' : 'app') : '';
    const name = s.name ?? guess;
    const other = type === 'web' ? 'mobile app' : 'web app';
    const askNow = s.checked && !type;
    const opener = OPENERS.find(o => o.text.trim() === s.text.trim());
    const review = s.checked && settled;
    const blocked = !has || !!opener || (review && !type);
    const manualBlocked = !name.trim() || !type;
    const warnDb = s.db === 'share' && !s.shared;
    // One line while the choice is safe. The full choice opens on Change, or when a shared database needs a decision.
    const dbFull = s.dbOpen || warnDb;
    const shutDb = v => () => { set({ ...v, dbOpen: false }); setTimeout(() => { if (this.dbBtn) this.dbBtn.focus(); }, 60); };
    const cta = off => off ? ['#e4e4e7', '#5f5f66'] : [ACTION, '#ffffff'];
    const [ctaBg, ctaInk] = cta(blocked), [mctaBg, mctaInk] = cta(false), [pctaBg, pctaInk] = cta(warnDb);
    const auto = has ? 'From your prompt' : '';
    const write = t => () => { this.setText(t); setTimeout(() => { const b = this.box; if (b) { b.focus(); b.setSelectionRange(t.length, t.length); } }, 60); };
    const starters = opener ? opener.ideas.map(([label, rest]) => ({ label, use: write(opener.text + label + rest) })) : OPENERS.map(o => ({ label: o.text.trim() + '…', use: write(o.text) }));
    const go = view => () => { set({ view, seen: s.text, menu: null, from: view === 'plan' ? s.view : view }); };
    const rows = [['Type', typeName[type] || ''], ['People', s.agreed === 'open' ? 'Anyone with the link, no login' : users.length ? users.join(', ') + (users.length > 1 ? ', each with their own login' : ', with a login') : s.unsure ? 'Decide later' : 'Not set yet'], ['Keeps track of', data.join(', ') || 'Not set yet'], ['Includes', links.join(', ') || 'Nothing yet']];

    if (s.files.length) rows.push(['References', s.files.map(f => f.name).join(', ')]);
    const ICONS = { Image: 'M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V158.75l-26.07-26.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L40,149.37V56ZM40,172l52-52,80,80H40Zm176,28H194.63l-36-36,20-20L216,181.38V200ZM144,100a12,12,0,1,1,12,12A12,12,0,0,1,144,100Z', Document: 'M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-32-80a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,136Zm0,32a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,168Z', Link: 'M240,88.23a54.43,54.43,0,0,1-16,37L189.25,160a54.27,54.27,0,0,1-38.63,16h-.05A54.63,54.63,0,0,1,96,119.84a8,8,0,0,1,16,.45A38.62,38.62,0,0,0,150.58,160h0a38.39,38.39,0,0,0,27.31-11.31l34.75-34.75a38.63,38.63,0,0,0-54.63-54.63l-11,11A8,8,0,0,1,135.7,59l11-11A54.65,54.65,0,0,1,224,48,54.86,54.86,0,0,1,240,88.23ZM109,185.66l-11,11A38.41,38.41,0,0,1,70.6,208h0a38.63,38.63,0,0,1-27.29-65.94L78,107.31A38.63,38.63,0,0,1,144,135.71a8,8,0,0,0,16,.45A54.86,54.86,0,0,0,144,96a54.65,54.65,0,0,0-77.27,0L32,130.75A54.62,54.62,0,0,0,70.56,224h0a54.28,54.28,0,0,0,38.64-16l11-11A8,8,0,0,0,109,185.66Z' };
    const attach = items => this.setState(p => ({ files: [...p.files, ...items.map((f, n) => ({ ...f, id: Date.now() + '-' + n }))] }));
    const pickFiles = accept => { set({ addOpen: false }); if (this.picker) { this.picker.accept = accept; this.picker.click(); } };
    const addLink = () => {
      const name = s.link.trim().replace(/^https?:\/\//i, '').replace(/\/$/, '');
      if (!name) return;
      attach([{ name, kind: 'Link' }]);
      set({ link: '', linkOpen: false });
    };

    const btn = (label, go, main, off) => ({ label, go, off: !!off, bg: off ? '#e4e4e7' : main ? ACTION : 'linear-gradient(180deg, #ffffff, #f4f4f5)', ink: off ? '#5f5f66' : main ? '#ffffff' : '#18181b', edge: off ? '#e4e4e7' : main ? ACTION : '#c9c9ce' });
    const soon = what => () => this.say('info', what + ' isn\u2019t part of this prototype yet');
    const pills = (src, on, pick) => src.map(([label]) => ({ label, ...sel(on(label)), pick: () => pick(label) }));
    const flip = (l, x) => l.includes(x) ? l.filter(y => y !== x) : [...l, x];
    const word = (src, label) => (src.find(x => x[0] === label) || [])[1];
    const p0 = s.pick, does = p0.what.map(x => word(DO, x));
    const sentence = 'Create a ' + (word(WHERE, p0.where) || '…') + ' for ' + (word(WHO, p0.who) || '…') + ' to ' + (and(does) || '…') + '.';
    // Tapping writes the sentence into the box. The rows fold away once the user types their own words.
    const tapGo = t => {
      const who = and(t.who.map(x => word(WHO, x))), what = and(t.what.map(x => word(DO, x)));
      const text = who || what || t.where ? 'Create ' + (t.where ? 'a ' + word(WHERE, t.where) : 'an app') + (who ? ' for ' + who : '') + (what ? ' to ' + what : '') + '.' : '';
      clearTimeout(this.idle);
      set({ tap: t, text, tapped: text, seen: '', type: null, ov: {}, name: null, undo: null, issue: null, agreed: null, nudge: false });
    };
    const tp = s.tap, tapping = !has || s.text === s.tapped;
    const taps = [
      { label: 'Who is it for?', items: pills(WHO, x => tp.who.includes(x), x => tapGo({ ...tp, who: flip(tp.who, x) })) },
      { label: 'What will they do?', items: pills(DO, x => tp.what.includes(x), x => tapGo({ ...tp, what: flip(tp.what, x) })) },
      { label: 'Web or mobile?', items: pills(WHERE, x => tp.where === x, x => tapGo({ ...tp, where: tp.where === x ? null : x })) }
    ];
    const manual = btn('Set up manually', () => set({ view: 'manual', from: 'manual', seen: s.text, issue: null }), false);
    const plain = { edge: '#d4d4d8', bg: 'linear-gradient(160deg, #ffffff, #fcfcfd)', ink: '#18181b', role: 'none' };
    const card = {
      help: { ...plain, icon: I.help, title: 'Let\u2019s write it together', body: 'Tap a few answers and we\u2019ll write the sentence.',
        groups: [{ label: 'Who is it for?', items: pills(WHO, x => p0.who === x, who => set({ pick: { ...p0, who } })) }, { label: 'What should they do?', items: pills(DO, x => p0.what.includes(x), x => set({ pick: { ...p0, what: flip(p0.what, x) } })) }, { label: 'Web or mobile?', items: pills(WHERE, x => p0.where === x, where => set({ pick: { ...p0, where } })) }],
        sentence, btns: [btn('Use this', write(sentence), true, sentence.includes('…')), btn('Cancel', () => set({ help: false }))] },
      vague: { ...plain, icon: I.ask, title: 'What should it help with?', body: 'Pick one or more, or add detail above.',
        groups: [{ label: 'It should', items: pills(GOALS, x => s.goals.includes(x), x => set({ goals: flip(s.goals, x) })) }],
        btns: [btn('Add to description', () => { const text = s.text.trim().replace(/\.$/, '') + '. It should ' + and(s.goals.map(x => word(GOALS, x))) + '.'; set({ text, seen: text, goals: [] }); }, true, !s.goals.length), manual] },
      clash: { edge: '#ecd9a8', bg: 'linear-gradient(160deg, #fffaf0, #fff3d6)', ink: '#6b4700', role: 'none', icon: I.err, title: 'These two don\u2019t work together', body: 'To show people only their own records, the app has to know who they are.',
        tiles: [{ label: 'Add a simple login', hint: 'Each person sees their own records', go: () => { const text = s.text.replace(rx(NOLOGIN), 'with a simple login'); set({ text, seen: text, agreed: 'login' }); } }, { label: 'Keep it open', hint: 'Anyone with the link sees everything', go: () => set({ agreed: 'open' }) }] },
      ai: { edge: '#ecc9c5', bg: 'linear-gradient(160deg, #ffffff, #fdf3f2)', ink: TONE.err, role: 'alert', icon: I.err, title: 'We couldn\u2019t read your description', body: 'The problem is on our side. Your text is safe.',
        btns: [btn('Try again', () => set({ issue: null, seen: s.text, checked: true }), true), manual] },
      credits: { edge: '#ecd9a8', bg: 'linear-gradient(160deg, #fffaf0, #fff3d6)', ink: '#6b4700', role: 'alert', icon: I.err, title: 'You\u2019re out of AI credits', body: 'They reset on 1 January. You can still set this up by hand, and your text comes with you.',
        btns: [{ ...btn('Set up manually', manual.go, true) }, btn('Add credits', soon('Adding credits')), btn('Use my API key', soon('Adding an API key'))] }
    }[problem] || null;

    const t = s.toast, job = s.job || { name: '', type: 'web' }, second = job.type === 'web' ? 'mobile' : 'web', otherApp = typeName[second].toLowerCase();
    const startOther = () => set({ ...(job.src || {}), pop: null, view: 'plan', from: 'prompt', type: second, name: null, db: 'share', shared: false, second: true, owner: { name: job.name, kind: typeName[job.type].toLowerCase() } });
    const more = both && s.db !== 'share' && !s.second;
    const steps = job.steps || STEPS({ users, data, links, kind: typeName[job.type], shared: s.db === 'share' ? (s.owner ? s.owner.name : 'Fleet dashboard') : '' });
    this.total = steps.reduce((n, x) => n + x.subs.length, 0);
    const [at, sub] = spot(steps, s.stage), cur = steps[at] || steps[steps.length - 1], broke = s.pop === 'failed';
    const count = 'Step ' + Math.min(at + 1, steps.length) + ' of ' + steps.length, far = Math.max(4, Math.round(100 * s.stage / this.total));
    const buildSteps = steps.map((x, i) => {
      const now = i === at && !broke, bad = i === at && broke, done = i < at, note = done ? x.got : now ? x.subs[sub] : bad ? 'Stopped here' : '';
      return { now, still: !now, label: done ? x.done : x.now, note, hasNote: !!note, d: done ? I.ok : bad ? I.err : now ? I.spin : I.wait, tone: done ? TONE.ok : bad ? TONE.err : now ? '#18181b' : '#a1a1aa', ink: done ? '#18181b' : bad ? TONE.err : '#5f5f66', anim: now ? 'spin 1s linear infinite' : 'none' };
    });
    const leave = () => { set({ pop: null, view: 'home' }); };
    const newJob = () => ({ more, src: { text: s.text, seen: s.seen, checked: true, ov: s.ov, files: s.files, agreed: s.agreed }, steps: STEPS({ users: s.agreed === 'open' ? [] : users, data, links, kind: typeName[type], shared: s.db === 'share' ? (s.owner ? s.owner.name : 'Fleet dashboard') : '' }), id: Date.now(), name: name || 'Untitled project', about: data.length ? 'Keeps track of ' + data.join(', ').toLowerCase() : 'New project', type, when: 'Created just now', archived: false, owner: 'You', team: 'Just you', code: 'RS-' + (101 + s.projects.length) });
    const pop = {
      building: { title: 'Building ' + job.name, body: s.slow ? 'This is taking longer than usual. It\u2019s still working, and you don\u2019t have to wait here.' : count, icon: I[job.type], tone: '#18181b', arc: '#18181b', ball: '#ed1c24', at: far, btns: [btn('Run in background', leave, s.slow)], esc: leave },
      success: { title: job.name + ' is ready', body: (job.more ?? more) ? 'You can build the ' + otherApp + ' next, from the same description.' : 'Open the preview and try it as one of your users.', icon: I.ok, tone: TONE.ok, arc: TONE.ok, ball: TONE.ok, at: 100, btns: [btn('Open preview', () => { set({ pop: null }); soon('The preview')(); }, true), (job.more ?? more) ? btn('Build the ' + otherApp, startOther) : btn('Go to projects', () => { set({ pop: null, view: 'home' }); })], esc: () => set({ pop: null }) },
      failed: { title: job.name + ' didn\u2019t build', body: 'It stopped while ' + cur.now.toLowerCase() + '. Your plan is safe.', icon: I.err, tone: TONE.err, arc: TONE.err, ball: TONE.err, at: far, btns: [btn('Try again', () => this.build(newJob()), true), btn('Back to plan', () => set({ pop: null }))], esc: () => set({ pop: null }) }
    }[s.pop] || null;
    const fresh = s.notes.filter(n => n.unread).length;

    const goHome = () => { set({ view: 'home', query: '', shelf: 'active', row: null, noteOpen: false, draft: has && ['prompt', 'manual', 'plan'].includes(s.view) ? { text: s.text, seen: s.seen, checked: s.checked, type: s.type, ov: s.ov, name: s.name, files: s.files, agreed: s.agreed, tap: s.tap, tapped: s.tapped, unsure: s.unsure, db: s.db, shared: s.shared, second: s.second, owner: s.owner, view: s.view } : s.draft }); };
    const q = s.query.trim().toLowerCase();
    const shown = s.projects.filter(p => p.archived === (s.shelf === 'archived') && [p.name, p.about, p.owner, p.code].join(' ').toLowerCase().includes(q));
    const later = what => soon(what);
    const move = (p, archived) => () => this.shelve(p.id, archived);
    const projects = shown.map((p, n) => ({ ...p, kind: typeName[p.type], rule: n < shown.length - 1 ? '1px solid #e4e4e7' : 'none',
      main: p.archived ? 'Restore' : 'Open', open: p.archived ? move(p, false) : later('The builder', p), openLabel: (p.archived ? 'Restore ' : 'Open ') + p.name,
      moreLabel: 'More actions for ' + p.name, isOpen: s.row === p.id, moreBg: s.row === p.id ? '#e4e4e7' : 'linear-gradient(180deg, #ffffff, #f4f4f5)', more: () => set({ row: s.row === p.id ? null : p.id }),
      acts: [{ label: 'Preview', go: later('Preview', p) }, { label: 'Export Docker files', go: later('Docker export', p) }, { label: 'Settings', go: later('The settings page', p) }].concat(p.archived ? [] : [{ label: 'Archive', go: move(p, true) }]) }));

    const nav = [['Feed', 'M88,112a8,8,0,0,1,8-8h80a8,8,0,0,1,0,16H96A8,8,0,0,1,88,112Zm8,40h80a8,8,0,0,0,0-16H96a8,8,0,0,0,0,16ZM232,64V184a24,24,0,0,1-24,24H32A24,24,0,0,1,8,184.11V88a8,8,0,0,1,16,0v96a8,8,0,0,0,16,0V64A16,16,0,0,1,56,48H216A16,16,0,0,1,232,64Zm-16,0H56V184a23.84,23.84,0,0,1-1.37,8H208a8,8,0,0,0,8-8Z'], ['Projects', 'M216,72H130.67L102.93,51.2a16.12,16.12,0,0,0-9.6-3.2H40A16,16,0,0,0,24,64V200a16,16,0,0,0,16,16H216.89A15.13,15.13,0,0,0,232,200.89V88A16,16,0,0,0,216,72Zm0,128H40V64H93.33L123.2,86.4A8,8,0,0,0,128,88h88Z'], ['User data', 'M128,24C74.17,24,32,48.6,32,80v96c0,31.4,42.17,56,96,56s96-24.6,96-56V80C224,48.6,181.83,24,128,24Zm80,104c0,9.62-7.88,19.43-21.61,26.92C170.93,163.35,150.19,168,128,168s-42.93-4.65-58.39-13.08C55.88,147.43,48,137.62,48,128V111.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64ZM69.61,53.08C85.07,44.65,105.81,40,128,40s42.93,4.65,58.39,13.08C200.12,60.57,208,70.38,208,80s-7.88,19.43-21.61,26.92C170.93,115.35,150.19,120,128,120s-42.93-4.65-58.39-13.08C55.88,99.43,48,89.62,48,80S55.88,60.57,69.61,53.08ZM186.39,202.92C170.93,211.35,150.19,216,128,216s-42.93-4.65-58.39-13.08C55.88,195.43,48,185.62,48,176V159.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64V176C208,185.62,200.12,195.43,186.39,202.92Z'], ['Analytics', 'M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0V156.69l50.34-50.35a8,8,0,0,1,11.32,0L128,132.69,180.69,80H160a8,8,0,0,1,0-16h40a8,8,0,0,1,8,8v40a8,8,0,0,1-16,0V91.31l-58.34,58.35a8,8,0,0,1-11.32,0L96,123.31l-56,56V200H224A8,8,0,0,1,232,208Z'], ['Marketplace', 'M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z'], ['Settings', 'M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z']]
        .map(([label, d]) => ({ label, d, go: e => { e.preventDefault(); if (label === 'Projects') goHome(); }, current: label === 'Projects' ? 'page' : undefined, edge: label === 'Projects' ? '#d4d4d8' : 'transparent', bg: label === 'Projects' ? '#ffffff' : 'transparent', ink: label === 'Projects' ? '#18181b' : '#5f5f66' }));

    return {
      meOpen: s.me, meIcon: s.me ? 'M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z' : 'M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z', meBg: s.me ? '#e4e4e7' : 'transparent', meNote: s.meNote, mePad: s.meNote ? '6px 12px 10px' : '0', toggleMe: () => set({ me: !s.me, meNote: '' }),
      meItems: [['Your profile', 'M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z'], ['Licence', 'M128,136a8,8,0,0,1-8,8H72a8,8,0,0,1,0-16h48A8,8,0,0,1,128,136Zm-8-40H72a8,8,0,0,0,0,16h48a8,8,0,0,0,0-16Zm112,65.47V224A8,8,0,0,1,220,231l-24-13.74L172,231A8,8,0,0,1,160,224V200H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216a16,16,0,0,1,16,16V86.53a51.88,51.88,0,0,1,0,74.94ZM160,184V161.47A52,52,0,0,1,216,76V56H40V184Zm56-12a51.88,51.88,0,0,1-40,0v38.22l16-9.16a8,8,0,0,1,7.94,0l16,9.16Zm16-48a36,36,0,1,0-36,36A36,36,0,0,0,232,124Z'], ['API keys', 'M216.57,39.43A80,80,0,0,0,83.91,120.78L28.69,176A15.86,15.86,0,0,0,24,187.31V216a16,16,0,0,0,16,16H72a8,8,0,0,0,8-8V208H96a8,8,0,0,0,8-8V184h16a8,8,0,0,0,5.66-2.34l9.56-9.57A79.73,79.73,0,0,0,160,176h.1A80,80,0,0,0,216.57,39.43ZM224,98.1c-1.09,34.09-29.75,61.86-63.89,61.9H160a63.7,63.7,0,0,1-23.65-4.51,8,8,0,0,0-8.84,1.68L116.69,168H96a8,8,0,0,0-8,8v16H72a8,8,0,0,0-8,8v16H40V187.31l58.83-58.82a8,8,0,0,0,1.68-8.84A63.72,63.72,0,0,1,96,95.92c0-34.14,27.81-62.8,61.9-63.89A64,64,0,0,1,224,98.1ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z'], ['Notification settings', 'M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z'], ['Theme', 'M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a16,16,0,0,1,16-16h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89Zm13,93.71A15.89,15.89,0,0,1,198.21,160H152a32,32,0,0,0-32,32,16,16,0,0,1-21.31,15.07C62.49,194.3,40,164,40,128a88,88,0,0,1,87.09-88h.9a88.35,88.35,0,0,1,88,87.25A88.86,88.86,0,0,1,213.81,147.6ZM140,76a12,12,0,1,1-12-12A12,12,0,0,1,140,76ZM96,100A12,12,0,1,1,84,88,12,12,0,0,1,96,100Zm0,56a12,12,0,1,1-12-12A12,12,0,0,1,96,156Zm88-56a12,12,0,1,1-12-12A12,12,0,0,1,184,100Z'], ['Help and support', 'M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z'], ['Log out', 'M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z', '#b42318']]
        .map(([label, d, ink]) => ({ label, d, ink: ink || '#18181b', go: () => set({ meNote: label + ': not part of this prototype yet.' }) })),
      isHome: s.view === 'home', home: goHome, colW: '860px', projects, query: s.query,
      setQuery: e => set({ query: e.target.value, row: null }), noProjects: !shown.length,
      emptyText: q ? 'No projects match your search.' : s.shelf === 'archived' ? 'Nothing archived.' : 'No projects yet. Create your first one to get started.',
      filters: [['active', 'Active'], ['archived', 'Archived']].map(([k, label]) => ({ label, on: s.shelf === k, bg: s.shelf === k ? '#18181b' : 'transparent', ink: s.shelf === k ? '#ffffff' : '#3f3f46', go: () => set({ shelf: k, row: null }) })),
      navTop: nav.slice(0, 1), navMain: nav.slice(1, 5), navEnd: nav.slice(5), crumb: { home: '', plan: '/ Review plan', done: '' }[s.view] ?? '/ New project',
      tabs: [['prompt', 'Describe it'], ['manual', 'Set up manually']].map(([k, label]) => ({ label, on: s.view === k, bg: s.view === k ? '#18181b' : 'transparent', ink: s.view === k ? '#ffffff' : '#3f3f46', go: () => { go(k)(); set({ method: k }); } })),
      isDraft: s.view === 'prompt' || s.view === 'manual', isPrompt: s.view === 'prompt', isManual: s.view === 'manual', isPlan: s.view === 'plan', isDone: s.view === 'done',
      text: s.text, segs, starters, taps, showTaps: !s.checked && !problem && tapping, topLinks: s.checked && has, lowLinks: !s.checked && has && !tapping, showClear: has, showPanel: s.checked && !problem,
      boxRef: el => { this.box = el; }, writing: !s.checked, showAttach: !s.checked || s.files.length > 0,
      pickerRef: el => { this.picker = el; }, linkRef: el => { this.linkBox = el; },
      files: s.files.map(f => ({ ...f, d: ICONS[f.kind], removeLabel: 'Remove ' + f.name, remove: () => set({ files: s.files.filter(x => x.id !== f.id) }) })), hasFiles: s.files.length > 0,
      addOpen: s.addOpen, addBg: s.addOpen ? '#e9e9ec' : 'transparent', plusRef: el => { this.plus = el; },
      toggleAdd: () => set({ addOpen: !s.addOpen }), closeAdd: () => set({ addOpen: false }),
      addKey: e => { if (e.key === 'Escape' && s.addOpen) { set({ addOpen: false }); if (this.plus) this.plus.focus(); } },
      addItems: [
        { label: 'Upload images', d: ICONS.Image, go: () => pickFiles('image/*') },
        { label: 'Add documents', d: ICONS.Document, go: () => pickFiles('.pdf,.doc,.docx,.xls,.xlsx,.csv,.ppt,.pptx,.txt,.md') },
        { label: 'Add a reference link', d: ICONS.Link, go: () => { set({ addOpen: false, linkOpen: true }); setTimeout(() => { if (this.linkBox) this.linkBox.focus(); }, 60); } }
      ],
      addFiles: e => { const items = Array.from(e.target.files || []).map(f => ({ name: f.name, kind: /^image\//.test(f.type) ? 'Image' : 'Document' })); e.target.value = ''; const good = items.filter(f => f.kind === 'Image' || OKFILE.test(f.name)), bad = items.filter(f => !good.includes(f)); if (good.length) attach(good); set({ fileErr: bad.length ? and(bad.map(f => f.name)) + ' can\u2019t be added. Use images, PDF, Office or text files.' : '' }); },
      closeLink: () => set({ linkOpen: false, link: '' }),
      linkOpen: s.linkOpen, link: s.link, setLink: e => set({ link: e.target.value }), addLink,
      linkKey: e => { if (e.key === 'Enter') { e.preventDefault(); addLink(); } },
      type: e => this.setText(e.target.value),
      clear: () => set({ ...this.seed('start'), undo: { tap: s.tap, tapped: s.tapped, text: s.text, seen: s.seen, checked: s.checked, type: s.type, ov: s.ov, name: s.name, files: s.files } }), fresh: () => { const view = s.method || (s.exp === 'old' ? 'manual' : 'prompt'); set({ ...this.seed('start'), undo: null, view, from: view }); },
      canUndo: !has && !!s.undo, undo: () => set({ ...s.undo, undo: null }), showFoot: !problem && (!askNow || !settled),
      status: settled ? 'What we understood. Tap to change anything.' : 'Based on your earlier description.',
      settle: () => set({ seen: s.text }), ctaLabel: review ? 'Review plan' : s.checked ? 'Update' : 'Continue',
      next: review ? go('plan') : s.noCredits ? () => set({ issue: 'credits' }) : () => set({ seen: s.text, checked: true, menu: null }),
      chips: [...(type ? [chip('type', 'Type', [typeName[type]], '')] : []), chip('users', 'People', users, 'Add'), chip('data', 'Data', data, 'Add'), chip('links', 'Connections', links, 'Add')],
      menuOpen: !!s.menu, menuTitle: TITLES[s.menu] || '', options: s.menu === 'type' ? platforms : s.menu ? list(s.menu) : [],
      ask: askNow && settled && !problem, askTitle: both ? 'This needs two projects. Which one first?' : 'Where will people use it?',
      askBody: both ? 'Each project is a web app or a mobile app, and both count towards your licence. They can share one database.' : 'A project is either a web app or a mobile app.',
      webLabel: both ? 'Start with the web app' : 'Web app', mobileLabel: both ? 'Start with the mobile app' : 'Mobile app',
      pickWeb: () => set({ type: 'web' }), pickMobile: () => set({ type: 'mobile' }),
      queued: more && !!type, queuedText: 'After this one, you can start the ' + other + ' from the same description.',
      footNote: s.nudge && !tapping ? 'Stuck? Answer three quick questions.' : !has ? 'A few words are enough to start.' : tapping && !s.checked ? 'Add your own words in the box, or continue.' : opener ? 'Finish the sentence, or tap an idea above.' : !s.checked ? 'Write as much as you like. You can check it next.' : !settled ? 'Press Update to include your changes.' : 'Planning uses AI credits from your licence.',
      blocked, ctaBg, ctaInk, mctaBg, mctaInk, pctaBg, pctaInk,
      toPlan: go('plan'), back: () => set({ view: s.from === 'manual' ? 'manual' : 'prompt' }),
      manualIntro: has ? 'We filled this in from your description. Change anything you like.' : 'Four fields to start. Everything else can wait for settings.',
      name, setName: e => set({ name: e.target.value }), nameTag: s.name === null && guess ? 'Suggested' : '',
      whatTag: auto, whereTag: s.type === null && type ? auto : '', whoTag: !s.ov.users && users.length ? auto : '',
      platforms, people: [...list('users').map(o => ({ ...o, pick: () => { o.pick(); set({ unsure: false }); } })), { label: 'Not sure yet', ...sel(s.unsure), pick: () => set({ unsure: !s.unsure, ov: { ...s.ov, users: [] } }) }],
      tryPlan: manualBlocked ? () => set({ tried: true }) : go('plan'), nameErr: s.tried && !name.trim() ? 'Add a project name.' : '', whereInk: s.tried && !type ? '#b42318' : '#5f5f66',
      whereHelp: s.tried && !type ? 'Choose web or mobile.' : both ? 'Your description mentions both. Pick one now and add the other as a second project.' : 'Need both? Create two projects that share one database.',
      manualNote: has ? 'Your description stays the same if you switch back.' : 'Prefer to describe it? You can switch at any time.',
      planTitle: name || 'Your project', planRows: rows.map(([k, v], n) => ({ k, v, rule: n < rows.length - 1 ? '1px solid #e4e4e7' : 'none' })),
      dbs: [{ label: 'New SQL database', hint: s.second ? 'Starts empty and stays separate from your other apps.' : 'Recommended. Works well for records that link to each other.', ...sel(s.db === 'new'), pick: shutDb({ db: 'new', shared: false }) },
        { label: 'Share an existing database', hint: s.second ? 'Recommended. Both apps need the same records.' : 'Best when two apps need the same records.', ...sel(s.db === 'share'), pick: () => set({ db: 'share' }) }],
      warnDb, confirmDb: shutDb({ shared: true }), newDb: shutDb({ db: 'new', shared: false }),
      dbShut: !dbFull, dbHead: dbFull ? 'Where should the data live?' : 'Database', dbOpen: dbFull, openDb: () => set({ dbOpen: true }), dbRef: el => { this.dbBtn = el; }, dbName: s.db === 'share' ? 'Shared with ' + (s.owner ? s.owner.name : 'Fleet dashboard') : 'New SQL database', dbWhy: s.db === 'share' || !s.second ? 'Recommended' : '',
      dbNote: s.db === 'share' && s.shared ? 'Both apps use the same records. You can change this later in settings.' : 'You can change the database later in settings.',
      planNote: warnDb ? 'Choose how to handle the shared database to continue.' : 'This adds one project to your licence.',
      create: () => s.running ? this.say('info', job.name + ' is still building. Create this one when it\u2019s ready.') : this.build(newJob()),
      hasSteps: s.pop === 'building' || broke, buildSteps, spinIcon: I.spin,
      hasPill: s.running && !s.pop, pillTitle: 'Building ' + job.name, pillText: cur.now + ' · ' + count, openBuild: () => { this.focusPop = true; set({ pop: 'building', noteOpen: false }); },
      ringDash: s.noCredits ? '100 100' : '38 100', ringLabel: s.noCredits ? 'All used' : '38% used',
      ownerName: s.owner ? s.owner.name : 'Fleet dashboard', ownerKind: s.owner ? s.owner.kind : 'web app',
      noteOpen: s.noteOpen, bellBg: s.noteOpen ? '#e4e4e7' : 'transparent', hasUnread: fresh > 0, unread: String(fresh), bellLabel: 'Notifications, ' + fresh + ' unread',
      toggleNotes: () => set({ noteOpen: !s.noteOpen }), readAll: () => set({ notes: s.notes.map(n => ({ ...n, unread: false })) }),
      noteKey: e => { if (e.key === 'Escape') set({ noteOpen: false }); },
      notes: s.notes.slice(0, 5).map(n => ({ title: n.title, when: n.when, d: I[n.kind], tone: TONE[n.kind], weight: n.unread ? 600 : 400, bg: n.unread ? '#f4f4f5' : 'transparent', go: () => { set({ noteOpen: false, notes: s.notes.map(x => x.id === n.id ? { ...x, unread: false } : x) }); soon('Opening this')(); } })),
      hasDraft: !!s.draft, draftText: s.draft ? '\u201c' + (s.draft.text.length > 72 ? s.draft.text.slice(0, 72).replace(/\s+\S*$/, '') + '…' : s.draft.text) + '\u201d' : '',
      resume: () => set({ ...this.seed('start'), ...s.draft, draft: null }), dropDraft: () => { const d = s.draft; set({ draft: null }); this.say('ok', 'Draft discarded', { label: 'Undo', run: () => this.setState({ draft: d, toast: null }) }); },
      hasFileErr: !!s.fileErr, fileErr: s.fileErr, dropFileErr: () => set({ fileErr: '' }),
      showHelp: !s.checked && s.nudge && !tapping, openHelp: () => set({ help: true, nudge: false }),
      hasCard: !!card, cardEdge: card?.edge, cardBg: card?.bg, cardInk: card?.ink, cardRole: card?.role, cardIcon: card?.icon || I.info, cardTitle: card?.title, cardBody: card?.body, cardGroups: card?.groups || [], cardTiles: card?.tiles || [], hasTiles: !!card?.tiles, hasSentence: !!card?.sentence, sentence: card?.sentence, cardBtns: card?.btns || [], hasCardBtns: !!card?.btns, cardBtnsAlign: 'flex-start',
      hasToast: !!t, toastText: t?.text, toastIcon: I[t?.kind] || I.info, toastTone: TONE[t?.kind], toastBg: TONE[t?.kind] === TONE.err ? '#fdf3f2' : '#ffffff', toastEdge: TONE[t?.kind] === TONE.err ? '#ecc9c5' : '#d4d4d8', hasToastAct: !!t?.act, toastAct: t?.act?.label, toastRun: () => { set({ toast: null }); t.act.run(); }, closeToast: () => set({ toast: null }),
      hasPop: !!pop, popTitle: pop?.title, popBody: pop?.body, popIcon: pop?.icon || I.info, popTone: pop?.tone, arcInk: pop?.arc, ballInk: pop?.ball, arcDash: (pop?.at || 0) + ' 100', ballTurn: 'rotate(' + (pop?.at || 0) * 1.8 + 'deg)', popBtns: pop?.btns || [], popBtnsAlign: 'center',
      popKey: e => { if (e.key === 'Escape' && pop) pop.esc(); }, popRef: el => { if (el && this.focusPop) { this.focusPop = false; el.focus({ preventScroll: true }); } },
      nameBad: s.tried && !name.trim(), nameEdge: s.tried && !name.trim() ? '#b42318' : '#c9c9ce', whereBad: s.tried && !type,
      steps: ['Create the project', 'Open the preview', 'Check who can log in', 'Invite your team'].map((t, n) => ({ t, s: n === 0 ? 'Done' : n === 1 ? 'Next' : 'To do', bg: n === 0 ? '#1f8a53' : 'transparent', edge: n === 0 ? '#1f8a53' : n === 1 ? '#18181b' : '#85858c', rule: n < 3 ? '1px solid #e4e4e7' : 'none' }))
    };
  }
}
