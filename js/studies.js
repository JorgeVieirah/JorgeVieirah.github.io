/* ============================================================
   Estudos & certificações — roadmap por trilha
   Conteúdo em dados (PT/EN); a seção é montada a partir daqui.
   ============================================================ */
(() => {
  const GH = 'https://github.com/JorgeVieirah/';

  // t(pt, en) guarda os dois idiomas
  const t = (pt, en) => ({ pt, en: en || pt });

  const TRACKS = [
    {
      id: 'seguranca', icon: 'shield',
      label: t('segurança', 'security'),
      title: t('Trilha de Segurança', 'Security track'),
      desc: t('Dos fundamentos à detecção: a base que uso no dia a dia da infraestrutura e na pesquisa.',
              'From fundamentals to detection: the base I use in day-to-day infrastructure and in my research.'),
      stages: [
        {
          id: 'g-fund', file: 'google-fundamentos.md', status: 'done', badge: 'assets/img/google-cyber.png',
          title: t('Fundamentos e gestão de riscos', 'Fundamentals and risk management'),
          issuer: 'Google · Coursera', date: t('ago 2025', 'Aug 2025'),
          courses: ['Foundations of Cybersecurity', 'Play It Safe: Manage Security Risks'],
          summary: t('Onde tudo começou: o que é segurança, como as ameaças evoluíram e como transformar risco em controle.',
                     'Where it all started: what security is, how threats evolved and how to turn risk into controls.'),
          topics: [
            [t('Tríade CID', 'CIA triad'), t('Confidencialidade, integridade e disponibilidade como régua para avaliar qualquer incidente ou controle.', 'Confidentiality, integrity and availability as the yardstick for any incident or control.')],
            [t('Frameworks NIST', 'NIST frameworks'), t('NIST CSF e RMF para organizar o trabalho de segurança em funções e etapas.', 'NIST CSF and RMF to organize security work into functions and steps.')],
            [t('Domínios do CISSP', 'CISSP domains'), t('Os 8 domínios como mapa das áreas de segurança.', 'The 8 domains as a map of the security field.')],
            [t('Ameaça, vulnerabilidade e risco', 'Threat, vulnerability and risk'), t('Diferença entre os três e como priorizar o que tratar primeiro.', 'How the three differ and how to prioritize what to fix first.')],
            [t('Playbooks e SIEM', 'Playbooks and SIEM'), t('Primeiro contato com ferramentas e roteiros de resposta.', 'First contact with response tools and runbooks.')],
            [t('Ética em segurança', 'Security ethics'), t('Limites legais e éticos de quem trabalha com dados e acessos.', 'Legal and ethical limits when working with data and access.')]
          ],
          tools: ['NIST CSF', 'NIST RMF', 'CISSP', 'SIEM'],
          applied: { label: t('Inventário e gestão de dispositivos', 'Device inventory and management'), href: GH + 'gestao-dispositivos' },
          verify: 'https://coursera.org/verify/GTTEY60DF2ZZ'
        },
        {
          id: 'g-net', file: 'google-redes-linux-sql.md', status: 'done', badge: 'assets/img/google-cyber.png',
          title: t('Redes, Linux e SQL', 'Networks, Linux and SQL'),
          issuer: 'Google · Coursera', date: t('2025 – 2026', '2025 – 2026'),
          courses: ['Connect and Protect: Networks and Network Security', 'Tools of the Trade: Linux and SQL'],
          summary: t('Como as redes funcionam, como são atacadas e as ferramentas de linha de comando que todo analista usa.',
                     'How networks work, how they are attacked and the command-line tools every analyst uses.'),
          topics: [
            [t('TCP/IP e protocolos', 'TCP/IP and protocols'), t('Camadas, portas e o caminho de um pacote pela rede.', 'Layers, ports and the path a packet takes.')],
            [t('Firewall, VPN e segmentação', 'Firewall, VPN and segmentation'), t('Como isolar e proteger partes da rede.', 'How to isolate and protect parts of a network.')],
            [t('Hardening', 'Hardening'), t('Reduzir a superfície de ataque de redes, sistemas e servidores.', 'Reducing the attack surface of networks, systems and servers.')],
            [t('Linux e Bash', 'Linux and Bash'), t('Navegação, permissões, usuários e autenticação pelo terminal.', 'Navigation, permissions, users and authentication from the terminal.')],
            [t('SQL para investigação', 'SQL for investigations'), t('Consultas, filtros e joins para encontrar eventos em bases de logs.', 'Queries, filters and joins to find events in log databases.')]
          ],
          tools: ['Linux', 'Bash', 'SQL', 'TCP/IP', 'VPN'],
          applied: { label: t('Infra na Delly’s: rede Meraki, AD e servidores', 'Infra at Delly’s: Meraki network, AD and servers'), href: '#experiencia' }
        },
        {
          id: 'g-det', file: 'google-deteccao-resposta.md', status: 'done', badge: 'assets/img/google-cyber.png',
          title: t('Detecção, resposta e automação', 'Detection, response and automation'),
          issuer: 'Google · Coursera', date: t('fev 2026', 'Feb 2026'),
          courses: ['Assets, Threats, and Vulnerabilities', 'Sound the Alarm: Detection and Response', 'Automate Cybersecurity Tasks with Python', 'Put It to Work: Prepare for Cybersecurity Jobs', 'Accelerate Your Job Search with AI'],
          summary: t('Fecha o certificado profissional (9 cursos): proteger ativos, detectar incidentes e automatizar com Python.',
                     'Completes the professional certificate (9 courses): protecting assets, detecting incidents and automating with Python.'),
          topics: [
            [t('Ativos e vulnerabilidades', 'Assets and vulnerabilities'), t('Classificar ativos, mapear ameaças e avaliar vulnerabilidades.', 'Classifying assets, mapping threats and assessing vulnerabilities.')],
            [t('IDS e análise de tráfego', 'IDS and traffic analysis'), t('Ler pacotes e regras de detecção (Suricata, tcpdump, Wireshark).', 'Reading packets and detection rules (Suricata, tcpdump, Wireshark).')],
            [t('Logs e SIEM', 'Logs and SIEM'), t('Buscar e correlacionar eventos em SIEM (Splunk, Chronicle).', 'Searching and correlating events in a SIEM (Splunk, Chronicle).')],
            [t('Resposta a incidentes', 'Incident response'), t('Ciclo de vida do incidente: detectar, conter, erradicar e recuperar.', 'Incident lifecycle: detect, contain, eradicate and recover.')],
            [t('Python para segurança', 'Python for security'), t('Scripts para analisar logs e automatizar tarefas repetitivas.', 'Scripts to parse logs and automate repetitive tasks.')]
          ],
          tools: ['Python', 'Suricata', 'Wireshark', 'tcpdump', 'Splunk', 'Chronicle'],
          applied: { label: t('Pesquisa PIBITI: detecção de exfiltração', 'PIBITI research: exfiltration detection'), href: '#pesquisa' },
          verify: 'https://coursera.org/verify/professional-cert/85VJQE9H7X8I'
        },
        {
          id: 'cisco-intro', file: 'cisco-intro-ciberseguranca.md', status: 'done', badge: 'assets/img/cisco-intro.png',
          title: t('Introdução à Cibersegurança', 'Introduction to Cybersecurity'),
          issuer: 'Cisco Networking Academy', date: t('2026', '2026'),
          summary: t('Visão geral do cenário de ameaças e de como proteger dados pessoais e de empresas.',
                     'An overview of the threat landscape and of protecting personal and company data.'),
          topics: [
            [t('Tipos de ataque', 'Attack types'), t('Malware, phishing, engenharia social e negação de serviço.', 'Malware, phishing, social engineering and denial of service.')],
            [t('Proteção de dados e privacidade', 'Data protection and privacy'), t('Boas práticas para dispositivos, senhas e dados pessoais.', 'Good practices for devices, passwords and personal data.')],
            [t('Defesa da organização', 'Defending the organization'), t('Camadas de defesa, políticas e conscientização.', 'Defense layers, policies and awareness.')]
          ],
          tools: [t('Conscientização', 'Awareness'), t('Boas práticas', 'Good practices')]
        },
        {
          id: 'cisco-eh', file: 'cisco-ethical-hacker.md', status: 'done', badge: 'assets/img/cisco-hacker.png',
          title: t('Ethical Hacker', 'Ethical Hacker'),
          issuer: 'Cisco Networking Academy', date: t('2026', '2026'),
          summary: t('O outro lado: como um pentest é planejado e executado, para entender o que precisa ser defendido.',
                     'The other side: how a pentest is planned and run, to understand what needs defending.'),
          topics: [
            [t('Planejamento e escopo', 'Planning and scoping'), t('Regras de engajamento, escopo e aspectos legais de um teste.', 'Rules of engagement, scope and legal aspects of a test.')],
            [t('Reconhecimento e varredura', 'Recon and scanning'), t('Coleta de informações e varredura de vulnerabilidades.', 'Information gathering and vulnerability scanning.')],
            [t('Ataques a aplicações', 'Application attacks'), t('Injeção de SQL, XSS e outras falhas de aplicações web.', 'SQL injection, XSS and other web application flaws.')],
            [t('Redes e engenharia social', 'Networks and social engineering'), t('Exploração de redes com e sem fio e ataques a pessoas.', 'Exploiting wired and wireless networks and attacks on people.')],
            [t('Relatório', 'Reporting'), t('Documentar achados e recomendar correções.', 'Documenting findings and recommending fixes.')]
          ],
          tools: ['Kali Linux', 'Nmap', 'OWASP', 'Burp Suite'],
          applied: { label: t('Simulador de detecção de SQL Injection', 'SQL Injection detection simulator'), href: GH + 'Simulador-de-SQL-Injection-Detector' }
        }
      ]
    },
    {
      id: 'ia', icon: 'brain',
      label: t('ia & dados', 'ai & data'),
      title: t('Trilha de IA & Dados', 'AI & Data track'),
      desc: t('Da base conceitual à pesquisa aplicada: IA usada para proteger dados.',
              'From the concepts to applied research: AI used to protect data.'),
      stages: [
        {
          id: 'senai-ia', file: 'senai-fundamentos-ia.md', status: 'done',
          title: t('Fundamentos da Inteligência Artificial', 'Artificial Intelligence fundamentals'),
          issuer: 'SENAI-SP', date: t('ago 2025 · 8h', 'Aug 2025 · 8h'),
          summary: t('O que é IA tradicional e generativa, onde ela ajuda no trabalho e como usá-la com responsabilidade.',
                     'What traditional and generative AI are, where they help at work and how to use them responsibly.'),
          topics: [
            [t('IA tradicional × generativa', 'Traditional × generative AI'), t('Diferenças, aplicações e o impacto nos mecanismos de busca.', 'Differences, uses and the impact on search engines.')],
            [t('Produtividade com IA', 'Productivity with AI'), t('Onde a IA melhora tarefas diárias e processos de trabalho.', 'Where AI improves daily tasks and work processes.')],
            [t('Ética e uso responsável', 'Ethics and responsible use'), t('Riscos, vieses e boas práticas no uso de IA.', 'Risks, bias and good practices when using AI.')]
          ],
          tools: [t('IA generativa', 'Generative AI'), t('Ética em IA', 'AI ethics')]
        },
        {
          id: 'pibiti', file: 'pibiti-exfiltracao.md', status: 'doing',
          title: t('Pesquisa: IA contra vazamento de dados', 'Research: AI against data leaks'),
          issuer: 'PIBITI · Wyden', date: t('em desenvolvimento', 'in development'),
          summary: t('Iniciação científica: um protótipo que detecta exfiltração e dados sensíveis (LGPD) para OSCs de Manaus. Aprendendo enquanto construo.',
                     'Undergraduate research: a prototype that detects exfiltration and sensitive data (LGPD) for NGOs in Manaus. Learning while building.'),
          topics: [
            [t('Autoencoders', 'Autoencoders'), t('Aprender o tráfego normal para sinalizar anomalias.', 'Learning normal traffic to flag anomalies.')],
            [t('NLP com BERTimbau', 'NLP with BERTimbau'), t('Identificar dados pessoais em textos em português.', 'Finding personal data in Portuguese text.')],
            [t('Detecção de anomalias', 'Anomaly detection'), t('Métricas, limiares e falsos positivos.', 'Metrics, thresholds and false positives.')],
            [t('LGPD', 'LGPD (Brazil’s GDPR)'), t('Quais dados são sensíveis e por que protegê-los.', 'Which data is sensitive and why it must be protected.')]
          ],
          tools: ['Python', 'PyTorch', 'BERTimbau', 'scikit-learn'],
          applied: { label: t('Repositório da pesquisa', 'Research repository'), href: GH + 'pibiti-pibid-osc' }
        },
        {
          id: 'proximo-ia', file: 'proximos-passos.md', status: 'next',
          title: t('Próximos passos em IA', 'Next steps in AI'),
          issuer: t('em planejamento', 'in planning'), date: t('contínuo', 'ongoing'),
          summary: t('Aprofundar os conhecimentos na área e aplicar em projetos reais, unindo IA e segurança.',
                     'Deepen my knowledge in the field and apply it to real projects, bringing AI and security together.'),
          topics: [
            [t('Machine learning', 'Machine learning'), t('Ir além do básico: modelos, validação e métricas.', 'Going beyond the basics: models, validation and metrics.')],
            [t('MLOps', 'MLOps'), t('Colocar modelos para rodar de verdade e monitorá-los.', 'Running models for real and monitoring them.')],
            [t('Projetos aplicados', 'Applied projects'), t('Transformar o que estudo em ferramentas úteis.', 'Turning what I study into useful tools.')]
          ],
          tools: ['Python', 'MLOps']
        }
      ]
    },
    {
      id: 'base', icon: 'code',
      label: t('base', 'foundations'),
      title: t('Trilha de Base', 'Foundations track'),
      desc: t('Lógica e desenvolvimento: o que sustenta todo o resto.',
              'Logic and development: what holds everything else up.'),
      stages: [
        {
          id: 'voitto', file: 'voitto-logica.md', status: 'done',
          title: t('Lógica de Programação', 'Programming Logic'),
          issuer: 'Grupo Voitto', date: t('jun 2024 · 4h', 'Jun 2024 · 4h'),
          summary: t('O primeiro curso: pensar em algoritmos antes de pensar em linguagem.',
                     'My first course: thinking in algorithms before thinking in languages.'),
          topics: [
            [t('Algoritmos e pseudocódigo', 'Algorithms and pseudocode'), t('Representar soluções passo a passo.', 'Representing solutions step by step.')],
            [t('Variáveis e operadores', 'Variables and operators'), t('Tipos, constantes, entrada e saída de dados.', 'Types, constants, input and output.')],
            [t('Condicionais e repetição', 'Conditionals and loops'), t('Se/senão, escolha-caso, enquanto, repetir e para.', 'If/else, switch, while, repeat and for.')],
            [t('Vetores e matrizes', 'Arrays and matrices'), t('Estruturas de dados e algoritmos que as manipulam.', 'Data structures and algorithms that handle them.')]
          ],
          tools: [t('Pseudocódigo', 'Pseudocode'), t('Algoritmos', 'Algorithms')]
        },
        {
          id: 'ads', file: 'ads-wyden.md', status: 'doing',
          title: t('Análise e Desenvolvimento de Sistemas', 'Systems Analysis and Development'),
          issuer: 'Wyden · Manaus', date: t('conclusão dez 2026', 'graduating Dec 2026'),
          summary: t('A graduação que juntou programação, banco de dados e engenharia de software.',
                     'The degree that brought together programming, databases and software engineering.'),
          topics: [
            [t('Programação', 'Programming'), t('Python, JavaScript e orientação a objetos.', 'Python, JavaScript and object orientation.')],
            [t('Banco de dados', 'Databases'), t('Modelagem e SQL.', 'Modeling and SQL.')],
            [t('Engenharia de software', 'Software engineering'), t('Requisitos, versionamento e boas práticas.', 'Requirements, versioning and good practices.')]
          ],
          tools: ['Python', 'JavaScript', 'SQL', 'Git'],
          applied: { label: t('Termo de responsabilidade automatizado', 'Automated responsibility form'), href: GH + 'Auto-Termo-Responsabilidade' }
        }
      ]
    }
  ];

  // chave de cada tópico: o mesmo assunto estudado em mais de um curso
  const KEYS = {
    'g-fund': ['cid', 'nist', 'cissp', 'risco', 'siem', 'etica'],
    'g-net': ['redes', 'firewall', 'hardening', 'linux', 'sql'],
    'g-det': ['risco', 'deteccao', 'siem', 'ir', 'python'],
    'cisco-intro': ['ataques', 'privacidade', 'defesa'],
    'cisco-eh': ['escopo', 'recon', 'ataques', 'redes', 'relatorio'],
    'senai-ia': ['ia', 'produtividade', 'etica'],
    'pibiti': ['autoencoder', 'nlp', 'deteccao', 'privacidade'],
    'proximo-ia': ['ml', 'mlops', 'projetos'],
    'voitto': ['algoritmos', 'variaveis', 'controle', 'estruturas'],
    'ads': ['python', 'sql', 'engsw']
  };
  TRACKS.forEach(tr => tr.stages.forEach(st => st.topics.forEach((tp, k) => { tp.key = (KEYS[st.id] || [])[k] || st.id + k; })));
  // onde cada chave aparece
  const WHERE = {};
  TRACKS.forEach((tr, ti) => tr.stages.forEach((st, si) => st.topics.forEach((tp, k) => {
    (WHERE[tp.key] = WHERE[tp.key] || []).push({ ti, si, k, tr, st });
  })));

  const STATUS = {
    done:  { pt: 'concluído', en: 'completed', mark: '●' },
    doing: { pt: 'estudando', en: 'studying', mark: '◐' },
    next:  { pt: 'próximo',   en: 'next',      mark: '○' }
  };
  const ICONS = {
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"/>',
    brain: '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>'
  };
  const FLASK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 001.3 2h12.4a1.5 1.5 0 001.3-2L14 9V3"/></svg>';

  let lang = 'pt';
  let current = 0;
  let flat = []; // [{track, stage}] da trilha ativa, para navegar no modal
  let modalIdx = 0;
  const L = v => (v && typeof v === 'object' && 'pt' in v) ? v[lang] : v;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const $ = id => document.getElementById(id);
  const tabsEl = $('stTabs'), panel = $('stPanel'), legend = $('stLegend'), stats = $('stStats');
  const modal = $('stModal');
  if (!tabsEl) return;

  function renderStats() {
    const all = TRACKS.flatMap(tr => tr.stages);
    const items = [
      [5, lang === 'en' ? 'certificates' : 'certificados'],
      [9, lang === 'en' ? 'Google courses' : 'cursos Google'],
      [TRACKS.length, lang === 'en' ? 'study tracks' : 'trilhas de estudo'],
      [all.filter(s => s.status === 'doing').length, lang === 'en' ? 'in progress' : 'em andamento']
    ];
    stats.innerHTML = items.map(([n, l]) => `<span><b>${n}</b>${l}</span>`).join('');
  }

  function renderTabs() {
    tabsEl.innerHTML = TRACKS.map((tr, i) => `
      <button role="tab" class="st-tab${i === current ? ' on' : ''}" aria-selected="${i === current}" data-i="${i}">
        <svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[tr.icon]}</svg>${esc(L(tr.label))}<span class="st-count">${tr.stages.length}</span>
      </button>`).join('');
    legend.innerHTML = Object.values(STATUS).map(s => `<li><i>${s.mark}</i>${s[lang]}</li>`).join('');
    $('stPromptTrack').textContent = TRACKS[current].id + '/';
  }

  const HASH = id => { let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(16).slice(0, 7).padStart(7, '0'); };

  function renderPanel() {
    const tr = TRACKS[current];
    flat = tr.stages;
    const n = tr.stages.length;
    const done = tr.stages.filter(s => s.status === 'done').length;
    const doing = tr.stages.filter(s => s.status === 'doing').length;
    const sum = lang === 'en'
      ? `${n} stages · ${done} completed${doing ? ` · ${doing} in progress` : ''}`
      : `${n} etapas · ${done} concluídas${doing ? ` · ${doing} em andamento` : ''}`;

    const rows = tr.stages.map((s, i) => {
      const sideOf = sideMap(tr);
      const L_ = [], R_ = [];
      s.topics.forEach((tp, k) => {
        const forced = sideOf[tp.key];
        if (forced === 'l') L_.push(k); else if (forced === 'r') R_.push(k);
      });
      s.topics.forEach((tp, k) => {
        if (L_.includes(k) || R_.includes(k)) return;
        (L_.length <= R_.length ? L_ : R_).push(k);
      });
      const chip = k => {
        const tp = s.topics[k], n = WHERE[tp.key].length;
        const rep = n > 1 ? `<sup class="rep" title="${lang === 'en' ? 'studied in' : 'estudado em'} ${n} ${lang === 'en' ? 'courses' : 'cursos'}">×${n}</sup>` : '';
        return `<button class="st-chip${n > 1 ? ' multi' : ''}" data-s="${i}" data-k="${k}" data-key="${tp.key}" style="--c:${k}"><span class="port" aria-hidden="true"></span>${esc(L(tp[0]))}${rep}</button>`;
      };
      const left = L_.map(chip).join('');
      const right = R_.map(chip).join('');
      const ext = s.applied && s.applied.href.startsWith('http') ? 'target="_blank" rel="noopener"' : '';
      const applied = s.applied ? `<a class="st-applied" href="${s.applied.href}" ${ext}><span class="port" aria-hidden="true"></span><small>${lang === 'en' ? 'applied in' : 'aplicado em'}</small><b>${esc(L(s.applied.label))}</b><span class="arr">→</span></a>` : '';
      const core = s.badge ? `<img src="${s.badge}" alt="">` : `<span>${String(i + 1).padStart(2, '0')}</span>`;
      return `
        <li class="st-node-row ${s.status}" style="--i:${i}">
          <svg class="st-wires" aria-hidden="true"></svg>
          <div class="st-side l">${left}</div>
          <div class="st-center">
            <button class="st-hub" data-s="${i}" aria-label="${esc(L(s.title))}">
              <span class="ring"></span><span class="core">${core}</span>
            </button>
            <button class="st-title" data-s="${i}">${esc(L(s.title))}</button>
            <div class="st-meta">${esc(L(s.issuer))} · ${esc(L(s.date))}</div>
            <span class="st-state"><i>${STATUS[s.status].mark}</i>${STATUS[s.status][lang]}</span>
          </div>
          <div class="st-side r">${right}</div>
          <div class="st-applied-wrap">${applied}</div>
        </li>`;
    }).join('');

    panel.innerHTML = `
      <div class="st-head">
        <h3>${esc(L(tr.title))}</h3>
        <p>${esc(L(tr.desc))}</p>
        <div class="st-bar"><i class="doing" style="--p2:${(done + doing) / n * 100}%"></i><i style="--p:${done / n * 100}%"></i></div>
        <div class="st-sum">${sum}</div>
      </div>
      <ol class="st-graph">${rows}</ol>`;
    requestAnimationFrame(() => { drawWires(); drawLinks(); observeRows(); });
  }

  // posição sem efeito de animação (translate/scale): soma offsets até o contêiner
  function box(el, root) {
    let x = 0, y = 0, n = el;
    while (n && n !== root) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { left: x, top: y, width: el.offsetWidth, height: el.offsetHeight, right: x + el.offsetWidth, bottom: y + el.offsetHeight };
  }

  // repetidos dentro da trilha: alterna lado esquerdo/direito por assunto
  function sideMap(tr) {
    const map = {}; let flip = 0;
    tr.stages.forEach(st => st.topics.forEach(tp => {
      const inTrack = WHERE[tp.key].filter(w => w.tr === tr).length;
      if (inTrack > 1 && !map[tp.key]) map[tp.key] = (flip++ % 2) ? 'r' : 'l';
    }));
    return map;
  }

  // fio de "reforço": liga o mesmo assunto entre cursos diferentes da trilha
  function drawLinks() {
    const graph = panel.querySelector('.st-graph'); if (!graph) return;
    let svg = graph.querySelector('.st-links');
    if (!svg) { svg = document.createElementNS(SVGNS, 'svg'); svg.setAttribute('class', 'st-links'); svg.setAttribute('aria-hidden', 'true'); graph.prepend(svg); }
    svg.innerHTML = '';
    if (!window.matchMedia('(min-width: 861px)').matches) return;
    svg.setAttribute('viewBox', `0 0 ${graph.offsetWidth} ${graph.offsetHeight}`);
    const G = { left: 0, top: 0 };
    const byKey = {};
    graph.querySelectorAll('.st-chip.multi').forEach(c => (byKey[c.dataset.key] = byKey[c.dataset.key] || []).push(c));
    Object.entries(byKey).forEach(([key, chips]) => {
      for (let j = 0; j < chips.length - 1; j++) {
        const a = box(chips[j], graph), b = box(chips[j + 1], graph);
        const left = !!chips[j].closest('.st-side.l');
        const ax = (left ? a.left : a.right) - G.left, ay = a.top + a.height / 2 - G.top;
        const bx = (left ? b.left : b.right) - G.left, by = b.top + b.height / 2 - G.top;
        const out = left ? Math.min(ax, bx) - 70 : Math.max(ax, bx) + 70;
        const d = `M${ax},${ay} C${out},${ay} ${out},${by} ${bx},${by}`;
        const p = document.createElementNS(SVGNS, 'path');
        p.setAttribute('d', d); p.setAttribute('class', 'lk'); p.dataset.key = key; svg.appendChild(p);
        const mid = document.createElementNS(SVGNS, 'text');
        mid.setAttribute('x', out + (left ? -6 : 6)); mid.setAttribute('y', (ay + by) / 2);
        mid.setAttribute('text-anchor', left ? 'end' : 'start'); mid.setAttribute('class', 'lk-t'); mid.dataset.key = key;
        mid.textContent = lang === 'en' ? 'reinforced' : 'reforçado';
        svg.appendChild(mid);
      }
    });
  }

  // passar o mouse num tópico acende todas as vezes em que ele aparece
  panel.addEventListener('mouseover', e => {
    const c = e.target.closest('.st-chip.multi');
    panel.querySelectorAll('.lit').forEach(x => x.classList.remove('lit'));
    if (!c) return;
    panel.querySelectorAll(`[data-key="${c.dataset.key}"]`).forEach(x => x.classList.add('lit'));
  });

  /* ---------- fios: liga cada tópico (e o projeto aplicado) ao nó do curso ---------- */
  const SVGNS = 'http://www.w3.org/2000/svg';
  function drawWires() {
    const wide = window.matchMedia('(min-width: 861px)').matches;
    panel.querySelectorAll('.st-node-row').forEach(row => {
      const svg = row.querySelector('.st-wires');
      svg.innerHTML = '';
      if (!wide) { row.querySelectorAll('.st-side').forEach(sd => sd.style.marginTop = ''); return; }
      // centraliza a pilha de tópicos na altura do nó, para os fios não cruzarem o texto
      const hubEl = row.querySelector('.st-hub');
      const hubMid = hubEl.offsetTop + hubEl.offsetHeight / 2;
      row.querySelectorAll('.st-side').forEach(sd => { sd.style.marginTop = Math.round(hubMid - sd.offsetHeight / 2) + 'px'; });
      const R = { left: 0, top: 0 };
      svg.setAttribute('viewBox', `0 0 ${row.offsetWidth} ${row.offsetHeight}`);
      const hub = box(row.querySelector('.st-hub'), row);
      const cx = hub.left + hub.width / 2 - R.left, cy = hub.top + hub.height / 2 - R.top, r = hub.width / 2 + 6;
      const add = (d, cls, k) => {
        const p = document.createElementNS(SVGNS, 'path');
        p.setAttribute('d', d); p.setAttribute('pathLength', '1'); p.setAttribute('class', cls);
        p.style.setProperty('--k', k);
        svg.appendChild(p);
        // pacote de dados correndo pelo fio
        const c = document.createElementNS(SVGNS, 'circle');
        c.setAttribute('r', '2.2'); c.setAttribute('class', 'pkt ' + cls);
        const m = document.createElementNS(SVGNS, 'animateMotion');
        m.setAttribute('dur', (2.6 + Math.random() * 2.4).toFixed(2) + 's');
        m.setAttribute('repeatCount', 'indefinite');
        m.setAttribute('begin', (Math.random() * 3).toFixed(2) + 's');
        m.setAttribute('path', d);
        if (cls.includes('l')) m.setAttribute('keyPoints', '0;1'); 
        m.setAttribute('keyTimes', '0;1'); m.setAttribute('calcMode', 'linear');
        c.appendChild(m); svg.appendChild(c);
      };
      row.querySelectorAll('.st-side.l .st-chip').forEach((ch, k) => {
        const b = box(ch, row);
        const x1 = b.right - R.left, y1 = b.top + b.height / 2 - R.top;
        const x2 = cx - r, y2 = cy, dx = (x2 - x1) * .55;
        add(`M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`, 'w l', k);
      });
      row.querySelectorAll('.st-side.r .st-chip').forEach((ch, k) => {
        const b = box(ch, row);
        const x1 = b.left - R.left, y1 = b.top + b.height / 2 - R.top;
        const x2 = cx + r, y2 = cy, dx = (x1 - x2) * .55;
        add(`M${x2},${y2} C${x2 + dx},${y2} ${x1 - dx},${y1} ${x1},${y1}`, 'w r', k);
      });
      const ap = row.querySelector('.st-applied');
      if (ap) {
        const b = box(ap, row), meta = box(row.querySelector('.st-state'), row);
        const x1 = cx, y1 = meta.bottom - R.top + 6, x2 = b.left + b.width / 2 - R.left, y2 = b.top - R.top;
        add(`M${x1},${y1} C${x1},${y1 + (y2 - y1) * .6} ${x2},${y2 - (y2 - y1) * .6} ${x2},${y2}`, 'w ap', 0);
      }
    });
  }

  let rowIO = null;
  function observeRows() {
    if (rowIO) rowIO.disconnect();
    const rows = panel.querySelectorAll('.st-node-row');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      rows.forEach(r => r.classList.add('on')); return;
    }
    rowIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('on', e.isIntersecting)),
      { threshold: 0.25, rootMargin: '0px 0px -8% 0px' });
    rows.forEach(r => rowIO.observe(r));
  }
  let wt;
  window.addEventListener('resize', () => { clearTimeout(wt); wt = setTimeout(() => { drawWires(); drawLinks(); }, 150); });
  // imagens/fontes podem mudar o tamanho depois: redesenha
  window.addEventListener('load', () => { drawWires(); drawLinks(); });
  if (document.fonts) document.fonts.ready.then(() => { drawWires(); drawLinks(); });

  function renderAll() { renderStats(); renderTabs(); renderPanel(); if (!modal.hidden) renderModal(); }

  /* ---------- modal: "cat curso.md" ---------- */
  let lastFocus = null, hiTopic = -1;
  function openModal(i, k = -1) {
    modalIdx = i; hiTopic = k; lastFocus = document.activeElement;
    modal.hidden = false; document.body.classList.add('st-lock');
    renderModal();
    requestAnimationFrame(() => modal.classList.add('open'));
    modal.querySelector('.st-x').focus();
  }
  function closeModal() {
    modal.classList.remove('open'); document.body.classList.remove('st-lock');
    setTimeout(() => { modal.hidden = true; }, 180);
    if (lastFocus) lastFocus.focus();
  }
  function renderModal() {
    const s = flat[modalIdx], tr = TRACKS[current];
    $('stmFile').textContent = 'cat ' + s.file;
    $('stmCount').textContent = `${modalIdx + 1} / ${flat.length}`;
    const courses = s.courses ? `
      <div class="stm-label">${lang === 'en' ? 'courses in this stage' : 'cursos desta etapa'}</div>
      <ul class="stm-courses">${s.courses.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : '';
    const topics = s.topics.map((tp, k) => {
      const others = WHERE[tp.key].filter(w => w.st !== s);
      const also = others.length ? `<em class="also">↻ ${lang === 'en' ? 'also studied in' : 'também estudado em'}: ${others.map(w => esc(L(w.st.title)) + (w.tr !== TRACKS[current] ? ` <i>(${esc(L(w.tr.label))})</i>` : '')).join(' · ')}</em>` : '';
      return `<li class="${k === hiTopic ? 'hi' : ''}"><b>${esc(L(tp[0]))}</b><span>${esc(L(tp[1]))}</span>${also}</li>`;
    }).join('');
    const tools = s.tools.map(x => `<li>${esc(L(x))}</li>`).join('');
    const applied = s.applied ? `
      <div class="stm-label">${lang === 'en' ? 'where I applied it' : 'onde apliquei'}</div>
      <a class="st-applied in-modal" href="${s.applied.href}" ${s.applied.href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} data-closeonnav>
        <span class="st-flask">${FLASK}</span><span>${esc(L(s.applied.label))}</span><span class="st-go">›</span></a>` : '';
    const verify = s.verify ? `<a class="stm-verify" href="${s.verify}" target="_blank" rel="noopener">✓ ${lang === 'en' ? 'verify certificate' : 'verificar certificado'} ↗</a>` : '';
    $('stmBody').innerHTML = `
      <div class="stm-path">${esc(L(tr.label))} · ${lang === 'en' ? 'stage' : 'etapa'} ${String(modalIdx + 1).padStart(2, '0')}</div>
      <span class="st-state big ${s.status}"><i>${STATUS[s.status].mark}</i>${STATUS[s.status][lang]}</span>
      <h3 id="stmTitle">${esc(L(s.title))}</h3>
      <div class="stm-issuer">${esc(L(s.issuer))} · ${esc(L(s.date))}</div>
      <p class="stm-sum">${esc(L(s.summary))}</p>
      ${courses}
      <div class="stm-label">${lang === 'en' ? 'what I learned' : 'o que aprendi'}</div>
      <ul class="stm-topics">${topics}</ul>
      <div class="stm-label">${lang === 'en' ? 'concepts & tools' : 'conceitos e ferramentas'}</div>
      <ul class="stm-tools">${tools}</ul>
      ${applied}
      ${verify}`;
    $('stmPrev').disabled = modalIdx === 0;
    $('stmNext').disabled = modalIdx === flat.length - 1;
    const hi = $('stmBody').querySelector('.hi');
    if (hi) hi.scrollIntoView({ block: 'nearest' });
  }

  tabsEl.addEventListener('click', e => {
    const b = e.target.closest('.st-tab'); if (!b) return;
    current = +b.dataset.i; renderTabs(); renderPanel();
  });
  tabsEl.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    current = (current + (e.key === 'ArrowRight' ? 1 : TRACKS.length - 1)) % TRACKS.length;
    renderTabs(); renderPanel(); tabsEl.querySelector('.on').focus();
  });
  panel.addEventListener('click', e => {
    const n = e.target.closest('.st-title, .st-chip, .st-hub'); if (!n) return;
    openModal(+n.dataset.s, n.dataset.k !== undefined ? +n.dataset.k : -1);
  });
  modal.addEventListener('click', e => {
    if (e.target.closest('[data-close]')) closeModal();
    else if (e.target.closest('[data-closeonnav]') && e.target.closest('a').getAttribute('href').startsWith('#')) closeModal();
  });
  $('stmPrev').addEventListener('click', () => { if (modalIdx > 0) { modalIdx--; hiTopic = -1; renderModal(); } });
  $('stmNext').addEventListener('click', () => { if (modalIdx < flat.length - 1) { modalIdx++; hiTopic = -1; renderModal(); } });
  document.addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') $('stmNext').click();
    if (e.key === 'ArrowLeft') $('stmPrev').click();
  });

  // a sequência só começa quando a seção aparece na tela
  document.addEventListener('langchange', e => { lang = e.detail === 'en' ? 'en' : 'pt'; renderAll(); });
  renderAll();
})();
