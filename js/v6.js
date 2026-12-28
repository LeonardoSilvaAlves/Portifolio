window.buildSix = ({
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
}) => {
  const keys = [
    "hotel",
    "arena",
    "builder",
    "wires",
    "code",
    "universe",
    "interview",
    "museum",
    "pet",
    "install",
  ];
  Object.assign(titles, {
    hotel: "Hotel Manager",
    arena: "Cyber Arena",
    builder: "PC Builder 3D",
    wires: L("Mapa de rede", "Network map"),
    code: L("Estúdio de código", "Code studio"),
    universe: "GitHub Universe",
    interview: L("Entrevista técnica", "Mock interview"),
    museum: L("Museu de versões", "Version museum"),
    pet: L("Evolução do Byte", "Byte’s evolution"),
    install: L("Instalar portfólio", "Install portfolio"),
  });
  const icons = [
    "M4 4h16v16H4zM8 10a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 16q3-5 6 0M15 9h2m-2 4h2",
    "M6 13a6 6 0 1 1 12-2M6 13a6 6 0 0 0 12-2M5 11Q-4 22 14 14T18 9M18 3h4m-2-2v4",
    "M7 6h10q3 0 4 6l1 5q-1 4-5 0l-2-2H9l-2 2q-4 4-5 0l1-5q1-6 4-6zM6 11h4m-2-2v4m7-2h.4m2-2h.4",
    "M5 6h14v12H5zM12 3v3M2 10v4m20-4v4M9 10v3m6-3v3M8 18v2m8-2v2",
    "M3 5h18v14H3zM7 10l-2 2 2 2m10-4 2 2-2 2M13 9l-2 6",
    "M7 7h10v10H7zM3 3h18v18H3zM10 1v2m4-2v2M10 21v2m4-2v2",
    "M9 3h6v6H9zM2 16h6v6H2zm14 0h6v6h-6zM12 9v4H5v3m7-3h7v3",
    "M3 4h18v13H9l-5 4v-4H3zM7 9h10m-10 4h6",
  ];
  function glyph(i) {
    return (
      '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.6"><path d="' +
      icons[i] +
      '"/></svg>'
    );
  }
  all(".dock>*").forEach((b, i) => {
    b.insertAdjacentHTML("afterbegin", glyph(i));
    node(
      $("span", b),
      "small",
      L(
        [
          "Para recrutadores",
          "Explorar em órbita",
          "Jogar e ganhar XP",
          "Perguntar ao guia",
        ][i],
        [
          "Recruiter view",
          "Explore in orbit",
          "Play and earn XP",
          "Local guide",
        ][i],
      ),
    );
  });
  all(".project-card").forEach((c, i) =>
    c.style.setProperty(
      "--glint",
      ["#7036ba", "#1d88a3", "#205bdb", "#1c9376", "#cc5743", "#975497"][i],
    ),
  );
  function tick() {
    $("#spclock").textContent = new Date().toLocaleTimeString("pt-BR", {
      timeZone: "America/Sao_Paulo",
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  tick();
  setInterval(tick, 30000);
  const help = (p, s) => node(p, "p", s, "smallnote");
  const row = (p) => node(p, "div", "", "st-row");
  const out = (p) => {
    let log = node(p, "div", "", "outcome");
    log.role = "status";
    return log;
  };
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const control = (p, name, type = "text") => {
    const a = node(p, "label", name);
    const x = node(a, "input");
    x.type = type;
    return x;
  };
  const choice = (p, name, values) => {
    const s = node(node(p, "label", name), "select");
    values.forEach((x) => node(s, "option", x));
    return s;
  };
  const completed = new Set(read("six-wins", []));
  function complete(key) {
    completed.add(key);
    save("six-wins", [...completed]);
    evolve();
  }
  const work = $("#workbench");
  node(work, "h3", L("Oficina digital", "Digital workshop"));
  const tiles = node(work, "div", "", "work-grid");
  ["code", "builder", "wires", "interview"].forEach((k, i) => {
    const b = btn(tiles, "", () => open(k));
    b.innerHTML = glyph(i + 4);
    node(b, "b", titles[k]);
    node(
      b,
      "small",
      L(
        [
          "HTML, CSS e JavaScript",
          "Monte e ligue o PC",
          "Crie as conexões",
          "Treine suas respostas",
        ][i],
        [
          "HTML, CSS and JavaScript",
          "Assemble and boot",
          "Connect the devices",
          "Practice your answers",
        ][i],
      ),
    );
  });
  const games = $("#games");
  ["hotel", "arena"].forEach((k, i) => {
    const b = btn(games, "", () => open(k));
    b.className = "vcard " + k;
    node(
      b,
      "small",
      L(
        ["GESTÃO / 30 DIAS", "PROGRAMAÇÃO / 60 S"][i],
        ["MANAGEMENT / 30 DAYS", "CODING / 60 S"][i],
      ),
    );
    node(b, "strong", titles[k]);
    node(b, "span", L("Jogar agora  →", "Play now  →"));
  });
  const pet = btn($("#companion"), "✦", () => open("pet"));
  pet.id = "pet";
  pet.setAttribute("aria-label", titles.pet);
  const phase = () => Math.min(3, Math.floor((ids.size + completed.size) / 3));
  const forms = ["Byte", "Byte +", "Byte Nova", "Byte Prime"];
  function evolve() {
    const phaseId = phase();
    $("#companion").dataset.phase = phaseId;
    pet.title = forms[phaseId];
    pet.textContent = ["✦", "✧", "✪", "♛"][phaseId];
    const root = $("#companion .arc-bot");
    if (!root) return;
    drawTraits(root, phaseId);
  }
  function drawTraits(root, phaseId) {
    root.querySelector(".traits")?.remove();
    root.insertAdjacentHTML(
      "afterbegin",
      '<path class="traits" fill="currentColor" d="' +
        [
          "M0 0",
          "M1 5h3V2H1zM15 5h3V2h-3z",
          "M0 4l5 2V0zM19 4l-5 2V0zM-3 9l4 5v-4zM22 9l-4 5v-4z",
          "M2 5V0l4 2 3-4 4 4 4-2v5zM-4 7l6 7V9zM23 7l-6 7V9z",
        ][phaseId] +
        '"/>',
    );
  }
  if ("IntersectionObserver" in window)
    new IntersectionObserver(([entry]) =>
      $("#companion").classList.toggle("nearDock", entry.isIntersecting),
    ).observe($(".dock"));
  evolve();
  window.addEventListener("xp-updated", evolve);
  apps.pet = (p) => {
    const stage = phase();
    const line = node(p, "div", "", "pet-line");
    forms.forEach((name, i) => {
      const x = node(line, "div", "", i <= stage ? "active" : "");
      const bot = $("#companion .arc-bot").cloneNode(true);
      drawTraits(bot, i);
      x.append(bot);
      node(x, "b", name);
      node(x, "small", i * 3 + " ◆");
    });
    help(
      p,
      L(
        "Byte evolui a cada três medalhas ou atividades novas concluídas. O progresso fica neste navegador.",
        "Byte evolves every three medals or new completed activities. Progress stays in this browser.",
      ),
    );
    node(
      p,
      "b",
      forms[stage] +
        " · " +
        (ids.size + completed.size) +
        " ◆ · " +
        xp() +
        " XP",
    );
    const bar = row(p);
    btn(bar, titles.inventory, () => open("inventory"));
    btn(bar, "Cyber Arena", () => open("arena"));
  };
  function clean(p) {
    p.replaceChildren();
  }
  const money = (n) => currency(Math.round(n)).replace(/([.,])00$/, "");
  apps.hotel = (p) => {
    let h = read("hotel-v6", null) ?? {
      day: 1,
      cash: 20000,
      rating: 78,
      rate: 210,
      team: 5,
      promo: 150,
      history: [],
    };
    const events = L(
      "Dia tranquilo|Congresso de TI|Chuva forte|Show na cidade|Alta temporada|Feriado|Baixa procura",
      "Quiet day|Tech conference|Heavy rain|Concert|High season|Holiday|Low demand",
    ).split("|");
    function draw() {
      clean(p);
      const end = h.day > 30,
        ev = (h.day * 13 + Math.floor(h.day / 4)) % 7,
        last = h.history.at(-1);
      const deck = node(p, "div", "", "hotel-view");
      node(
        deck,
        "small",
        end
          ? L("BALANÇO FINAL", "FINAL RESULTS")
          : L("DIA ", "DAY ") + h.day + " / 30",
      );
      node(
        deck,
        "h2",
        end
          ? h.cash > 20000 && h.rating >= 75
            ? L("Hotel em alta!", "Thriving hotel!")
            : L("Fim da temporada", "Season over")
          : events[ev],
      );
      const building = node(deck, "div", "", "building");
      for (let i = 0; i < 40; i++)
        node(building, "i", "", last && i < last.sold ? "occupied" : "");
      const metrics = node(p, "div", "", "totals");
      function metric(label, v) {
        let x = node(metrics, "div");
        node(x, "small", label);
        node(x, "strong", v);
      }
      metric(L("Caixa", "Balance"), money(h.cash));
      metric(L("Satisfação", "Satisfaction"), h.rating + "/100");
      metric(L("Resultado", "Profit"), money(h.cash - 20000));
      if (last)
        help(
          p,
          L("Último dia: ", "Last day: ") +
            last.sold +
            L("/40 quartos. Receita de ", "/40 rooms. Revenue ") +
            money(last.revenue) +
            L(", custos de ", ", costs ") +
            money(last.cost) +
            ".",
        );
      if (!end) {
        const form = node(p, "div", "", "totals");
        function slider(label, k, min, max, step) {
          const x = control(form, label, "range");
          x.min = min;
          x.max = max;
          x.step = step;
          x.value = h[k];
          const y = node(x.parentNode, "b", k === "team" ? h[k] : money(h[k]));
          x.oninput = () => {
            h[k] = +x.value;
            y.textContent = k === "team" ? h[k] : money(h[k]);
            estimate();
          };
        }
        slider(L("Diária", "Rate"), "rate", 100, 450, 10);
        slider(L("Equipe", "Staff"), "team", 1, 10, 1);
        slider("Marketing", "promo", 0, 900, 50);
        const note = out(p),
          cost = () => 2400 + h.team * 240 + h.promo;
        function estimate() {
          note.textContent =
            L("Custo diário: ", "Daily cost: ") +
            money(cost()) +
            L(
              " + R$ 40 por quarto ocupado. Capacidade da equipe: ",
              " + R$40 per booked room. Staff capacity: ",
            ) +
            Math.min(40, h.team * 6) +
            L(" quartos.", " rooms.");
        }
        estimate();
        btn(p, L("Encerrar dia →", "Finish day →"), () => {
          const demand =
            27 +
            [0, 10, -7, 13, 7, 4, -10][ev] +
            (h.rating - 75) * 0.26 +
            (210 - h.rate) * 0.115 +
            Math.sqrt(h.promo) * 0.31;
          const sold = clamp(Math.round(demand), 0, 40),
            revenue = sold * h.rate,
            expenses = cost() + sold * 40;
          h.cash += revenue - expenses;
          h.rating = clamp(
            Math.round(
              h.rating +
                2 -
                Math.max(0, sold - h.team * 6) * 0.8 -
                Math.max(0, h.rate - 280) / 43,
            ),
            0,
            100,
          );
          h.history.push({ sold, revenue, cost: expenses });
          h.day++;
          save("hotel-v6", h);
          if (h.day === 31) complete("hotel");
          draw();
        }).className = "prime";
        help(
          p,
          L(
            "Meta: termine com mais de R$ 20 mil e satisfação de 75 ou mais. Cada pessoa atende 6 quartos. Preços altos reduzem a demanda.",
            "Goal: finish above R$20,000 with satisfaction of at least 75. Each person handles six rooms. High prices reduce demand.",
          ),
        );
      } else {
        const occupancy = h.history.reduce((a, b) => a + b.sold, 0) / 12;
        node(
          p,
          "b",
          L("Ocupação média: ", "Average occupancy: ") +
            occupancy.toFixed(1) +
            "%",
        );
      }
      if (h.history.length) {
        const chart = node(p, "div", "", "history-bars");
        for (const d of h.history) {
          const s = node(chart, "i");
          s.style.height = Math.max(3, d.sold * 2) + "px";
          s.title = d.sold + "/40 · " + money(d.revenue - d.cost);
          if (d.cost > d.revenue) s.className = "neg";
        }
        const bar = row(p);
        const csv = node(bar, "a", L("Exportar CSV", "Export CSV"));
        csv.href =
          "data:text/csv;charset=utf-8," +
          encodeURIComponent(
            "day;rooms;revenue;expenses\n" +
              h.history
                .map((d, i) => [i + 1, d.sold, d.revenue, d.cost].join(";"))
                .join("\n"),
          );
        csv.download = "hotel.csv";
        btn(bar, L("Recomeçar", "Restart"), () => {
          if (confirm(L("Reiniciar os 30 dias?", "Reset all 30 days?"))) {
            save("hotel-v6", null);
            apps.hotel(p);
          }
        });
      }
    }
    draw();
  };
  apps.arena = (p) => {
    const best = () => read("arena-best", 0);
    node(
      p,
      "h2",
      L("Quanto código cabe em um minuto?", "How much code fits in a minute?"),
    );
    help(
      p,
      L(
        "Preveja o resultado em JavaScript. Cada acerto vale 10 pontos. Cada erro custa 3 segundos.",
        "Predict the JavaScript result. Earn 10 points per correct answer. Each miss costs 3 seconds.",
      ),
    );
    node(p, "strong", L("Recorde: ", "Best: ") + best());
    const bar = row(p);
    btn(bar, L("Começar · 60s", "Start · 60s"), () => start(true)).className =
      "prime";
    btn(bar, L("Treino · 5 questões", "Practice · 5 questions"), () =>
      start(false),
    );
    function start(clock) {
      clean(p);
      let score = 0,
        n = 0,
        deadline = performance.now() + 60000,
        finished = false,
        interval;
      const time = node(p, "b"),
        q = node(p, "pre", "", "problem"),
        opts = node(p, "div", "", "choices"),
        log = out(p);
      function finish() {
        finished = true;
        clearInterval(interval);
        clean(p);
        if (clock) save("arena-best", Math.max(score, best()));
        if (score >= 30) complete("arena");
        node(p, "h2", score + " / " + n * 10 + " pts");
        help(
          p,
          L("Acertos: ", "Correct: ") +
            score / 10 +
            " · " +
            L("Recorde: ", "Best: ") +
            best(),
        );
        btn(p, L("Voltar", "Back"), () => apps.arena(p));
      }
      function update() {
        if (!p.isConnected || !q.isConnected) {
          clearInterval(interval);
          return;
        }
        const left = Math.ceil((deadline - performance.now()) / 1000);
        if (clock && left <= 0) {
          finish();
          return;
        }
        time.textContent =
          (clock ? left + " s" : n + 1 + "/5") + " · " + score + " pts";
      }
      function round() {
        update();
        if (finished) return;
        const a = 2 + Math.floor(Math.random() * 10),
          b = 1 + Math.floor(Math.random() * 7);
        const [code, v] = [
          [a + " + " + b + " * 2", a + 2 * b],
          ["[" + a + ", " + b + "].reduce((x,y)=>x+y)", a + b],
          [a + " % " + (b + 1), a % (b + 1)],
          ["Math.floor(" + a + " / " + b + ")", Math.floor(a / b)],
          ["[" + a + "," + b + "].map(x=>x*2)[1]", 2 * b],
          ['"' + a + '" + ' + b, Number("" + a + b)],
          ["let n=" + a + "; ++n + " + b, a + 1 + b],
        ][n % 7];
        q.textContent = code;
        clean(opts);
        const list = [v - 1, v + 1, v + 2];
        list.splice(Math.floor(Math.random() * 4), 0, v);
        for (const value of list)
          btn(opts, String(value), () => {
            if (clock && performance.now() >= deadline) {
              finish();
              return;
            }
            n++;
            if (value === v) {
              score += 10;
              log.textContent = "✓ +10";
            } else {
              deadline -= 3000;
              log.textContent =
                L("Resposta: ", "Answer: ") + v + (clock ? " · −3s" : "");
            }
            if (!clock && n >= 5) finish();
            else round();
          });
      }
      interval = setInterval(update, 200);
      round();
    }
  };

  apps.builder = (p) => {
    const parts = [
      ["CPU", 12, 12, 35, 28, "#58d3ed"],
      ["RAM", 57, 10, 17, 35, "#f5ae5b"],
      ["SSD", 12, 46, 59, 9, "#b48cff"],
      ["GPU", 9, 60, 82, 14, "#38dbc1"],
      ["PSU", 8, 80, 84, 15, "#829efb"],
    ];
    help(
      p,
      L(
        "Arraste cada peça até o encaixe da mesma sigla ou toque na peça e no encaixe. Gire o gabinete para inspecionar a montagem.",
        "Drag each part to the matching socket or tap the part and socket. Rotate the case to inspect it.",
      ),
    );
    const layout = node(p, "div", "", "builder"),
      stage = node(layout, "div", "", "pc-stage"),
      box = node(stage, "div", "", "case3"),
      tray = node(layout, "div", "", "tray");
    for (let side of ["rear", "base", "top", "left", "right"])
      node(box, "div", "", "face " + side);
    for (let i = 0; i < 3; i++) node($(".right", box), "i");
    const board = node(box, "div", "", "face board"),
      slots = [],
      partsBtn = [],
      installed = new Set();
    const dial = control(p, L("Girar gabinete", "Rotate case"), "range");
    dial.min = -65;
    dial.max = 65;
    dial.value = -28;
    dial.oninput = () => box.style.setProperty("--turn", dial.value + "deg");
    const log = out(p);
    let selected = -1;
    function choose(i) {
      selected = i;
      partsBtn.forEach((x, j) =>
        x.setAttribute("aria-pressed", String(j === i)),
      );
      log.textContent =
        parts[i][0] + " → " + L("Escolha o encaixe", "Choose a socket");
    }
    function place(i) {
      if (i !== selected) {
        log.textContent =
          selected === -1
            ? L("Escolha uma peça.", "Pick a part.")
            : L("Encaixe incompatível.", "Incompatible socket.");
        return;
      }
      installed.add(i);
      slots[i].classList.add("mounted");
      slots[i].disabled = partsBtn[i].disabled = true;
      partsBtn[i].setAttribute("aria-pressed", "false");
      selected = -1;
      log.textContent = installed.size + "/5";
      power.disabled = installed.size !== 5;
    }
    parts.forEach(([name, x, y, w, h, color], i) => {
      const slot = btn(board, name, () => place(i));
      slots.push(slot);
      slot.setAttribute("aria-label", L("Encaixe ", "Socket ") + name);
      Object.assign(slot.style, {
        left: x + "%",
        top: y + "%",
        width: w + "%",
        height: h + "%",
      });
      slot.style.setProperty("--chip", color);
      const part = btn(tray, name, () => choose(i));
      partsBtn.push(part);
      part.draggable = true;
      part.style.setProperty("--chip", color);
      part.ondragstart = (e) => {
        choose(i);
        e.dataTransfer.setData("text/plain", name);
      };
      slot.ondragover = (e) => e.preventDefault();
      slot.ondrop = (e) => {
        e.preventDefault();
        if (!slot.disabled) place(i);
      };
    });
    const bar = row(p);
    const power = btn(bar, L("Ligar PC", "Power on"), () => {
      box.classList.add("powered");
      log.textContent = L(
        "POST concluído · 5 componentes detectados.",
        "POST complete · 5 components detected.",
      );
      complete("builder");
    });
    power.disabled = true;
    btn(bar, L("Desmontar", "Disassemble"), () => {
      clean(p);
      apps.builder(p);
    });
  };
  apps.wires = (p) => {
    help(
      p,
      L(
        "Ligue Internet ao roteador, o roteador ao switch e os três dispositivos ao switch. Toque em duas pontas para passar o cabo. Repita o par para remover.",
        "Connect Internet to the router, router to switch and all three devices to the switch. Select two endpoints to add or remove a cable.",
      ),
    );
    const map = node(p, "div", "", "netmap");
    map.innerHTML =
      '<svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"></svg>';
    const svg = $("svg", map),
      links = new Set(),
      goal = ["01", "12", "23", "24", "25"],
      ports = [];
    let first = null;
    const log = out(p);
    function refresh() {
      svg.replaceChildren();
      for (let link of links) {
        const a = ports[+link[0]],
          b = ports[+link[1]],
          line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        for (const [k, v] of Object.entries({
          x1: a.x,
          y1: a.y,
          x2: b.x,
          y2: b.y,
          stroke: goal.includes(link) ? "var(--accent)" : "#e64365",
          "stroke-width": 3,
          "vector-effect": "non-scaling-stroke",
        }))
          line.setAttribute(k, v);
        svg.append(line);
      }
      ports.forEach(({ btn }, i) =>
        btn.setAttribute("aria-pressed", String(i === first)),
      );
      const correct = goal.filter((x) => links.has(x)).length;
      log.textContent =
        first !== null
          ? ports[first].btn.textContent + " → …"
          : correct +
            "/5 · " +
            (links.size > correct
              ? L("Remova os cabos vermelhos.", "Remove red cables.")
              : correct === 5
                ? L("Rede conectada!", "Network connected!")
                : L("Selecione duas pontas.", "Pick two endpoints."));
      if (correct === 5 && links.size === 5) complete("wires");
    }
    [
      ["Internet", 21, 17],
      [L("Roteador", "Router"), 76, 17],
      ["Switch", 50, 48],
      ["PC", 16, 83],
      ["Wi-Fi", 50, 83],
      [L("Impressora", "Printer"), 84, 83],
    ].forEach(([name, x, y], i) => {
      const b = btn(map, name, () => {
        if (first === null) first = i;
        else {
          if (i !== first) {
            const link = [i, first].sort().join("");
            if (links.has(link)) links.delete(link);
            else links.add(link);
          }
          first = null;
        }
        refresh();
      });
      b.style.left = x + "%";
      b.style.top = y + "%";
      ports.push({ btn: b, x, y });
    });
    btn(p, L("Limpar cabos", "Clear cables"), () => {
      links.clear();
      first = null;
      refresh();
    });
    refresh();
  };
  apps.code = (p) => {
    const saved = read("studio-code", null),
      initial = [
        "<main>\n  <h1>Hello, São Paulo!</h1>\n  <button>+1</button>\n</main>",
        "body { background:#141832; color:#93ffdc; font:16px system-ui; text-align:center }\nbutton{padding:10px 25px;border-radius:10px;background:#a9aeff;border:0}",
        "let n=0;\ndocument.querySelector('button').onclick=e=>{e.target.textContent=++n}",
      ];
    const tabs = row(p),
      editors = [],
      buttons = [];
    const pane = node(p, "div", "", "editor");
    const left = node(pane, "div");
    const preview = node(pane, "iframe");
    preview.sandbox = "allow-scripts";
    preview.referrerPolicy = "no-referrer";
    preview.title = L("Prévia isolada", "Isolated preview");
    function choose(i) {
      editors.forEach((e, j) => {
        e.hidden = i !== j;
        buttons[j].setAttribute("aria-pressed", String(j === i));
      });
    }
    ["HTML", "CSS", "JavaScript"].forEach((label, i) => {
      const text = node(left, "textarea");
      text.value = saved?.[i] ?? initial[i];
      text.spellcheck = false;
      text.maxLength = 24000;
      text.setAttribute("aria-label", label);
      editors.push(text);
      buttons.push(btn(tabs, label, () => choose(i)));
    });
    choose(0);
    const bar = row(p),
      log = out(p);
    function run() {
      const [h, c, j] = editors.map((e) => e.value);
      preview.srcdoc = `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; form-action 'none'; base-uri 'none'"><style>${c}</style><body>${h}<script>${j}<\/script></body>`;
      log.textContent = L(
        "Prévia atualizada. Use apenas código que você conhece.",
        "Preview updated. Only run code you trust.",
      );
      complete("code");
    }
    btn(bar, L("Executar ▶", "Run ▶"), run).className = "prime";
    btn(bar, L("Salvar localmente", "Save locally"), () => {
      const v = editors.map((e) => e.value);
      save("studio-code", v);
      log.textContent =
        JSON.stringify(read("studio-code", [])) === JSON.stringify(v)
          ? L("Salvo no navegador.", "Saved locally.")
          : L("Armazenamento indisponível.", "Storage unavailable.");
    });
    btn(bar, L("Exemplo", "Example"), () => {
      editors.forEach((x, i) => (x.value = initial[i]));
      choose(0);
    });
    log.textContent = L(
      "Edite as três abas e execute para ver a prévia. Recursos externos ficam desativados.",
      "Edit the three tabs and run the preview. External resources are disabled.",
    );
  };
  apps.universe = (p) => {
    const sky = node(p, "div", "", "universe");
    const sun = btn(sky, "LS", () => open("profile"));
    sun.className = "sun";
    const info = node(p, "div", "", "planet-info");
    const names = all(".project-card h3").map((x) => x.textContent);
    function select(i) {
      clean(info);
      node(info, "h3", names[i]);
      help(info, $("p", all(".project-card")[i]).textContent);
      const bar = row(info);
      btn(bar, "Demo →", () => open("demo", i));
      let a = node(bar, "a", "GitHub ↗");
      a.target = "_blank";
      a.rel = "noopener";
      a.href = "https://github.com/LeonardoSilvaAlves/" + projects[i];
      all(".planet", sky).forEach((x, j) =>
        x.setAttribute("aria-pressed", String(i === j)),
      );
    }
    [
      [21, 28, "#64e1d1"],
      [50, 15, "#ffac76"],
      [79, 28, "#baa5ff"],
      [79, 68, "#8ac8fe"],
      [50, 80, "#ff84a4"],
      [21, 68, "#b2f8af"],
    ].forEach(([x, y, color], i) => {
      const b = btn(sky, "", () => {
        select(i);
        complete("universe");
      });
      b.className = "planet";
      b.style.left = x + "%";
      b.style.top = y + "%";
      b.style.setProperty("--planet", color);
      node(b, "i");
      node(
        b,
        "span",
        [
          "MoviesFinder",
          "Elgin",
          "Movies-Patin",
          "MelhorarDia",
          L("Restaurante", "Restaurant"),
          "Leo.SYS",
        ][i],
      );
    });
    select(0);
  };
  apps.interview = (p) => {
    const qa = en
      ? [
          [
            "How would you investigate a sudden fall in room revenue?",
            "Compare room nights sold and average rate over comparable periods. Check missing data, cancellations and unusual events before drawing conclusions.",
          ],
          [
            "The hotel printer stops during check-in. What do you do?",
            "Ask who is affected, provide an alternative printer, inspect the local queue and connection, test with staff and document the fix.",
          ],
          [
            "How do you handle an unresponsive API?",
            "Show a loading state, set a timeout, check the response, offer a retry and label cached data.",
          ],
          [
            "What was your contribution to a team project?",
            "Describe a specific task, what you implemented, how you tested it and a limitation. Give credit to teammates.",
          ],
        ]
      : [
          [
            "Como investigaria uma queda na receita do hotel?",
            "Compare diárias vendidas e tarifa média em períodos equivalentes. Verifique dados ausentes, cancelamentos e eventos antes de concluir.",
          ],
          [
            "A impressora parou durante o check-in. Qual seria sua primeira ação?",
            "Delimite o impacto e ofereça uma alternativa à recepção. Confira fila e conexão, teste com a equipe e documente a solução.",
          ],
          [
            "Como trataria uma API que demora a responder?",
            "Preveja um estado de carregamento, limite de tempo, validação da resposta, nova tentativa e identificação dos dados em cache.",
          ],
          [
            "Qual foi sua contribuição em um projeto em grupo?",
            "Escolha uma tarefa específica e explique o que implementou, como testou e uma limitação. Dê crédito à equipe.",
          ],
        ];
    let turn = 0,
      score = 0;
    const answers = [];
    function draw() {
      clean(p);
      if (turn === qa.length) {
        complete("interview");
        node(p, "h2", L("Autoavaliação: ", "Self-assessment: ") + score + "/4");
        answers.forEach((x, i) => {
          node(p, "b", qa[i][0]);
          help(p, x);
        });
        btn(p, L("Refazer", "Restart"), () => apps.interview(p));
        return;
      }
      node(p, "small", L("PERGUNTA ", "QUESTION ") + (turn + 1) + "/4");
      node(p, "h3", qa[turn][0]);
      const a = node(p, "textarea");
      a.rows = 4;
      a.placeholder = L(
        "Responda com suas palavras",
        "Answer in your own words",
      );
      a.setAttribute("aria-label", a.placeholder);
      const b = btn(p, L("Comparar com a referência", "Show reference"), () => {
        b.disabled = true;
        a.readOnly = true;
        answers.push(a.value);
        help(p, qa[turn][1]);
        const bar = row(p);
        [
          L("Preciso praticar", "Needs practice"),
          L("Cobri os pontos", "Covered it"),
        ].forEach((text, i) =>
          btn(bar, text, () => {
            score += i;
            turn++;
            draw();
          }),
        );
      });
      b.disabled = true;
      a.oninput = () => (b.disabled = !a.value.trim());
    }
    draw();
  };

  apps.museum = (p) => {
    const refs = [
      "b7ae65722bde3255e578323f0bde189ade6ae98e",
      "095d8cfefea1c9b985b91e52d31b27afa196d213",
      "bc7c88132ed3fb047c23710fa7145aadf7494140",
      "e238a2abeee30da550b9496329e2ad927837f73d",
    ];
    const names = [
      L("Origens", "Origins"),
      "Leo Arcade",
      "LEONARDO.SYS",
      "Leonardo OS",
    ];
    const desc = L(
      [
        "A primeira apresentação com foto, projetos e laboratório de hotelaria.",
        "O portfólio ganha três desafios, medalhas e progresso local.",
        "A marca LS aparece com visual verde, partículas e placar flutuante.",
        "O desktop reúne aplicativos em janelas. A versão internacional e as 20 conquistas chegam juntas.",
      ],
      [
        "Early profile, projects and hotel dashboard.",
        "Three games with a local score and medals.",
        "The LS brand, green accents and a floating scoreboard.",
        "A desktop with apps and windows, English pages and 20 medals.",
      ],
    );
    const bar = row(p),
      show = node(p, "div");
    function view(i) {
      clean(show);
      const img = node(show, "img");
      img.alt = names[i];
      img.className = "archive";
      img.src = "img/history" + i + ".jpg";
      help(show, desc[i]);
      const a = node(
        show,
        "a",
        L("Ver código desta versão ↗", "View this version ↗"),
      );
      a.href =
        "https://github.com/LeonardoSilvaAlves/Portifolio/tree/" + refs[i];
      a.target = "_blank";
      a.rel = "noopener";
      all("button", bar).forEach((x, j) =>
        x.setAttribute("aria-pressed", String(i === j)),
      );
    }
    names.forEach((n, i) => btn(bar, n, () => view(i)));
    view(0);
  };
  let installPrompt;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    installPrompt = e;
  });
  apps.install = (p) => {
    node(p, "h2", "LEONARDO.SYS");
    if (
      matchMedia("(display-mode: standalone)").matches ||
      navigator.standalone
    ) {
      help(p, L("Você já está no aplicativo.", "You are using the app."));
      return;
    }
    help(
      p,
      L(
        "No iPhone ou iPad, use Compartilhar → Adicionar à Tela de Início. No Android ou computador, procure Instalar no menu do navegador. A opção depende do navegador.",
        "On iPhone or iPad choose Share → Add to Home Screen. On Android or desktop look for Install in the browser menu. Availability varies.",
      ),
    );
    help(
      p,
      L(
        "Após o primeiro carregamento, o site e os jogos ficam disponíveis offline se o navegador permitir o armazenamento. GitHub e o primeiro uso do SQLite precisam de internet.",
        "After loading, the site and games work offline if browser storage is allowed. GitHub and the first use of SQLite need a connection.",
      ),
    );
    if (installPrompt)
      btn(p, L("Instalar", "Install"), async (e) => {
        e.currentTarget.disabled = true;
        await installPrompt.prompt();
        installPrompt = null;
      });
  };
  if ("serviceWorker" in navigator && location.protocol.startsWith("http"))
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  return keys;
};
