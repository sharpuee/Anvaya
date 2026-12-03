(function () {
  'use strict';

  // ECC mainstream maintenance countdown (ends Dec 31, 2027)
  var eccEl = document.getElementById('ecc-days');
  if (eccEl) {
    var end = Date.UTC(2027, 11, 31);
    eccEl.textContent = String(Math.max(0, Math.ceil((end - Date.now()) / 86400000)));
  }

  // Path finder
  var PATHS = [
    { label: 'On SAP ECC today',
      title: 'Plan your move before the 2027 deadline',
      body: 'ECC mainstream maintenance ends on December 31, 2027. Extended maintenance runs to 2030 at a premium. A typical migration takes 12 to 24 months, so the time to decide is now.',
      first: 'S/4HANA readiness assessment, 4 weeks',
      steps: ['Analyze custom code, data and interfaces', 'Choose greenfield, brownfield or selective migration', 'Build the RISE with SAP business case', 'Migrate in planned waves with zero surprises'] },
    { label: 'On S/4HANA on premise',
      title: 'Move to the cloud and unlock SAP Business AI',
      body: 'Many AI agents and data services from SAP are cloud-first. Moving to S/4HANA Cloud with a clean core keeps you current and opens the door to them.',
      first: 'Clean core assessment, 3 weeks',
      steps: ['Score your core and list every modification', 'Plan the move to S/4HANA Cloud Private Edition', 'Refactor extensions onto SAP BTP', 'Connect data to SAP Business Data Cloud'] },
    { label: 'Already on SAP cloud ERP',
      title: 'Get full value from what you already pay for',
      body: 'Most companies use a fraction of what their cloud subscription includes. We find the gaps and switch on the features, agents and automations that pay back fastest.',
      first: 'Value and adoption review, 2 weeks',
      steps: ['Review adoption against your subscription', 'Activate quarterly-release features', 'Pilot Joule agents on one process', 'Hand over to managed services'] },
    { label: 'New to SAP',
      title: 'Start right with S/4HANA Public Cloud',
      body: 'Growing companies can go live on SAP best practice in months, not years, and avoid the customization debt older companies are now paying off.',
      first: 'Fit-to-standard sprint, 4 weeks',
      steps: ['Run fit-to-standard workshops', 'Set up through GROW with SAP', 'Integrate the apps you already use', 'Go live, then run with us'] }
  ];
  var TAB_BASE = 'border-radius: 999px; padding: 11px 20px; font-weight: 500; font-size: 15px; min-height: 44px; ';
  var TAB_ON = 'background: #7CE7FF; color: #06102B; border: 1px solid #7CE7FF';
  var TAB_OFF = 'background: transparent; color: #E8ECFF; border: 1px solid #3A4A8C';
  var tabsEl = document.getElementById('path-tabs');
  var tabButtons = [];

  function showPath(i) {
    var p = PATHS[i];
    tabButtons.forEach(function (b, k) {
      b.setAttribute('aria-pressed', k === i ? 'true' : 'false');
      b.setAttribute('style', TAB_BASE + (k === i ? TAB_ON : TAB_OFF));
    });
    document.getElementById('path-title').textContent = p.title;
    document.getElementById('path-body').textContent = p.body;
    document.getElementById('path-first').textContent = p.first;
    var ol = document.getElementById('path-steps');
    ol.innerHTML = '';
    p.steps.forEach(function (t, k) {
      var li = document.createElement('li');
      li.setAttribute('style', 'display: flex; gap: 16px; align-items: baseline');
      var n = document.createElement('span');
      n.setAttribute('style', "font-family: Sora, sans-serif; color: #7CE7FF; font-size: 15px; min-width: 22px");
      n.textContent = String(k + 1);
      var tx = document.createElement('span');
      tx.setAttribute('style', 'color: #E8ECFF');
      tx.textContent = t;
      li.appendChild(n); li.appendChild(tx); ol.appendChild(li);
    });
  }
  if (tabsEl) {
    PATHS.forEach(function (p, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = p.label;
      b.addEventListener('click', function () { showPath(i); });
      tabsEl.appendChild(b);
      tabButtons.push(b);
    });
    showPath(0);
  }

  // Upgradeability (clean core) quiz
  var QS = [
    'Our custom code uses only SAP-released APIs.',
    'We have a current inventory of custom objects and interfaces.',
    'Integrations run through middleware, not point to point.',
    'We can apply SAP upgrades without weeks of regression testing.',
    'Our master data has clear owners and quality checks.'
  ];
  var answers = [null, null, null, null, null];
  var BTN_BASE = 'min-width: 64px; min-height: 44px; border-radius: 6px; padding: 8px 16px; font-weight: 500; ';
  var ON = 'background: #7CE7FF; color: #06102B; border: 1px solid #7CE7FF';
  var OFF = 'background: transparent; color: #C3CAEA; border: 1px solid #3A4A8C';
  var quizEl = document.getElementById('quiz');
  var rows = [];

  function updateScore() {
    rows.forEach(function (r, i) {
      r.yes.setAttribute('aria-pressed', answers[i] === true ? 'true' : 'false');
      r.no.setAttribute('aria-pressed', answers[i] === false ? 'true' : 'false');
      r.yes.setAttribute('style', BTN_BASE + (answers[i] === true ? ON : OFF));
      r.no.setAttribute('style', BTN_BASE + (answers[i] === false ? ON : OFF));
    });
    var answered = answers.filter(function (a) { return a !== null; }).length;
    var score = answers.filter(function (a) { return a === true; }).length * 20;
    var band;
    if (answered < 5) band = ['Answer all five to see your result', 'It takes under a minute. Nothing is sent anywhere.'];
    else if (score <= 40) band = ['Heavy core', 'Upgrades are likely slow and costly, and AI agents will struggle. A clean core assessment is the best first step.'];
    else if (score <= 80) band = ['Getting there', 'You have good foundations. A few targeted fixes would cut upgrade effort and get you ready for SAP Business AI.'];
    else band = ['Clean and ready', 'Your core is in great shape. You are ready to put SAP AI agents to work on real processes.'];
    document.getElementById('score-value').textContent = String(score);
    document.getElementById('band-title').textContent = band[0];
    document.getElementById('band-body').textContent = band[1];
  }
  if (quizEl) {
    QS.forEach(function (q, i) {
      var row = document.createElement('div');
      row.setAttribute('style', 'display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; border-bottom: 1px solid #2C3A74; padding-bottom: 14px');
      var p = document.createElement('p');
      p.setAttribute('style', 'margin: 0; flex: 1 1 300px; color: #E8ECFF');
      p.textContent = q;
      var grp = document.createElement('div');
      grp.setAttribute('role', 'group');
      grp.setAttribute('aria-label', q);
      grp.setAttribute('style', 'display: flex; gap: 8px');
      var yes = document.createElement('button'); yes.type = 'button'; yes.textContent = 'Yes';
      var no = document.createElement('button'); no.type = 'button'; no.textContent = 'No';
      yes.addEventListener('click', function () { answers[i] = true; updateScore(); });
      no.addEventListener('click', function () { answers[i] = false; updateScore(); });
      grp.appendChild(yes); grp.appendChild(no);
      row.appendChild(p); row.appendChild(grp);
      quizEl.appendChild(row);
      rows.push({ yes: yes, no: no });
    });
    updateScore();
  }
})();
