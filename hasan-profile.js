/* "People File" profile layout for Hasan Mahmud, based on the 2027 profile PDF.
   Used by openMemberModal() in app.js for members with layout: 'people-file'. */
window.renderPeopleFile = function (m, { contactRows, icons }) {
  const IMG = './assets/img/hasan/profile-';
  const QV = `<img class="qv-logo" src="${IMG}quantum-logo.webp" alt="">`;
  const SS = '<img class="qv-logo qv-logo--ss" src="./assets/img/logo-mark.png" alt="">';

  const head = (n, t) => `<h3 class="qv-h"><span>${n}</span>${t}</h3>`;
  const card = (t, d, tag) => `<div class="qv-card">${tag ? `<small>${tag}</small>` : ''}<b>${t}</b>${d ? `<p>${d}</p>` : ''}</div>`;
  const cards = (list, cols) => `<div class="qv-grid qv-c${cols}">${list.map((c) => card(...c)).join('')}</div>`;
  const stats = (list, cols) => `<div class="qv-grid qv-c${cols}">${list.map(([v, l]) => `<div class="qv-stat"><b>${v}</b><span>${l}</span></div>`).join('')}</div>`;
  const term = (lines, cls = '') => `<div class="qv-term ${cls}">${lines.map((l) => `<div>${l}</div>`).join('')}</div>`;
  const chips = (list) => `<ul class="qv-chips">${list.map((t) => `<li>${t}</li>`).join('')}</ul>`;
  const chapter = (n, label, title) => `
    <div class="qv-chapter"><span class="qv-num" aria-hidden="true">${n}</span>
      <div><p class="qv-kicker">Chapter ${n} // ${label}</p><h3 class="qv-title">${title}</h3></div></div>`;
  const frame = (name, alt, cap) => `
    <figure class="qv-frame"><img src="${IMG}${name}.webp" alt="${alt}" loading="lazy">
      <figcaption>${cap}</figcaption></figure>`;
  const rows = (list) => `<ul class="qv-rows">${list.map((r) => `<li><span><b>${r.title || r.role}</b> · ${r.detail || r.org}</span>${r.period ? `<time>${r.period}</time>` : ''}</li>`).join('')}</ul>`;

  // Concurrent leadership seats over time
  const T = [['2013', 0.35, 'IT Support', 'Save the Children'], ['2014', 1, 'Speaker', 'Child Parliament'], ['2020', 1, 'Founder & CEO', 'Smart Soft'],
    ['Feb 2024', 1, 'Managing Director', 'Smart Soft'], ['Mar 2024', 2, 'Director', 'InterX'], ['Dec 2025', 3, 'Managing Director', 'Quantum Ventures'], ['Jan 2026', 4, 'Committee Member', 'BASIS Startups']];
  const X = (i) => 110 + i * 130;
  const Y = (v) => 380 - v * 75;
  // Lift a label when the line climbs away from its point, so the two don't cross
  const lift = (i) => (T[i + 1] && T[i + 1][1] > T[i][1] ? 22 : 0);
  const chart = `
    <div class="qv-scroll" tabindex="0" role="group" aria-label="Leadership trajectory chart">
    <svg viewBox="0 0 960 430" class="qv-chart" role="img" aria-label="Leadership seats held at the same time, rising from an IT support start in 2013 to four seats in January 2026">
      <defs><linearGradient id="qvBar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a8fc4"/><stop offset="1" stop-color="#0a1c30"/></linearGradient></defs>
      ${[0, 1, 2, 3, 4].map((v) => `<line x1="45" x2="940" y1="${Y(v)}" y2="${Y(v)}" class="${v ? 'qv-gl' : 'qv-ax'}"/><text x="28" y="${Y(v) + 4}" class="qv-tick">${v}</text>`).join('')}
      ${T.map(([, v], i) => `<rect x="${X(i) - 32}" y="${Y(v)}" width="64" height="${380 - Y(v)}" fill="url(#qvBar)"/>`).join('')}
      <polyline points="${T.map(([, v], i) => `${X(i)},${Y(v)}`).join(' ')}" class="qv-line"/>
      ${T.map(([d, v, r, o], i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="7" class="qv-dot"/>
        <text x="${X(i)}" y="${Y(v) - 36 - lift(i)}" class="qv-role">${r}</text><text x="${X(i)}" y="${Y(v) - 19 - lift(i)}" class="qv-org">${o}</text>
        <text x="${X(i)}" y="404" class="qv-tick">${d}</text>`).join('')}
    </svg></div>`;

  return `
  <div class="qv">
    <div class="qv-bar">
      <span class="qv-brand">${QV}Quantum Ventures <i>×</i> ${SS}Smart Soft <em>// People File</em></span>
      <button type="button" id="closeMemberDialog" aria-label="Close profile">✕</button>
    </div>

    <header class="qv-dark qv-cover">
      <p class="qv-prompt">root@quantum-ventures:~$ ./profile --leader hasan.mahmud</p>
      <h2 class="qv-name">${m.name}</h2>
      <div class="qv-role-box"><b>${m.designation}</b>
        <div><span>${QV}Quantum Ventures</span><span>${SS}Smart Soft</span></div></div>
      <div class="qv-stage">
        <div class="qv-side">
          ${term(['<i>$</i> ./whoami', '<u>name</u> "Hasan Mahmud"', '<u>role</u> "Managing Director"', '<u>org</u>&nbsp; "Quantum Ventures"', '<u>since</u> 2025-12'])}
          ${term(['<i>$</i> tail -f stage.log', '[✓] presented on stage', '[✓] recognised · Tech Star', '[✓] workshop facilitator', '[✓] global delegation'])}
        </div>
        <div class="qv-photo"><img src="${IMG}cover.webp" alt="Hasan Mahmud speaking from a Hikvision podium"></div>
        <div class="qv-side">
          ${term(['<i>// leadership.json</i>', '{ <u>seats</u>: 4,', '&nbsp; <u>in_it_since</u>: 2013,', '&nbsp; <u>founded</u>: "Smart Soft",', '&nbsp; <u>ecosystem</u>: "BASIS" }'])}
          ${term(['<i>&gt;</i> status --live', '<u>MODE</u>&nbsp;&nbsp; LEADING', '<u>SECTOR</u> TECH · AI', '<u>BASE</u>&nbsp;&nbsp; DHAKA, BD', '<u>UPLINK</u> ● ONLINE'])}
        </div>
      </div>
      <p class="qv-lead">${m.summary}</p>
      ${stats([['2013', 'In IT since'], ['2020', 'Founded Smart Soft'], ['04', 'Leadership seats'], ['BASIS', 'Startup committee']], 4)}
      <div class="qv-links">
        <a href="mailto:${m.companyEmail}">${icons.email}${m.companyEmail}</a>
        <a href="${m.linkedin}" target="_blank" rel="noopener noreferrer">${icons.linkedin}LinkedIn</a>
        <a href="${m.facebook}" target="_blank" rel="noopener noreferrer">${icons.facebook}Facebook</a>
      </div>
    </header>

    <div class="qv-split">
      <aside class="qv-dark">
        ${head('01', 'Core expertise')}${chips(m.expertise)}
        ${head('02', 'Education')}
        ${m.education.map((e) => `<div class="qv-edu"><b>${e.title}</b><span>${e.detail}</span><time>${e.period}</time></div>`).join('')}
        ${head('03', 'Languages')}
        <div class="qv-edu">${m.languages.map((l) => `<p><b>${l.title}</b> · ${l.detail.toLowerCase()}</p>`).join('')}</div>
        ${term(['<i>&gt;&gt;&gt;</i> quantum.board.seat("md")', '✓ name: "Hasan Mahmud"', '✓ role: "Managing Director"', '✓ status: <u>ACTIVE</u>'])}
      </aside>
      <section class="qv-light">
        <p class="qv-quote">${m.bio}</p>
        ${head('04', 'Leadership positions')}
        ${cards([['Smart Soft Limited', 'Managing Director<br><time>Since Feb 2024 · Founder &amp; CEO 2020–2023</time>', 'Seat 01'], ['Quantum Ventures Limited', 'Managing Director<br><time>Since Dec 2025</time>', 'Seat 02'],
          ['BASIS', 'Member, Standing Committee on Startups<br><time>Since Jan 2026</time>', 'Seat 03'], ['InterX', 'Director<br><time>InterX Ltd. &amp; InterX Developers · since 2024</time>', 'Seat 04']], 2)}
        ${head('05', 'Experience')}
        ${m.experience.map((x) => `<article class="qv-xp"><header><b>${x.roles.map((r) => r.title).join(' · ')}</b><time>${x.period}</time></header>
          <span>@ ${x.org}</span>${x.points ? `<ul>${x.points.map((p) => `<li>${p}</li>`).join('')}</ul>` : ''}</article>`).join('')}
      </section>
    </div>

    <section class="qv-dark qv-two">
      ${frame('desk', 'Hasan Mahmud at his desk', '&gt; frame_02 --scene "md_desk"<br>[●] focus: strategy · operations')}
      <div>
        ${chapter('01', 'The Boardroom', 'Leading from the MD’s desk')}
        <p>Since December 2025, Hasan has run Quantum Ventures the way he built Smart Soft: close to clients, close to the team and close to delivery. He owns company strategy and operations, leads a multidisciplinary team across AI, cybersecurity and venture building, and turns enterprise and government conversations into signed work and shipped systems.</p>
        ${term(['<i>$</i> boardroom.run(quarter)', '→ set strategy &amp; targets', '→ review pipeline &amp; partners', '→ unblock delivery teams', '→ sign off client solutions', '✓ status: <u>ON TRACK</u>'])}
        ${head('·', 'Sectors he serves')}
        ${cards([['Education', 'Management, automation and digital attendance.'], ['Government', 'Solution design and engagement.'], ['Enterprise', 'Software, data and reporting.'], ['Payments', 'Gateways and online fee collection.']], 2)}
      </div>
    </section>

    <section class="qv-dark qv-banner">
      <img src="${IMG}stage.webp" alt="Hasan Mahmud shaking hands on stage at the Hikvision Tech Star Tour" loading="lazy">
      ${chapter('02', 'The Global Stage', 'Recognised among international partners')}
    </section>
    <section class="qv-light qv-two qv-two--rev">
      <div>
        <p>${m.tour.lead} As a Hikvision distributor, Smart Soft brings global security and surveillance technology to schools, businesses and institutions at home.</p>
        <div class="qv-status"><small>Partner status</small><b>Hikvision Distributor</b><span>Smart Soft Limited</span><i>✓</i></div>
        ${head('·', 'What the stage signals')}
        ${cards([['Global trust', 'A seat among international partners of a world security-tech brand.'], ['Market access', 'Distribution of proven technology for local organisations.'], ['Visibility', 'Smart Soft named on an international stage.'], ['Momentum', 'Recognition that opens new partner conversations.']], 2)}
      </div>
      ${frame('medal', 'Hasan Mahmud holding up his medal at Tech Star Tour 2024', '&gt; frame_03 --award<br>[✓] medal · Tech Star Tour 2024')}
    </section>

    <div class="qv-split">
      <aside class="qv-dark">
        <span class="qv-num" aria-hidden="true">03</span><p class="qv-kicker">Chapter 03 // Workshop</p>
        ${head('·', 'How he delivers')}
        <ol class="qv-steps">${[['Discover', 'client needs & market'], ['Design', 'solution & product'], ['Partner', 'alliances & channels'], ['Deliver', 'implementation'], ['Support', 'after-sales care']].map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>
      </aside>
      <section class="qv-light">
        <h3 class="qv-title">Leadership that teaches</h3>
        <p class="qv-sub"># from the head of the table to the front of the room</p>
        ${frame('workshop', 'Hasan Mahmud speaking into a microphone beside a workshop whiteboard', 'REC ● frame_04')}
        <p>Hasan leads from the front of the room as often as from the head of the table. In client and partner workshops he walks teams through what digital systems change: data-led decisions, better efficiency, stronger security, room to scale and cleaner compliance, and what it costs to stand still.</p>
        ${cards([['Data → decisions', 'Systems that turn records into choices.'], ['Security &amp; compliance', 'Fewer breaches, fewer penalties.'], ['Cost &amp; risk control', 'Ownership, integration, uptime.']], 3)}
      </section>
    </div>

    <section class="qv-dark">
      ${chapter('04', 'The World Stage', 'Building a global network')}
      <p>Tech leadership is built in rooms abroad as much as at home. With the Tech Star Tour, Hasan joined international industry visits and delegations, meeting technology leaders and partners and bringing global practice back to clients.</p>
      <div class="qv-grid qv-c2 qv-pair">
        ${frame('campus', 'Hasan Mahmud outdoors in front of city towers', '&gt; frame_05 --scene "tech_campus"<br>[✓] international industry visit')}
        ${frame('delegation', 'Hasan Mahmud wearing a Tech Star Tour delegate badge', '&gt; frame_06 --scene "delegation"<br>[✓] Tech Star Tour delegate')}
      </div>
      <p class="qv-quote">From a Dhaka boardroom to international stages, one thread: technology that serves people at home.</p>
    </section>

    <section class="qv-dark">
      ${chapter('05', 'Company One', `${QV}Quantum Ventures Limited`)}
      <p class="qv-slogan">The next quantum leap</p>
      <p>A technology and commercialization company in Gulshan, Dhaka. Quantum helps organizations put technology to work, and turns good ideas into ventures.</p>
      ${cards([['Our mission', 'To take technology that works and give it what it usually lacks: a business model, a team and a first customer.', 'Mission'], ['Our vision', 'An investment company that starts in Dhaka, backs founders anywhere, and is run by people who have built things themselves.', 'Vision']], 2)}
      ${cards([['Technology', 'AI and digital change, cybersecurity advice, technology roadmaps'], ['Training', 'Six one-day courses for staff and leaders, with a live demo every time'], ['Venture building', 'Prototypes and testing, business model, partners and first sales'], ['Capital', 'Investor-ready numbers, pitch and funding plan']], 4)}
      <a class="qv-more" href="https://www.quantumventures.ltd" target="_blank" rel="noopener noreferrer">www.quantumventures.ltd →</a>
    </section>

    <section class="qv-dark">
      ${chapter('06', 'Company Two', `${SS}Smart Soft Limited`)}
      <p class="qv-slogan">One Smart Platform. Every Solution. Complete Control.</p>
      <p>Software and smart systems for education, business and government, from Dhaka HQ in Gulshan-1 and a branch in Meherpur. Hasan founded it in 2020 and has been its Managing Director since February 2024.</p>
      ${stats([['500+', 'Schools, chambers &amp; enterprises'], ['16', 'Ready-made ERP platforms'], ['64', 'Districts supported'], ['34+', 'Live campus portals']], 4)}
      ${head('·', 'The product family')}
      ${cards([['LearnERP', 'Education ERP for schools, colleges and universities', 'Education'], ['SmartHazira', 'Biometric attendance: face, fingerprint, RFID', 'Attendance'], ['Smart Advocate', 'Legal practice SaaS for chambers', 'Legal'], ['SoilSense', 'GIS platform for agriculture', 'Agritech'], ['Smart Classroom', 'Display, sound, CCTV/AI monitoring, access control', 'Hardware'], ['Business ERP', 'POS, HRM and accounting for SMEs', 'Business']], 3)}
    </section>

    <section class="qv-light">
      ${chapter('07', 'LearnERP', 'Your entire institution on one smart platform')}
      ${cards([['Attendance', 'Face, fingerprint, RFID, AI CCTV and geo-fence check-in; instant SMS to guardians', '01'], ['Fees', 'Online collection, auto-reconciliation, digital receipts; admit card unlocks on payment', '02'], ['Results', 'Automatic GPA/CGPA, tabulation sheets, CQ/MCQ question bank, digital marksheets', '03'], ['Admissions', 'Online forms, fee verification, seat allocation, waiting-list notices', '04'],
        ['Website CMS', 'A .edu.bd site synced with the ERP: notices, results, galleries', '05'], ['Security', 'AI CCTV, automated gate passes, visitor tracking, emergency alerts', '06'], ['University', 'Course registration, credits, transcripts, multi-campus, library, hostels', '07'], ['Documents', 'QR-verified admit cards, digital marksheets, portal receipts', '08']], 4)}
    </section>

    <section class="qv-dark">
      ${chapter('08', 'SIMS', 'Smart Industrial Micro Services')}
      <p>SIMS is the cluster that turns Smart Soft’s separate products into one service ecosystem. A school, a company or a ministry signs in once, holds one wallet, gets one bill and one ledger, and adds the modules it needs.</p>
      ${cards([['Core platform', 'Roles, wallets, billing, reseller commission, analytics, support', 'Now'], ['Live connections', 'Payment gateways, bank transfers and product activation go live', 'Next'], ['AI layer', 'AI across analytics, operations and customer service', 'Then'], ['Every industry', 'New modules beyond education: business, government, industry', 'Ahead']], 4)}
    </section>

    <section class="qv-dark">
      ${head('06', 'Leadership trajectory // 2013 → now')}
      <p class="qv-sub"># leadership seats held at the same time</p>
      ${chart}
    </section>

    <section class="qv-light qv-two qv-two--even">
      <div>${head('07', 'Organisations &amp; community')}
        ${rows([{ role: 'Committee Member', org: 'BASIS Startups', period: 'Jan 2026 – Present' }, ...m.directorships.filter((d) => d.role === 'Director'), ...m.volunteering])}</div>
      <div>${head('08', 'Ecosystem map')}
        <div class="qv-map"><span><b>Quantum Ventures</b>Managing Director</span><span><b>Smart Soft</b>MD · Founder</span>
          <strong>Hasan<br>Mahmud</strong><span><b>InterX</b>Director</span><span><b>BASIS</b>Startup Committee</span></div></div>
    </section>

    <section class="qv-dark">
      ${head('09', 'Highlights')}
      <div class="qv-grid qv-c3">${m.highlights.map((h, i) => `<button type="button" class="qv-shot" data-lb-open data-lb-group="highlights" data-lb-idx="${i}"><img src="${h.src}" alt="${h.alt}" loading="lazy"><span>${h.title}</span></button>`).join('')}</div>
      ${head('10', `Tour memories (${m.album.length} photos)`)}
      <div class="qv-grid qv-album">${m.album.map((a, i) => `<button type="button" class="qv-shot" data-lb-open data-lb-group="album-modal" data-lb-idx="${i}"><img src="${a.src}" alt="${a.alt}" loading="lazy"><span>${a.title}</span></button>`).join('')}</div>
    </section>

    <footer class="qv-dark qv-end">
      <h3 class="qv-name">Let’s start a journey together</h3>
      <p class="qv-kicker">${m.name} · ${m.designation}</p>
      <div class="qv-contact">${contactRows.map((r) => `<div><span>${r.icon}</span><p><small>${r.label}</small>${r.val}</p>
        <a href="${r.href}" ${r.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>${r.cta}</a><button type="button" data-copy-val="${r.copy}">Copy</button></div>`).join('')}</div>
      ${term(['<i>&gt;</i> journey.start(together)_'])}
    </footer>
  </div>`;
};
