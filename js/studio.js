(() => {
  "use strict";
  const $ = (q, root = document) => root.querySelector(q),
    all = (q, r = document) => [...r.querySelectorAll(q)],
    en = document.documentElement.lang === "en",
    L = (p, e) => (en ? e : p);
  const ui = $("#studio"),
    surface = $("#surface"),
    tools = $("#tools");
  const node = (p, tag, text = "", cls = "") => {
    const x = document.createElement(tag);
    x.className = cls;
    x.textContent = text;
    p.append(x);
    return x;
  };
  const btn = (p, label, fn) => {
    const b = node(p, "button", label);
    b.type = "button";
    b.onclick = fn;
    return b;
  };
  function read(key, def) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? def;
    } catch {
      return def;
    }
  }
  function save(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }
  const data = window.hotelData.flatMap((w, i) =>
    w.map(([n, adr], d) => ({
      week: i + 1,
      day: d + 1,
      n,
      adr,
      total: n * adr,
    })),
  );
  const currency = (v) =>
    v.toLocaleString(en ? "en-US" : "pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  const apps = {},
    labs = ["sql", "network", "print", "report", "ticket", "sort", "bug", "pc"];
  const titles = {
    profile: L("Perfil em 30 segundos", "30-second profile"),
    desk: "Leonardo OS",
    ask: "Ask Leo",
    sql: "SQL Playground",
    network: L("Conectar a rede", "Connect the network"),
    print: "Elgin · " + L("Cupom virtual", "Virtual receipt"),
    report: L("Análise de receita", "Revenue analysis"),
    ticket: L("Central de chamados", "Help desk"),
    sort: L("Ordenação visual", "Visual sorting"),
    bug: L("Caça ao bug", "Bug hunt"),
    pc: L("Montar um PC", "Build a PC"),
    boss: L("Boss · Falha no sistema", "Boss · System failure"),
    inventory: L("Inventário", "Inventory"),
    files: L("Projetos", "Projects"),
    terminal: "Terminal",
    settings: L("Ajustes", "Settings"),
    alerts: L("Notificações", "Notifications"),
    daily: L("Missão diária", "Daily mission"),
    skills: L("Habilidades", "Skills"),
    demo: "Demo",
  };
  const labels = L(
    "Cache perfeito|Olho de analista|Rede online|Primeira consulta|Cabo certo|Papel na mão|Além da média|Chamado resolvido|Em ordem|Bug isolado|Primeiro boot|Sistema salvo|Boa pergunta|Segundo desktop|Teste de campo|Nova habilidade|Linha de comando|Turno do dia|Viajante do tempo|Raízes",
    "Perfect cache|Analyst eye|Online|First query|Wired|Paper trail|Above average|Ticket closed|Sorted|Debugged|First boot|System saved|Good question|Second desktop|Field test|New skill|Command line|Daily shift|Time traveler|Roots",
  ).split("|");
  const hints = [
    L("Memória", "Memory"),
    L("Receita", "Revenue"),
    L("Rede", "Network"),
    ...labs.map((k) => titles[k]),
    titles.boss,
    "Ask Leo",
    "Leonardo OS",
    "Demo",
    titles.skills,
    "Terminal",
    titles.daily,
    "?",
    "?",
  ];
  let ids = new Set(
    []
      .concat(read("ls-medals", []))
      .filter((x) => Number.isInteger(x) && x >= 0 && x < 20),
  );
  const xp = () =>
    [...ids].reduce((a, i) => a + (i < 3 ? 100 : i === 11 ? 150 : 25), 0);
  const tier = () =>
    [...[0, 100, 250, 450, 650, 850]].filter((n) => xp() >= n).length;
  const ranks = L(
    "Aprendiz|Explorador|Analista|Especialista|Arquiteto|Lenda",
    "Rookie|Explorer|Analyst|Specialist|Architect|Legend",
  ).split("|");
  let toast,
    front = 0,
    wall = read("ls-wall", 0),
    os = false;
  const stats = read("ls-stats", { visits: 0, queries: 0, days: 0 });
  stats.visits++;
  save("ls-stats", stats);
  function paint() {
    const text = xp() + " XP";
    $("#live-score").textContent = text;
    $("#live-score").parentNode.setAttribute("aria-label", "Arcade · " + text);
    $("#journey").textContent =
      "LV " +
      tier() +
      " · " +
      ranks[tier() - 1] +
      " · " +
      text +
      " · " +
      ids.size +
      "/20";
    $("#season").value = xp();
    $("#arc-rank").textContent = ranks[tier() - 1];
  }
  function win(i, silent = false) {
    if (ids.has(i)) return;
    const old = tier();
    ids.add(i);
    save("ls-medals", [...ids]);
    paint();
    window.dispatchEvent(new Event("xp-updated"));
    if (silent) return;
    const out = $("#award");
    (ui.open ? ui : document.body).append(out);
    out.textContent =
      "◆ " +
      labels[i] +
      "  +" +
      (i < 3 ? 100 : i === 11 ? 150 : 25) +
      " XP" +
      (tier() > old ? " · LV " + tier() + " " + ranks[tier() - 1] : "");
    out.hidden = false;
    clearTimeout(toast);
    toast = setTimeout(() => (out.hidden = true), 3100);
  }
  const passport = $("#passport");
  passport.innerHTML =
    '<div><b id="journey"></b><progress id="season" max="850" aria-label="XP"></progress></div>';
  for (const key of ["daily", "inventory", "boss"])
    btn(passport, titles[key], () => open(key));
  function sync(first) {
    (read("leo-arcade-v1", {}).wins || []).forEach((i) => {
      if ([0, 1, 2].includes(i)) win(i, first);
    });
    paint();
  }
  sync(true);
  window.addEventListener("arc-complete", (e) => win(e.detail));
  new MutationObserver(() => sync(false)).observe($("#arc-xp"), {
    childList: true,
  });
  function open(key, arg) {
    if (!Object.hasOwn(apps, key)) return;
    if (os && key !== "desk") return windowApp(key, arg);
    share.hidden = !shareable.includes(key);
    share.dataset.key = key;
    surface.replaceChildren();
    $("#stitle").textContent = titles[key];
    ui.className = key === "desk" ? "desktop" : "";
    ui.classList.toggle("wide", extras.includes(key));
    ui.setAttribute("aria-labelledby", "stitle");
    if (!ui.open) ui.showModal();
    ui.scrollTop = 0;
    const box = node(surface, "div", "", "workspace");
    apps[key](box, arg);
  }
  $("#dismiss").onclick = () => ui.close();
  ui.addEventListener("close", () => {
    if (location.protocol.startsWith("http") && route) {
      const url = new URL(location.href);
      url.searchParams.delete("app");
      history.replaceState(null, "", url);
    }
    os = false;
    surface.replaceChildren();
    $("#award").hidden = true;
    document.body.append($("#award"));
  });
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-app]");
    if (trigger) open(trigger.dataset.app);
  });
  function go(id) {
    ui.close();
    location.hash = id;
    document.getElementById(id)?.scrollIntoView();
  }
  function menus(p, keys) {
    const bar = node(p, "div", "", "st-row");
    keys.forEach((k) => btn(bar, titles[k], () => open(k)));
    return bar;
  }
  apps.profile = (p) => {
    node(p, "h2", "Leonardo da Silva Alves");
    node(
      p,
      "p",
      L(
        "São Paulo · Ciência da Computação no UNASP · Técnico em TI desde 2022",
        "São Paulo · Computer Science at UNASP · IT technician since 2022",
      ),
    );
    node(
      p,
      "p",
      L(
        "Como Jovem Aprendiz do Hospital Israelita Albert Einstein na UBS Arrastão, orientei usuários e atualizei cadastros.",
        "As an apprentice at Hospital Israelita Albert Einstein at UBS Arrastão, I guided patients and updated records.",
      ),
    );
    node(p, "h3", L("Da recepção à tecnologia", "From reception to tech"));
    node(
      p,
      "p",
      L(
        "Na Apê Smart Studios, passei da recepção para TI e dados. Preparei relatórios de receita, ocupação e tarifas em Excel e dei suporte a redes, usuários e sistemas de estacionamento.",
        "At Apê Smart Studios I moved from reception into IT and data. I prepared Excel reports on revenue, occupancy and room rates, and supported users, networks and parking systems.",
      ),
    );
    node(
      p,
      "h3",
      L("Três exemplos para explorar", "Three examples to explore"),
    );
    menus(p, ["report", "print", "sql"]);
    const bar = node(p, "div", "", "st-row");
    for (const [label, url] of [
      ["CV · PDF", en ? "Leonardo-CV-EN.pdf" : "Leonardo-CV.pdf"],
      ["LinkedIn", $('a[href*="linkedin.com"]').href],
      ["GitHub", "https://github.com/LeonardoSilvaAlves"],
    ]) {
      const a = node(bar, "a", label);
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
  };
  apps.ask = (p) => {
    node(
      p,
      "p",
      L(
        "Guia local com respostas preparadas. As perguntas ficam neste navegador.",
        "Local guide with prepared answers. Questions stay in this browser.",
      ),
    );
    const qa = [
      [
        /einstein|ubs|exper|hotel|ape |trabalh|work|career|carreira/,
        L("Experiência", "Experience"),
        L(
          "Fui Jovem Aprendiz no Hospital Israelita Albert Einstein, na UBS Arrastão. Fui recepcionista na Apê Smart Studios de setembro de 2024 a outubro de 2025. Depois, trabalhei como assistente de TI e Dados até junho de 2026.",
          "I was an apprentice at Hospital Israelita Albert Einstein, UBS Arrastão. I worked at Apê Smart Studios as a receptionist from September 2024 to October 2025, then as an IT and Data Assistant until June 2026.",
        ),
      ],
      [
        /sql|excel|dados|data|python/,
        L("Dados", "Data"),
        L(
          "Usei Excel para acompanhar diária média, receita e ocupação. Você pode consultar os dados fictícios do laboratório em SQL.",
          "I used Excel to track average daily rate, revenue and occupancy. Try querying the sample data in the SQL lab.",
        ),
      ],
      [
        /\bc\b|elgin|impress|print/,
        "C / Elgin",
        L(
          "No UNASP, integrei com meu grupo um programa em C à DLL da Elgin para enviar comandos de impressão. O teste físico exige o equipamento.",
          "My group at UNASP integrated a C application with the Elgin DLL. Physical tests require the printer.",
        ),
      ],
      [
        /form|estud|facul|unasp|study|education|grad/,
        L("Formação", "Education"),
        L(
          "Sou técnico em TI desde 2022 e curso Ciência da Computação no UNASP, em São Paulo.",
          "I qualified as an IT technician in 2022 and study Computer Science at UNASP in São Paulo.",
        ),
      ],
      [
        /contrat|hire|vaga|opportun|contat|contact/,
        L("Contato", "Contact"),
        L(
          "Tenho experiência atendendo pessoas, analisando dados e resolvendo falhas técnicas. O melhor canal para conversar é o LinkedIn.",
          "My background combines customer service, data analysis and technical troubleshooting. Reach me on LinkedIn.",
        ),
      ],
      [
        /proj|react|front|web|site/,
        L("Projetos", "Projects"),
        L(
          "O Movies-Patin usa React e a API do TMDb. O portfólio usa HTML, CSS e JavaScript. Veja também o projeto de impressão em C.",
          "Movies-Patin uses React and the TMDb API. This site uses HTML, CSS and JavaScript. Also see the C printer project.",
        ),
      ],
    ];
    const bar = node(p, "div", "", "st-row"),
      form = node(p, "form"),
      input = node(form, "input");
    input.placeholder = L("Pergunte sobre meu trabalho", "Ask about my work");
    input.setAttribute("aria-label", "Ask Leo");
    input.maxLength = 220;
    node(form, "button", L("Perguntar", "Ask"));
    const out = node(p, "p", "", "st-out");
    out.role = "status";
    function answer(q) {
      const hit = qa.find(([r]) =>
        r.test(
          q
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, ""),
        ),
      );
      out.textContent = hit
        ? hit[2]
        : L(
            "Não tenho essa resposta. Selecione um assunto acima ou fale comigo pelo LinkedIn.",
            "I do not have that answer. Pick a topic above or reach me on LinkedIn.",
          );
      if (hit) win(12);
    }
    qa.forEach(([r, k]) => btn(bar, k, () => answer(k)));
    form.onsubmit = (e) => {
      e.preventDefault();
      answer(input.value);
    };
  };
  const icons = [
    "M3 5 Q12 -1 21 5V19Q12 25 3 19Z M3 5Q12 11 21 5M3 12Q12 18 21 12",
    "M9 2H15V8H9ZM12 8V13M5 16V13H19V16M2 16H8V22H2ZM16 16H22V22H16Z",
    "M6 8V2H18V8M6 17H2V8H22V17H18M6 13H18V22H6Z",
    "M3 2V21H22M7 17V11M13 17V5M19 17V8",
    "M3 13V11A9 9 0 0 1 21 11V18H16V12H21M3 12H8V18H3ZM21 18Q21 22 13 22",
    "M3 20V13M9 20V4M15 20V9M21 20V2",
    "M8 5L2 12L8 19M16 5L22 12L16 19M14 3L10 21",
    "M5 5H19V19H5ZM9 9H15V15H9ZM9 1V5M15 1V5M9 19V23M15 19V23M1 9H5M1 15H5M19 9H23M19 15H23",
  ];
  labs.forEach((k, i) => {
    const b = btn(tools, "", () => open(k));
    b.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="' +
      icons[i] +
      '"/></svg>';
    node(b, "span", titles[k]);
    node(b, "small", "0" + (i + 1));
  });
  function labWin(k) {
    win(labs.indexOf(k) + 3);
    if (k === dailyKey()) {
      const today = new Date().toDateString();
      if (stats.last !== today) {
        stats.last = today;
        stats.days++;
        window.dispatchEvent(new Event("daily-won"));
        save("ls-stats", stats);
        win(17);
      }
    }
  }
  const dailyKey = () => {
    const d = new Date();
    return labs[
      Math.floor(
        Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000,
      ) % 8
    ];
  };
  apps.daily = (p) => {
    const k = dailyKey();
    node(p, "h2", titles[k]);
    node(
      p,
      "p",
      stats.last === new Date().toDateString()
        ? L(
            "Missão concluída. Amanhã tem outra!",
            "Completed. Come back tomorrow!",
          )
        : L(
            "Conclua o exercício de hoje. Uma nova missão aparece à meia-noite.",
            "Complete today’s exercise. A new mission arrives at midnight.",
          ),
    );
    menus(p, [k]);
  };

  function table(p, headers, rows) {
    const scroll = node(p, "div", "", "st-table"),
      t = node(scroll, "table"),
      head = node(t, "tr");
    headers.forEach((h) => node(head, "th", h));
    rows.forEach((row) => {
      const tr = node(t, "tr");
      row.forEach((v) => node(tr, "td", String(v ?? "NULL").slice(0, 200)));
    });
  }
  apps.sql = (p) => {
    node(
      p,
      "p",
      L(
        "SQLite · 14 dias simulados. Edite um SELECT na tabela hotel. Até 50 linhas. A primeira consulta requer internet.",
        "SQLite · 14 sample days. Edit a SELECT on hotel. Up to 50 rows. The first query needs internet.",
      ),
    );
    node(p, "code", "hotel(semana, dia, quartos, diaria, receita)");
    const text = node(p, "textarea");
    text.rows = 4;
    text.maxLength = 1500;
    text.setAttribute("aria-label", "SQL");
    text.spellcheck = false;
    const examples = [
      "SELECT * FROM hotel ORDER BY receita DESC LIMIT 5",
      "SELECT semana, SUM(receita) AS total FROM hotel GROUP BY semana",
      "SELECT dia, AVG(diaria) AS media FROM hotel GROUP BY dia",
    ];
    text.value = examples[0];
    const bar = node(p, "div", "", "st-row");
    examples.forEach((x, i) =>
      btn(bar, ["Top 5", "SUM", "AVG"][i], () => (text.value = x)),
    );
    const run = btn(p, L("Executar consulta", "Run query"), () => {
      const sql = text.value.trim().replace(/;$/, "");
      out.replaceChildren();
      run.disabled = true;
      out.textContent = L("Consultando…", "Running…");
      let w, t;
      function done(msg) {
        clearTimeout(t);
        w?.terminate();
        run.disabled = false;
        out.textContent = msg;
      }
      try {
        w = new Worker("js/query.js");
        t = setTimeout(
          () =>
            done(
              L(
                "Tempo esgotado. Confira a conexão ou simplifique a consulta.",
                "Timeout. Check your connection or simplify the query.",
              ),
            ),
          15000,
        );
        w.onerror = () =>
          done(
            L(
              "Abra pelo site publicado para carregar o SQLite.",
              "Use the published site to load SQLite.",
            ),
          );
        w.onmessage = ({ data: r }) => {
          done(r.error || "");
          if (r.error) return;
          if (r.columns.length) table(out, r.columns, r.values);
          else out.textContent = L("Nenhuma linha.", "No rows.");
          stats.queries++;
          save("ls-stats", stats);
          labWin("sql");
        };
        w.postMessage({ rows: data, sql });
      } catch {
        done(
          L(
            "Use o site publicado com internet.",
            "Open the published site with internet.",
          ),
        );
      }
    });
    const out = node(p, "div");
    out.role = "status";
  };
  apps.report = (p) => {
    node(
      p,
      "p",
      L(
        "Filtre a operação fictícia de 100 quartos. A diária média é ponderada pelo número de quartos vendidos.",
        "Filter the simulated 100-room hotel. ADR is weighted by rooms sold.",
      ),
    );
    function select(label, options) {
      const l = node(p, "label", label),
        s = node(l, "select");
      options.forEach((v) => node(s, "option", v));
      s.onchange = () => {
        show();
        labWin("report");
      };
      return s;
    }
    const week = select(L("Semana", "Week"), [L("Ambas", "Both"), "1", "2"]),
      day = select(
        L("Dias", "Days"),
        L(
          "Todos|Segunda a sexta|Sábado e domingo",
          "All|Monday to Friday|Saturday and Sunday",
        ).split("|"),
      ),
      min = select(L("Ocupação mínima", "Minimum occupancy"), [
        "0%",
        "75%",
        "90%",
        "95%",
      ]);
    const out = node(p, "div");
    out.role = "status";
    function show() {
      const rows = data.filter(
        (d) =>
          (!week.selectedIndex || d.week === week.selectedIndex) &&
          (!day.selectedIndex ||
            (day.selectedIndex === 1 ? d.day < 6 : d.day >= 6)) &&
          d.n >= parseInt(min.value),
      );
      out.replaceChildren();
      if (!rows.length) {
        out.textContent = L(
          "Sem dias para esses filtros.",
          "No matching days.",
        );
        return;
      }
      const sum = (k) => rows.reduce((a, b) => a + b[k], 0);
      node(
        out,
        "p",
        currency(sum("total")) +
          " · ADR " +
          currency(sum("total") / sum("n")) +
          " · RevPAR " +
          currency(sum("total") / (100 * rows.length)),
        "st-out",
      );
      table(
        out,
        L("Semana|Dia|Ocupação|Receita", "Week|Day|Occupancy|Revenue").split(
          "|",
        ),
        rows.map((d) => [d.week, d.day, d.n + "%", currency(d.total)]),
      );
    }
    show();
  };
  apps.print = (p) => {
    node(
      p,
      "p",
      L(
        "Simulação visual da integração em C. Nenhum equipamento ou documento fiscal é usado.",
        "Visual simulation of the C integration. No hardware or tax document is used.",
      ),
    );
    const item = node(p, "input");
    item.value = L("Diária", "Room");
    item.maxLength = 32;
    item.setAttribute("aria-label", L("Produto", "Item"));
    function field(text, v, max) {
      const l = node(p, "label", text),
        x = node(l, "input");
      x.type = "number";
      x.min = 1;
      x.max = max;
      x.value = v;
      return x;
    }
    const n = field(L("Quantidade", "Quantity"), 2, 99),
      v = field(L("Preço (BRL)", "Price (BRL)"), 185, 9999);
    v.step = ".01";
    const bar = node(p, "div", "", "st-row"),
      out = node(p, "pre", "", "paper");
    out.role = "status";
    btn(bar, L("Conectar", "Connect"), () => {
      out.textContent = L("USB virtual pronta", "Virtual USB ready");
      send.disabled = false;
      cut.disabled = true;
    });
    const send = btn(bar, L("Imprimir", "Print"), () => {
      cut.disabled = true;
      if (
        !item.value.trim() ||
        !n.checkValidity() ||
        !v.checkValidity() ||
        !+n.value ||
        !+v.value
      ) {
        out.textContent = L("Revise os campos", "Check inputs");
        return;
      }
      out.textContent =
        "LEONARDO.SYS\n" +
        L("SEM VALOR FISCAL", "DEMO ONLY") +
        "\n-------------------\n" +
        item.value +
        "\n" +
        n.value +
        " × " +
        currency(+v.value) +
        "\nTOTAL " +
        currency(n.value * v.value);
      cut.disabled = false;
    });
    const cut = btn(bar, L("Cortar", "Cut"), () => {
      out.textContent += "\n✂ - - - - - - - - -";
      cut.disabled = true;
      labWin("print");
    });
    send.disabled = cut.disabled = true;
  };
  function shuffled(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  apps.sort = (p) => {
    node(
      p,
      "p",
      L(
        "Bubble sort compara vizinhos e troca o par fora de ordem. Avance até ordenar a lista.",
        "Bubble sort swaps neighboring values that are out of order. Step through the list.",
      ),
    );
    const bars = node(p, "div", "", "sort-bars"),
      log = node(p, "p");
    log.role = "status";
    let a, i, end, steps;
    function draw() {
      bars.replaceChildren();
      a.forEach((v, j) => {
        const x = node(bars, "span", v);
        x.style.height = v * 9 + "%";
        if (end && [i, i + 1].includes(j)) x.className = "pair";
      });
    }
    function reset() {
      a = shuffled([8, 2, 4, 9, 6, 3]);
      i = steps = 0;
      end = 5;
      next.disabled = false;
      log.textContent = "";
      draw();
    }
    const next = btn(p, L("Avançar", "Next step"), () => {
      const swap = a[i] > a[i + 1];
      log.textContent =
        ++steps +
        " · " +
        a[i] +
        " / " +
        a[i + 1] +
        (swap ? L(" · troca", " · swap") : L(" · mantém", " · keep"));
      if (swap) [a[i], a[i + 1]] = [a[i + 1], a[i]];
      if (++i === end) {
        end--;
        i = 0;
      }
      draw();
      if (!end) {
        next.disabled = true;
        log.textContent += L(" · Ordenado!", " · Sorted!");
        labWin("sort");
      }
    });
    btn(p, L("Embaralhar", "Shuffle"), reset);
    reset();
  };
  function course(k, pt, eng) {
    apps[k] = (p) => {
      if (k === "boss" && labs.filter((_, i) => ids.has(i + 3)).length < 3) {
        node(
          p,
          "p",
          L(
            "Conclua três ferramentas diferentes do laboratório para liberar o boss.",
            "Finish three different lab activities to unlock the boss.",
          ),
        );
        menus(p, labs);
        return;
      }
      const rows = en ? eng : pt;
      let turn = 0,
        hp = 3;
      const top = node(p, "b"),
        question = node(p, "p"),
        options = node(p, "div", "", "options"),
        log = node(p, "p", "", "st-out");
      log.role = "status";
      const map = ["pc", "network"].includes(k)
        ? node(p, "div", "", "schematic")
        : null;
      if (map) p.prepend(map);
      function round() {
        if (map) schematic(k, turn, map);
        top.textContent =
          turn + 1 + " / " + rows.length + (k === "boss" ? " · HP " + hp : "");
        const [q, ok, bad, why] = rows[turn];
        question.textContent = q;
        options.replaceChildren();
        shuffled([ok, bad]).forEach((a) =>
          btn(options, a, () => {
            if (a !== ok) {
              log.textContent = why;
              if (k === "boss") {
                if (--hp === 0) {
                  options.replaceChildren();
                  top.textContent = "HP 0";
                  btn(options, L("Tentar de novo", "Retry"), () => {
                    hp = 3;
                    turn = 0;
                    log.textContent = "";
                    round();
                  });
                } else round();
              }
              return;
            }
            log.textContent = "✓ " + why;
            if (++turn < rows.length) round();
            else {
              if (map) schematic(k, turn, map);
              top.textContent = L("Missão concluída", "Completed");
              options.replaceChildren();
              k === "boss" ? win(11) : labWin(k);
              btn(options, L("Repetir", "Replay"), () => {
                p.replaceChildren();
                apps[k](p);
              });
            }
          }),
        );
      }
      round();
    };
  }
  course(
    "network",
    [
      [
        "Um PC sem Wi-Fi precisa chegar ao roteador por um switch. Onde ligar o cabo do PC?",
        "Porta do switch",
        "Entrada de energia",
        "O cabo Ethernet vai à porta de rede do switch.",
      ],
      [
        "Qual porta do roteador liga a rede interna ao switch?",
        "LAN",
        "WAN",
        "A LAN atende a rede local. A WAN liga o roteador ao provedor.",
      ],
      [
        "Um site abre por IP, mas não por nome. O que verificar primeiro?",
        "DNS",
        "Cabo de vídeo",
        "DNS resolve nomes em endereços IP.",
      ],
    ],
    [
      [
        "Connect a wired PC to a router through a switch. First connection?",
        "Switch port",
        "Power socket",
        "Ethernet goes into a network port.",
      ],
      [
        "Connect the switch to the router. Which port?",
        "LAN",
        "WAN",
        "LAN serves local devices.",
      ],
      [
        "IP works but names fail. Check what first?",
        "DNS",
        "Video cable",
        "DNS resolves names.",
      ],
    ],
  );
  course(
    "ticket",
    [
      [
        "Chamado #17 · A recepção não consegue imprimir. Primeiro passo?",
        "Confirmar erro e equipamentos afetados",
        "Reinstalar todos os sistemas",
        "Defina o impacto antes de alterar o ambiente.",
      ],
      [
        "Só um PC falha e sua fila está pausada.",
        "Retomar a fila e testar",
        "Reiniciar o servidor do hotel",
        "A correção local evita interromper as outras estações.",
      ],
      [
        "A impressão voltou. Como encerrar?",
        "Confirmar com a recepção e registrar a solução",
        "Excluir o histórico",
        "O registro ajuda na próxima ocorrência.",
      ],
    ],
    [
      [
        "Ticket #17 · Front desk cannot print. First step?",
        "Confirm error and affected devices",
        "Reinstall everything",
        "Check scope before making changes.",
      ],
      [
        "One PC has a paused queue.",
        "Resume and test",
        "Restart the hotel server",
        "Fix locally first.",
      ],
      [
        "It prints again.",
        "Confirm and document",
        "Delete history",
        "Document the solution.",
      ],
    ],
  );
  course(
    "bug",
    [
      [
        "const a = [1, 2]; a[2] // undefined\nComo obter o último valor?",
        "a[a.length - 1]",
        "a[a.length]",
        "Os índices começam em zero.",
      ],
      [
        '"2" + 3 retorna "23". Como obter 5?',
        'Number("2") + 3',
        "String(2) + 3",
        "Converta a entrada em número.",
      ],
    ],
    [
      [
        "const a = [1,2]; a[2] // undefined\nGet the last value.",
        "a[a.length - 1]",
        "a[a.length]",
        "Indexes start at zero.",
      ],
      [
        'Get 5 instead of "23".',
        'Number("2") + 3',
        "String(2) + 3",
        "Convert the string to a number.",
      ],
    ],
  );
  course(
    "pc",
    [
      [
        "Placa-mãe AM5 com slots DDR5 e M.2 NVMe. Escolha o processador.",
        "CPU AM5",
        "CPU LGA1700",
        "O soquete precisa coincidir.",
      ],
      ["Qual memória encaixa?", "DDR5", "DDR4", "Os encaixes são diferentes."],
      [
        "Qual componente guarda os arquivos após desligar?",
        "SSD NVMe",
        "Memória RAM",
        "O SSD mantém os dados sem alimentação.",
      ],
    ],
    [
      [
        "AM5 board with DDR5 and M.2 NVMe. Pick the CPU.",
        "AM5 CPU",
        "LGA1700 CPU",
        "Match the socket.",
      ],
      ["Choose memory.", "DDR5", "DDR4", "Match the slots."],
      [
        "Choose persistent storage.",
        "NVMe SSD",
        "RAM",
        "SSD retains data when powered off.",
      ],
    ],
  );
  course(
    "boss",
    [
      [
        "Fase 1 · Desconto de 10% sobre R$ 200. Corrija o cálculo.",
        "200 * 0.9",
        "200 - 0.1",
        "Um desconto de 10% preserva 90% do preço.",
      ],
      [
        "Fase 2 · Receita total por semana.",
        "SUM(receita) GROUP BY semana",
        "AVG(receita) GROUP BY semana",
        "SUM soma os valores.",
      ],
      [
        "Fase 3 · for(let i=0; i<=arr.length; i++) acessa undefined.",
        "i < arr.length",
        "i <= arr.length + 1",
        "O último índice é length - 1.",
      ],
      [
        "Fase 4 · Qual função cria um novo array sem mudar o original?",
        "map",
        "push",
        "map retorna um novo array.",
      ],
    ],
    [
      ["10% off 200.", "200 * 0.9", "200 - 0.1", "Keep 90%."],
      [
        "Total revenue per week.",
        "SUM(receita) GROUP BY semana",
        "AVG(receita) GROUP BY semana",
        "SUM adds values.",
      ],
      [
        "Fix the loop limit.",
        "i < arr.length",
        "i <= arr.length + 1",
        "Last index is length - 1.",
      ],
      ["Which returns a new array?", "map", "push", "map creates a new array."],
    ],
  );

  const wallpapers = ["Grid", "Aurora", "Solar", "Orbit"],
    cost = [0, 3, 8, 14];
  function applyWall() {
    if (ids.size < cost[wall]) wall = 0;
    surface.dataset.wall = wall;
  }
  apps.settings = (p) => {
    node(p, "p", L("Papel de parede do Leonardo OS", "Leonardo OS wallpaper"));
    const bar = node(p, "div", "", "st-row");
    wallpapers.forEach((w, i) => {
      const b = btn(
        bar,
        w + (cost[i] > ids.size ? " · " + cost[i] + " ◆" : ""),
        () => {
          wall = i;
          save("ls-wall", i);
          applyWall();
          p.replaceChildren();
          apps.settings(p);
        },
      );
      b.disabled = cost[i] > ids.size;
      b.setAttribute("aria-pressed", String(wall === i));
    });
    btn(p, L("Alternar claro / escuro", "Toggle light / dark"), () =>
      $(".theme").click(),
    );
    btn(p, "Cyberpunk", () => $("#arc-theme").click()).disabled =
      $("#arc-theme").hidden;
  };
  apps.inventory = (p) => {
    node(p, "h3", ranks[tier() - 1] + " · " + xp() + " XP");
    node(
      p,
      "p",
      stats.visits +
        L(" visitas · ", " visits · ") +
        stats.queries +
        L(" consultas SQL · ", " SQL queries · ") +
        stats.days +
        L(" dias de missão", " daily wins"),
    );
    apps.settings(p);
    node(
      p,
      "h3",
      L("Medalhas neste navegador", "Medals in this browser") +
        " · " +
        ids.size +
        "/20",
    );
    const list = node(p, "div", "", "badges");
    labels.forEach((name, i) => {
      const x = node(
        list,
        "div",
        (ids.has(i) ? "◆ " : "◇ ") + (i >= 18 && !ids.has(i) ? "???" : name),
        ids.has(i) ? "won" : "",
      );
      node(x, "small", hints[i]);
    });
    node(
      p,
      "p",
      L(
        "Segredos: pergunte ao terminal pelo ano da formação técnica e pela origem do sistema.",
        "Secrets: type the year of the IT qualification and the name of the system in the terminal.",
      ),
    );
  };
  apps.alerts = (p) => {
    if (!ids.size)
      node(
        p,
        "p",
        L(
          "Conclua uma missão para receber medalhas.",
          "Finish a mission to earn a medal.",
        ),
      );
    [...ids].reverse().forEach((i) => node(p, "p", "◆ " + labels[i]));
  };
  const projects = all(".detail-open").map((x) => x.dataset.project);
  apps.files = (p) => {
    for (const [i, k] of projects.entries()) btn(p, k, () => open("demo", i));
  };
  apps.skills = (p, i = 0) => {
    const card = all(".skill-card")[i];
    node(p, "h3", $("h3", card).textContent);
    node(p, "p", $("p", card).textContent);
    menus(
      p,
      [
        ["bug", "sort", "files"],
        ["sql", "report"],
        ["network", "ticket", "pc"],
      ][i],
    );
    win(15);
  };
  all(".skill-card").forEach(
    (card, i) =>
      (btn(card, L("Praticar habilidades →", "Practice skills →"), () =>
        open("skills", i),
      ).className = "try"),
  );
  const cases = L(
    "Encontrar títulos sem percorrer um catálogo inteiro.|Enviar comandos de impressão a partir de um programa em C.|Organizar os filmes encontrados e abrir seus detalhes.|Experimentar componentes em um projeto Next.js.|Facilitar a escolha de itens do cardápio.|Mostrar habilidades por meio de exercícios no navegador.",
    "Search a film catalog quickly.|Send printer commands from C.|Explore movies and display their details.|Try components in a Next.js project.|Help visitors choose menu items.|Demonstrate skills with browser exercises.",
  ).split("|");
  apps.demo = (p, i = 0) => {
    const k = projects[i];
    node(p, "h3", k);
    node(p, "p", cases[i]);
    node(
      p,
      "small",
      L(
        "Protótipo local ilustrativo · dados fictícios",
        "Local illustrative prototype · fictional data",
      ),
    );
    if (i === 1) apps.print(p);
    else if (i === 5) menus(p, ["desk", "sql", "ask"]);
    else if (i === 4) {
      let total = 0;
      const out = node(p, "p", currency(total), "st-out");
      ["Burger", "Pizza", "Café"].forEach((item, j) =>
        btn(p, item + " + " + currency([32, 44, 7][j]), () => {
          total += [32, 44, 7][j];
          out.textContent = currency(total);
        }),
      );
      btn(p, L("Limpar", "Clear"), () => {
        total = 0;
        out.textContent = currency(0);
      });
    } else if (i === 3) {
      const result = node(p, "p", "", "st-out");
      btn(
        p,
        L("Sortear um desafio", "Draw a challenge"),
        () => (result.textContent = shuffled(labs.map((a) => titles[a]))[0]),
      );
    } else {
      const search = node(p, "input");
      search.placeholder = L("Pesquisar filmes", "Search movies");
      search.setAttribute("aria-label", search.placeholder);
      const result = node(p, "div"),
        info = node(p, "p", "", "st-out");
      function render() {
        result.replaceChildren();
        info.textContent = "";
        const movies = ["Horizonte 47", "Atlas Lunar", "Circuito Azul"].filter(
          (t) => t.toLowerCase().includes(search.value.toLowerCase()),
        );
        movies.forEach((title) =>
          btn(
            result,
            title,
            () =>
              (info.textContent =
                title +
                " · " +
                (90 + title.length) +
                " min · " +
                (i === 2 ? "★ 8.2 · " : "") +
                "Sci-fi"),
          ),
        );
        if (!movies.length)
          info.textContent = L("Nenhum resultado", "No results");
      }
      search.oninput = render;
      render();
    }
    const a = node(p, "a", L("Código original ↗", "Original source ↗"));
    a.href = "https://github.com/LeonardoSilvaAlves/" + k;
    a.target = "_blank";
    a.rel = "noopener";
    win(14);
  };
  all(".detail-open").forEach((b, i) => {
    const c = b.closest(".project-card");
    c.style.setProperty("--no", JSON.stringify(String(i + 1)));
    c.style.setProperty("--angle", [-3, 2, -5, 4, -2, 5][i] + "deg");
    const demo = btn($(".project-actions", c), "Demo", () => open("demo", i));
    demo.className = "try";
    b.after(demo);
    b.addEventListener("click", () => {
      let note = $("#case-note");
      if (!note) {
        note = document.createElement("p");
        note.id = "case-note";
        $("#project-dialog-description").before(note);
      }
      note.textContent = cases[i];
    });
  });
  function secret(cmd) {
    if (cmd === "2022" || cmd === "leonardo.sys") {
      win(cmd === "2022" ? 18 : 19);
      return true;
    }
    return false;
  }
  $("#terminal-form").addEventListener(
    "submit",
    () => {
      const v = $("#terminal-input").value.trim().toLowerCase();
      if (v) win(16);
      secret(v);
    },
    true,
  );
  all(".command-chip").forEach((x) =>
    x.addEventListener("click", () => win(16)),
  );
  apps.terminal = (p) => {
    const log = node(
        p,
        "pre",
        "> help · projects · xp · sql · ask · clear",
        "st-out",
      ),
      form = node(p, "form"),
      input = node(form, "input");
    input.setAttribute("aria-label", "Terminal");
    input.maxLength = 100;
    node(form, "button", "↵");
    form.onsubmit = (e) => {
      e.preventDefault();
      const v = input.value.trim().toLowerCase();
      if (!v) return;
      win(16);
      input.value = "";
      if (v === "clear") {
        log.textContent = "";
        return;
      }
      const result = secret(v)
        ? "◆ " + v
        : v === "xp"
          ? xp() + " XP"
          : v === "projects"
            ? projects.join(", ")
            : "help · projects · xp · sql · ask · clear";
      log.textContent += "\n> " + v + "\n" + result;
      if (["sql", "ask"].includes(v)) open(v);
    };
  };
  let stage, taskbar;
  function windowApp(k, arg) {
    const id = k + String(arg ?? ""),
      existing = all(".window", stage).find((w) => w.dataset.id === id);
    if (existing) {
      existing.hidden = false;
      fitWindows();
      existing.style.zIndex = ++front;
      existing.querySelector("button").focus();
      return;
    }
    const w = node(stage, "article", "", "window");
    w.dataset.id = id;
    w.style.zIndex = ++front;
    const head = node(w, "div", "", "win-bar"),
      title = node(head, "b", titles[k]),
      body = node(w, "div", "", "win-body");
    const task = btn(taskbar, titles[k], () => {
      w.hidden = false;
      fitWindows();
      w.style.zIndex = ++front;
      w.querySelector("button").focus();
    });
    const min = btn(head, "−", () => {
      w.hidden = true;
      task.focus();
    });
    min.setAttribute("aria-label", L("Minimizar", "Minimize"));
    const close = btn(head, "×", () => {
      w.remove();
      task.remove();
    });
    close.setAttribute("aria-label", L("Fechar janela", "Close window"));
    const offset = 12 + ((front - 1) % 5) * 23;
    w.style.left = offset + "px";
    w.style.top = offset + "px";
    w.onpointerdown = () => (w.style.zIndex = ++front);
    title.onpointerdown = (e) => {
      const r = w.getBoundingClientRect(),
        a = stage.getBoundingClientRect(),
        dx = e.clientX - r.x,
        dy = e.clientY - r.y;
      title.setPointerCapture(e.pointerId);
      title.onpointermove = (m) => {
        w.style.left =
          Math.max(0, Math.min(a.width - w.offsetWidth, m.clientX - a.x - dx)) +
          "px";
        w.style.top =
          Math.max(
            0,
            Math.min(a.height - w.offsetHeight, m.clientY - a.y - dy),
          ) + "px";
      };
      title.onlostpointercapture = () => (title.onpointermove = null);
    };
    apps[k](body, arg);
    min.focus();
    fitWindows();
    const observer = new ResizeObserver(fitWindows);
    observer.observe(w);
    close.addEventListener("click", () => observer.disconnect());
    ui.addEventListener("close", () => observer.disconnect(), { once: true });
  }
  apps.desk = (p) => {
    os = true;
    win(13);
    applyWall();
    const boot = node(p, "div", "LS / BOOT  ·  100%", "boot");
    setTimeout(() => boot.remove(), 850);
    stage = node(p, "div", "", "stage");
    const icons = node(stage, "div", "", "icons");
    [
      "profile",
      "files",
      "terminal",
      "ask",
      "sql",
      "report",
      "inventory",
      "alerts",
      "settings",
      "daily",
      "boss",
      ...extras,
    ].forEach((k, i) => {
      const b = btn(icons, titles[k], () => windowApp(k));
      b.dataset.idx = String(i + 1).padStart(2, "0");
    });
    const bottom = node(p, "div", "", "taskbar");
    btn(bottom, "LS", () =>
      all(".window", stage).forEach((w) => (w.hidden = true)),
    ).title = L("Mostrar desktop", "Show desktop");
    taskbar = node(bottom, "div");
    const clock = node(bottom, "time");
    function tick() {
      if (!clock.isConnected) return;
      clock.textContent = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      setTimeout(tick, 10000);
    }
    tick();
  };
  const git = $("#git"),
    gitTitle = node(git, "h3", L("Atividade no GitHub", "GitHub activity")),
    feed = node(git, "div", "", "feed");
  async function loadGit() {
    const cache = read("ls-activity", null);
    function show(items) {
      feed.replaceChildren();
      items.forEach(({ name, time, lang, stars }) => {
        if (!projects.includes(name)) return;
        const a = node(feed, "a", name);
        a.href = "https://github.com/LeonardoSilvaAlves/" + name;
        a.target = "_blank";
        a.rel = "noopener";
        node(
          a,
          "small",
          (lang || "—") + " · ★ " + stars + " · " + time.slice(0, 10),
        );
      });
    }
    if (cache?.items?.length) show(cache.items);
    if (cache && Date.now() - cache.at < 1800000) return;
    try {
      const r = await fetch(
        "https://api.github.com/users/LeonardoSilvaAlves/repos?sort=pushed&per_page=100",
        { signal: AbortSignal.timeout(8000) },
      );
      if (!r.ok) throw Error();
      const items = (await r.json())
        .filter((x) => projects.includes(x.name) && x.pushed_at)
        .slice(0, 3)
        .map((x) => ({
          name: x.name,
          time: x.pushed_at,
          lang: x.language,
          stars: x.stargazers_count,
        }));
      if (!items.length) throw Error();
      save("ls-activity", { at: Date.now(), items });
      show(items);
    } catch {
      node(
        feed,
        "small",
        cache
          ? L("Dados em cache", "Cached")
          : L(
              "API indisponível. Os links dos projetos continuam acima.",
              "API unavailable. Project links remain available above.",
            ),
      );
    }
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        observer.disconnect();
        loadGit();
      }
    },
    { rootMargin: "360px" },
  );
  observer.observe(git);

  // Share only known tool names. No private state or input is included in URLs.
  const extras = window.buildSix({
    apps,
    titles,
    open,
    node,
    btn,
    L,
    en,
    save,
    read,
    projects,
    ids,
    tier,
    xp,
    currency,
    $,
    all,
    ui,
  });
  extras.push(
    ...window.buildSeven({
      apps,
      titles,
      open,
      node,
      btn,
      L,
      en,
      save,
      read,
      data,
      currency,
      stats,
      $,
    }),
  );
  const shareable = [
    ...extras,
    "profile",
    "ask",
    "desk",
    "inventory",
    "daily",
    "boss",
    "terminal",
    ...labs,
  ];
  const share = btn(
    $("#studio>header"),
    L("Copiar link", "Copy link"),
    async () => {
      const link = new URL(location.pathname, location.origin);
      link.searchParams.set("app", share.dataset.key);
      try {
        await navigator.clipboard.writeText(link.href);
        share.textContent = L("Copiado!", "Copied!");
        setTimeout(
          () => (share.textContent = L("Copiar link", "Copy link")),
          1800,
        );
      } catch {
        const field = node(surface, "input");
        field.readOnly = true;
        field.setAttribute("aria-label", "URL");
        field.value = link.href;
        surface.prepend(field);
        field.select();
      }
    },
  );
  $("#dismiss").before(share);
  share.id = "share";
  const route = new URL(location.href).searchParams.get("app");
  if (shareable.includes(route)) open(route);
  function fitWindows() {
    if (!stage?.isConnected || innerWidth <= 700) return;
    all(".window", stage)
      .filter((w) => !w.hidden)
      .forEach((w) => {
        w.style.left =
          Math.max(
            0,
            Math.min(w.offsetLeft, stage.clientWidth - w.offsetWidth),
          ) + "px";
        w.style.top =
          Math.max(
            0,
            Math.min(w.offsetTop, stage.clientHeight - w.offsetHeight),
          ) + "px";
      });
  }
  window.addEventListener("resize", fitWindows);
  function schematic(k, turn, mount) {
    const names =
      k === "network"
        ? ["PC", "Switch", "LAN", "DNS"]
        : ["AM5", "CPU", "DDR5", "SSD"];
    mount.replaceChildren();
    names.forEach((name, i) => {
      const chip = node(mount, "span", name);
      if (i <= turn) chip.className = "ready";
      else if (i === turn + 1) chip.className = "target";
    });
  }
  function customizeBot() {
    const icon = $("#companion .arc-bot"),
      eyes = icon?.lastElementChild;
    if (!eyes) return;
    const neutral = eyes.getAttribute("d");
    let blink;
    function face(path, ms) {
      clearTimeout(blink);
      eyes.setAttribute("d", path);
      blink = setTimeout(() => eyes.setAttribute("d", neutral), ms);
    }
    icon.parentElement.addEventListener("pointerenter", () =>
      face("M5 9h2v2H5zM12 10h2v1h-2z", 650),
    );
    new MutationObserver(() => {
      if (!$("#award").hidden)
        face(
          "M4 10h1V9h2v1h1v1H7v-1H5v1H4zM11 10h1V9h2v1h1v1h-1v-1h-2v1h-1z",
          1600,
        );
    }).observe($("#award"), { childList: true });
  }
  customizeBot();
})();
