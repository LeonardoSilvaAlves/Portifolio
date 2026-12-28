(() => {
  "use strict";
  const root = document.documentElement,
    theme = document.querySelector(".theme"),
    nav = document.querySelector(".nav"),
    menu = document.querySelector(".menu-button"),
    links = [...nav.querySelectorAll("a")];
  function applyTheme(value) {
    root.dataset.theme = value;
    theme.textContent = value === "light" ? "☾" : "☼";
    theme.setAttribute(
      "aria-label",
      value === "light" ? "Ativar tema escuro" : "Ativar tema claro",
    );
    document.querySelector('meta[name="theme-color"]').content =
      value === "light" ? "#f5f7f2" : "#101419";
  }
  try {
    applyTheme(
      localStorage.getItem("leo-portfolio-theme") === "light"
        ? "light"
        : "dark",
    );
  } catch {
    applyTheme("dark");
  }
  theme.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
    try {
      localStorage.setItem("leo-portfolio-theme", next);
    } catch {}
  });
  function showMenu(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    menu.textContent = open ? "×" : "☰";
  }
  menu.addEventListener("click", () =>
    showMenu(!nav.classList.contains("open")),
  );
  links.forEach((link) =>
    link.addEventListener("click", () => showMenu(false)),
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      showMenu(false);
      menu.focus();
    }
  });
  const sections = links.map((a) =>
    document.querySelector(a.getAttribute("href")),
  );
  let running = false;
  function updateNav() {
    let index = 0;
    const pos = window.scrollY + Math.min(180, window.innerHeight * 0.28);
    sections.forEach((section, i) => {
      if (section.offsetTop <= pos) index = i;
    });
    if (
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 4
    )
      index = links.length - 1;
    links.forEach((link, i) => {
      link.classList.toggle("active", i === index);
      if (i === index) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    running = false;
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!running) {
        running = true;
        requestAnimationFrame(updateNav);
      }
    },
    { passive: true },
  );
  updateNav();
  const cards = [...document.querySelectorAll(".project-card")],
    filters = [...document.querySelectorAll(".filter")];
  filters.forEach((button) =>
    button.addEventListener("click", () => {
      filters.forEach((f) =>
        f.setAttribute("aria-pressed", String(f === button)),
      );
      cards.forEach(
        (c) =>
          (c.hidden =
            button.dataset.filter !== "all" &&
            c.dataset.category !== button.dataset.filter),
      );
    }),
  );
  document.getElementById("year").textContent = new Date().getFullYear();

  const projectData = {
    MoviesFinder: {
      category: "Aplicação web · API",
      name: "MoviesFinder",
      description:
        "Uma aplicação para descobrir filmes e pesquisar informações sobre títulos através da API pública do TMDb.",
      features: [
        "Busca por nome de filme e exibição de resultados.",
        "Lista de filmes populares.",
        "Página de detalhes com sinopse, avaliação e lançamento.",
        "Interface responsiva.",
      ],
      tags: ["HTML", "CSS", "JavaScript", "API TMDb"],
      learning:
        "Estruturar e consumir APIs REST, organizar resultados dinâmicos, criar interfaces responsivas e tratar a navegação entre páginas.",
    },
    TrabalhoNotaFiscal: {
      category: "Projeto acadêmico em grupo · UNASP",
      name: "Controle de impressora térmica",
      description:
        "Projeto acadêmico em grupo que integra um programa em C a uma impressora térmica Elgin por meio de uma DLL no Windows.",
      features: [
        "Configuração, abertura e fechamento da conexão.",
        "Menu interativo e autenticação demonstrativa.",
        "Comandos de texto, QR Code, código de barras e XML SAT.",
        "Funções de gaveta, sinal sonoro e corte de papel.",
      ],
      tags: ["C", "GCC", "Windows API", "DLL Elgin", "Git"],
      learning:
        "Aplicar funções, estruturas de repetição e controle, ponteiros, manipulação de arquivos e integração com bibliotecas externas. O repositório documenta a compilação; o uso com a impressora exige o hardware compatível.",
    },
    "Movies-Patin": {
      category: "Front-end · API",
      name: "Movies-Patin",
      description:
        "Aplicação front-end desenvolvida com React e Vite para explorar filmes, com dados consumidos da API do TMDb.",
      features: [
        "Página inicial com os filmes mais bem avaliados.",
        "Visualização de avaliação e detalhes.",
        "Busca por títulos.",
      ],
      tags: ["React", "Vite", "JavaScript", "API TMDb"],
      learning:
        "Praticar componentização, integração com serviços externos e gerenciamento da interface em uma aplicação React.",
    },
    MelhorarDia: {
      category: "Projeto de estudo",
      name: "MelhorarDia",
      description:
        "Projeto desenvolvido com Next.js e TypeScript, com configuração de desenvolvimento e estrutura de aplicação web.",
      features: [
        "Estrutura baseada em Next.js.",
        "Configuração de TypeScript e ambiente de desenvolvimento local.",
        "Uso de ferramentas modernas do ecossistema React.",
      ],
      tags: ["TypeScript", "Next.js", "React"],
      learning:
        "Explorar uma estrutura moderna de desenvolvimento web. O README disponível documenta a configuração inicial do projeto; outras funcionalidades não estão detalhadas nele.",
    },
    "restauranteTeste-": {
      category: "Estudo de front-end",
      name: "Restaurante Gourmet",
      description:
        "Site de demonstração para um restaurante fictício, criado para praticar HTML, CSS e JavaScript.",
      features: [
        "Seções de cardápio e apresentação do restaurante.",
        "Layout responsivo e efeitos de interação.",
        "Formulário com validação básica e retorno visual local.",
      ],
      tags: ["HTML", "CSS", "JavaScript"],
      learning:
        "Praticar estrutura semântica, layout, responsividade e interação no navegador. O formulário é demonstrativo, sem serviço de envio confirmado.",
    },
    Portifolio: {
      category: "Website pessoal",
      name: "Portfólio profissional",
      description:
        "Este portfólio reúne minha trajetória, habilidades e projetos em um site estático, organizado para facilitar a exploração.",
      features: [
        "Temas claro e escuro com preferência local.",
        "Área de projetos com filtros e detalhes.",
        "Terminal interativo e painel de dados simulados.",
        "Navegação rápida por teclado.",
      ],
      tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      learning:
        "Criar um site acessível e responsivo com interatividade no navegador, sem dependências de frameworks.",
    },
  };
  const projectDialog = document.getElementById("project-dialog"),
    palette = document.getElementById("palette-dialog");
  let lastFocus = null;
  function openDialog(d) {
    lastFocus = document.activeElement;
    if (!d.open) d.showModal();
  }
  function closeDialog(d) {
    if (d.open) d.close();
  }
  [projectDialog, palette].forEach((d) => {
    d.addEventListener("close", () => {
      if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
      lastFocus = null;
    });
    d.addEventListener("click", (e) => {
      if (e.target === d) {
        const r = d.getBoundingClientRect();
        if (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        )
          closeDialog(d);
      }
    });
  });
  document
    .querySelectorAll("[data-close]")
    .forEach((b) =>
      b.addEventListener("click", () =>
        closeDialog(document.getElementById(b.dataset.close)),
      ),
    );
  const setText = (id, text) =>
    (document.getElementById(id).textContent = text);
  function openProject(key) {
    const data = projectData[key];
    if (!data) return;
    setText("project-dialog-title", data.name);
    setText("project-dialog-category", data.category);
    setText("project-dialog-description", data.description);
    setText("project-dialog-learning", data.learning);
    const f = document.getElementById("project-dialog-features"),
      t = document.getElementById("project-dialog-tags");
    f.replaceChildren(
      ...data.features.map((x) => {
        const li = document.createElement("li");
        li.textContent = x;
        return li;
      }),
    );
    t.replaceChildren(
      ...data.tags.map((x) => {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = x;
        return tag;
      }),
    );
    document.getElementById("project-dialog-github").href =
      "https://github.com/LeonardoSilvaAlves/" + key;
    openDialog(projectDialog);
  }
  document
    .querySelectorAll(".detail-open")
    .forEach((btn) =>
      btn.addEventListener("click", () => openProject(btn.dataset.project)),
    );
  document
    .querySelector(".print-profile")
    .addEventListener("click", () => window.print());
  const actions = [
    ["Arcade", "XP", "#arcade"],
    ["Início", "Apresentação", "#inicio"],
    ["Sobre mim", "Trajetória profissional", "#sobre"],
    ["Competências", "Tech stack", "#competencias"],
    ["Projetos", "Portfólio de código", "#projetos"],
    ["Laboratório", "Dashboard e terminal", "#laboratorio"],
    ["Formação", "Faculdade e cursos", "#formacao"],
    ["Contato", "LinkedIn e GitHub", "#contato"],
    ["Alternar tema", "Claro ou escuro", "theme"],
    ["Salvar perfil em PDF", "Imprimir / exportar", "print"],
  ];
  const paletteSearch = document.getElementById("palette-search"),
    paletteResults = document.getElementById("palette-results"),
    paletteEmpty = document.getElementById("palette-empty");
  let paletteIndex = 0;
  function normalize(s) {
    return s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }
  function visibleOptions() {
    return [...paletteResults.querySelectorAll(".palette-item:not([hidden])")];
  }
  function markOption(index) {
    const opts = visibleOptions();
    paletteIndex = opts.length ? (index + opts.length) % opts.length : 0;
    opts.forEach((a, i) => a.classList.toggle("selected", i === paletteIndex));
  }
  function selectAction(action) {
    closeDialog(palette);
    if (action === "theme") theme.click();
    else if (action === "print") window.print();
    else {
      showMenu(false);
      location.hash = action;
      document
        .querySelector(action)
        ?.scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        });
    }
  }
  actions.forEach(([name, detail, action]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "palette-item";
    b.dataset.search = normalize(name + " " + detail);
    const span = document.createElement("span"),
      small = document.createElement("small");
    span.textContent = name;
    small.textContent = detail;
    b.append(span, small);
    b.addEventListener("click", () => selectAction(action));
    paletteResults.append(b);
  });
  function filterOptions() {
    const query = normalize(paletteSearch.value.trim());
    [...paletteResults.children].forEach(
      (btn) => (btn.hidden = !btn.dataset.search.includes(query)),
    );
    paletteEmpty.hidden = visibleOptions().length > 0;
    markOption(0);
  }
  function openPalette() {
    if (projectDialog.open || document.getElementById("studio").open) return;
    paletteSearch.value = "";
    filterOptions();
    openDialog(palette);
    paletteSearch.focus();
  }
  document.querySelector(".quick-open").addEventListener("click", openPalette);
  paletteSearch.addEventListener("input", filterOptions);
  paletteSearch.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      markOption(paletteIndex + (e.key === "ArrowDown" ? 1 : -1));
      visibleOptions()[paletteIndex]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      e.preventDefault();
      visibleOptions()[paletteIndex]?.click();
    }
  });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (palette.open) closeDialog(palette);
      else openPalette();
    }
  });
  const weekData = (window.hotelData = [
    [
      [71, 185],
      [76, 188],
      [80, 194],
      [83, 204],
      [91, 230],
      [96, 248],
      [86, 217],
    ],
    [
      [65, 179],
      [70, 181],
      [78, 197],
      [82, 199],
      [94, 241],
      [98, 259],
      [91, 229],
    ],
  ]);
  const dayNames = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
    fullDays = [
      "Segunda",
      "Terça",
      "Quarta",
      "Quinta",
      "Sexta",
      "Sábado",
      "Domingo",
    ];
  const csvRows = [
    "Semana;Dia;Ocupação (%);Diárias vendidas;Diária média (R$);Receita (R$)",
  ];
  weekData.forEach((days, w) =>
    days.forEach(([sold, price], d) =>
      csvRows.push(
        [w + 1, fullDays[d], sold, sold, price, sold * price].join(";"),
      ),
    ),
  );
  document.getElementById("download-data").href =
    "data:text/csv;charset=utf-8," +
    encodeURIComponent("\uFEFF" + csvRows.join("\r\n"));
  let week = 0,
    selectedDay = 0;
  const metric = document.getElementById("chart-metric"),
    chart = document.getElementById("hotel-chart");
  const money = (n, digits = 0) =>
    n.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: digits,
      minimumFractionDigits: digits,
    });
  const num = (n, digits = 1) =>
    n.toLocaleString("pt-BR", {
      maximumFractionDigits: digits,
      minimumFractionDigits: digits,
    });
  function renderDashboard() {
    const data = weekData[week],
      nights = data.reduce((a, b) => a + b[0], 0),
      revenue = data.reduce((a, b) => a + b[0] * b[1], 0);
    setText("kpi-occupancy", num(nights / 7) + "%");
    setText("kpi-adr", money(revenue / nights, 0));
    setText("kpi-revenue", money(revenue));
    const isRevenue = metric.value === "revenue",
      values = data.map((d) => (isRevenue ? d[0] * d[1] : d[0])),
      max = isRevenue ? Math.ceil(Math.max(...values) / 5000) * 5000 : 100;
    setText(
      "chart-heading",
      isRevenue ? "Receita por dia" : "Ocupação por dia",
    );
    setText("chart-unit", isRevenue ? "R$" : "%");
    chart.replaceChildren(
      ...values.map((value, i) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "day";
        button.dataset.day = i;
        button.setAttribute("aria-pressed", String(i === selectedDay));
        button.setAttribute(
          "aria-label",
          fullDays[i] + ": " + (isRevenue ? money(value) : value + "%"),
        );
        const text = document.createElement("span"),
          track = document.createElement("span"),
          bar = document.createElement("span"),
          day = document.createElement("span");
        text.className = "bar-value";
        text.textContent = isRevenue ? num(value / 1000, 1) + "k" : value + "%";
        track.className = "bar-track";
        bar.className = "bar";
        bar.style.setProperty("--bar-height", (value / max) * 100 + "%");
        track.append(bar);
        day.className = "bar-day";
        day.textContent = dayNames[i];
        button.setAttribute(
          "aria-label",
          text.textContent +
            " " +
            day.textContent +
            " · " +
            button.getAttribute("aria-label"),
        );
        button.append(text, track, day);
        button.addEventListener("click", () => {
          selectedDay = i;
          [...chart.children].forEach((el, j) =>
            el.setAttribute("aria-pressed", String(j === i)),
          );
          renderDay();
        });
        return button;
      }),
    );
    renderDay();
  }
  function renderDay() {
    const [occ, adr] = weekData[week][selectedDay];
    setText(
      "day-detail",
      fullDays[selectedDay] +
        ": " +
        occ +
        "% de ocupação · " +
        money(adr) +
        " de diária média · " +
        money(occ * adr) +
        " em receita.",
    );
  }
  document.querySelectorAll(".period").forEach((b) =>
    b.addEventListener("click", () => {
      week = Number(b.dataset.week);
      document
        .querySelectorAll(".period")
        .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      renderDashboard();
    }),
  );
  metric.addEventListener("change", renderDashboard);
  renderDashboard();
  const termOutput = document.getElementById("terminal-output"),
    termInput = document.getElementById("terminal-input"),
    termHistory = [];
  let termIndex = 0;
  const terminalReplies = {
    help: 'Comandos: help, sobre, skills, experiencia, projetos, contato, clear.\nDica: use "ir projetos", "ir sobre" ou "ir arcade" para abrir uma seção.',
    sobre:
      "Leonardo da Silva Alves\nEstudante de Ciência da Computação na UNASP. Técnico em TI desde 2022, com experiência em suporte e análise de dados.",
    skills:
      "Desenvolvimento: HTML, CSS, JavaScript, React, TypeScript e C.\nDados: Python, SQL, Excel e relatórios.\nTI: suporte técnico, redes e sistemas.",
    experiencia:
      "Apê Smart Studios\n2025–2026: Assistente de TI e Dados.\n2024–2025: Recepcionista.",
    projetos:
      'MoviesFinder · Controle de impressora Elgin · Movies-Patin · MelhorarDia · Restaurante Gourmet · Portfólio.\nDigite "ir projetos" para conhecer os detalhes.',
    contato:
      'GitHub: github.com/LeonardoSilvaAlves\nLinkedIn: linkedin.com/in/leonardo-da-silva-alves-50450322a\nDigite "ir contato" para abrir os links.',
  };
  function appendLine(text, command = false) {
    const p = document.createElement("p");
    if (command) p.className = "terminal-command";
    p.textContent = text;
    termOutput.append(p);
  }
  function runCommand(input) {
    const raw = input.trim();
    if (!raw) return;
    const command = normalize(raw);
    termHistory.push(raw);
    termIndex = termHistory.length;
    termInput.value = "";
    if (["2022", "leonardo.sys"].includes(command)) {
      appendLine("◆ " + raw);
      return;
    }
    if (command === "clear") {
      termOutput.replaceChildren();
      return;
    }
    appendLine("leo@dev:~$ " + raw, true);
    const sectionMap = {
      inicio: "inicio",
      sobre: "sobre",
      skills: "competencias",
      competencias: "competencias",
      projetos: "projetos",
      arcade: "arcade",
      lab: "laboratorio",
      laboratorio: "laboratorio",
      formacao: "formacao",
      contato: "contato",
    };
    if (Object.prototype.hasOwnProperty.call(terminalReplies, command))
      appendLine(terminalReplies[command]);
    else if (
      command.startsWith("ir ") &&
      Object.prototype.hasOwnProperty.call(sectionMap, command.slice(3))
    ) {
      appendLine("Abrindo seção…");
      document
        .getElementById(sectionMap[command.slice(3)])
        .scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        });
    } else
      appendLine("Comando não encontrado. Digite help para ver as opções.");
    termOutput.scrollTop = termOutput.scrollHeight;
  }
  document.getElementById("terminal-form").addEventListener("submit", (e) => {
    e.preventDefault();
    runCommand(termInput.value);
  });
  document
    .querySelectorAll(".command-chip")
    .forEach((b) =>
      b.addEventListener("click", () => runCommand(b.dataset.command)),
    );
  termInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && termHistory.length) {
      e.preventDefault();
      termIndex = Math.max(0, termIndex - 1);
      termInput.value = termHistory[termIndex];
    } else if (e.key === "ArrowDown" && termHistory.length) {
      e.preventDefault();
      termIndex = Math.min(termHistory.length, termIndex + 1);
      termInput.value =
        termIndex === termHistory.length ? "" : termHistory[termIndex];
    }
  });

  (() => {
    const el = (id) => document.getElementById("arc-" + id),
      board = el("board"),
      log = el("log");
    const names = ["Memória de código", "Plantão de dados", "Rede apagada"],
      badges = ["Cache perfeito", "Olho de analista", "Rede online"];
    const key = "leo-arcade-v1";
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(key)) || {};
    } catch {}
    const medals = new Set(
      names.map((_, i) => i).filter((i) => saved.wins?.includes?.(i)),
    );
    let neon = medals.size === 3 && saved.neon === true,
      current = 0,
      timer;
    function save() {
      try {
        localStorage.setItem(key, JSON.stringify({ wins: [...medals], neon }));
      } catch {}
    }
    function button(parent, label, action) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.onclick = action;
      parent.append(b);
      return b;
    }
    function shuffle(arr) {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }
    names.forEach((name, i) => {
      const b = button(el("list"), "0" + (i + 1) + "  " + name, () =>
        start(i, true),
      );
      b.append(document.createElement("span"));
    });
    function hud() {
      const n = medals.size;
      el("rank").textContent = [
        "Iniciante",
        "Explorador",
        "Especialista",
        "Mestre",
      ][n];
      el("xp").textContent = n * 100 + " / 300 XP";
      el("bar").value = n * 100;
      [...el("list").children].forEach((b, i) => {
        b.setAttribute("aria-pressed", String(i === current));
        b.lastChild.textContent = medals.has(i) ? "✓ 100 XP" : "+100 XP";
      });
      el("loot").textContent =
        n === 3
          ? "Todas as medalhas! Tema Cyberpunk liberado."
          : "Complete as três missões para liberar o tema Cyberpunk.";
      el("badges").textContent = [...medals]
        .map((i) => "◆ " + badges[i])
        .join("  ·  ");
      el("theme").hidden = n !== 3;
      el("theme").textContent = neon
        ? "Voltar às cores originais"
        : "Usar tema Cyberpunk";
      document.documentElement.toggleAttribute("data-neon", neon);
    }
    function finish() {
      const repeat = medals.has(current);
      medals.add(current);
      save();
      hud();
      window.dispatchEvent(
        new CustomEvent("arc-complete", { detail: current }),
      );
      log.textContent =
        (repeat ? "Repetição concluída · " : "+100 XP · Medalha: ") +
        badges[current] +
        (medals.size === 3 ? " · Tema Cyberpunk liberado!" : "");
      [...board.children].forEach((b) => (b.disabled = true));
      el("next").hidden = medals.size === 3;
      (medals.size === 3 ? el("theme") : el("next")).focus({
        preventScroll: true,
      });
    }
    function start(i, move = false) {
      clearTimeout(timer);
      current = i;
      hud();
      board.replaceChildren();
      board.dataset.kind = i;
      log.textContent = "";
      el("next").hidden = true;
      el("name").textContent = names[i];
      const task = el("task");
      if (i === 0) {
        task.textContent =
          "Vire duas cartas por vez e encontre os três pares de tecnologias.";
        let first = null,
          pairs = 0,
          locked = false;
        shuffle(["JS", "CSS", "SQL", "JS", "CSS", "SQL"]).forEach(
          (value, j) => {
            const b = button(board, "?", () => {
              if (locked || b === first || b.disabled) return;
              b.className = "lit";
              b.textContent = value;
              b.setAttribute("aria-label", "Carta " + (j + 1) + " " + value);
              if (!first) {
                first = b;
                return;
              }
              const a = first;
              first = null;
              if (a.textContent === value) {
                a.disabled = b.disabled = true;
                log.textContent = ++pairs + " de 3 pares";
                if (pairs === 3) finish();
              } else {
                locked = true;
                log.textContent = "Cartas diferentes. Tente outro par.";
                timer = setTimeout(() => {
                  for (const card of [a, b]) {
                    card.textContent = "?";
                    card.className = "";
                    card.setAttribute(
                      "aria-label",
                      "Carta " + card.dataset.pos,
                    );
                  }
                  locked = false;
                }, 950);
              }
            });
            b.dataset.pos = j + 1;
            b.setAttribute("aria-label", "Carta " + (j + 1));
          },
        );
      } else if (i === 1) {
        const days = shuffle(
          weekData.flatMap((w, k) =>
            w.map(([rooms, price], d) => ({
              rooms,
              price,
              label: fullDays[d] + " · Semana " + (k + 1),
            })),
          ),
        ).slice(0, 3);
        let turn = 0;
        function round() {
          board.replaceChildren();
          const { rooms, price, label } = days[turn],
            total = rooms * price;
          task.textContent =
            "Rodada " +
            (turn + 1) +
            "/3 · " +
            label +
            ". Foram vendidos " +
            rooms +
            " quartos a " +
            money(price) +
            " cada. Qual foi a receita do dia?";
          shuffle([total, total - price, total + 2 * price]).forEach((v) =>
            button(board, money(v), () => {
              if (v !== total) {
                log.textContent =
                  "Multiplique os quartos vendidos pelo valor da diária. Tente de novo.";
                return;
              }
              if (++turn === 3) finish();
              else {
                log.textContent =
                  "Acertou! " + rooms + " × " + price + " = " + money(total);
                round();
                board.firstChild.focus({ preventScroll: true });
              }
            }),
          );
        }
        round();
      } else {
        task.textContent =
          "Acenda os nove pontos da rede. Cada toque inverte o ponto e seus vizinhos na horizontal e na vertical. Toque de novo para desfazer.";
        const lights = Array(9).fill(true);
        function flip(k) {
          lights.forEach((v, j) => {
            if (
              Math.abs((j % 3) - (k % 3)) +
                Math.abs(Math.floor(j / 3) - Math.floor(k / 3)) <=
              1
            )
              lights[j] = !v;
          });
        }
        function draw() {
          [...board.children].forEach((b, j) => {
            b.textContent = lights[j] ? "●" : "○";
            b.className = lights[j] ? "lit" : "";
            b.setAttribute(
              "aria-label",
              "Ponto " + (j + 1) + (lights[j] ? " aceso" : " apagado"),
            );
          });
          log.textContent =
            lights.filter(Boolean).length + " de 9 pontos acesos";
        }
        lights.forEach((_, j) =>
          button(board, "", () => {
            flip(j);
            draw();
            if (lights.every(Boolean)) finish();
          }),
        );
        [0, 4, 8].forEach(flip);
        draw();
      }
      if (move) {
        el("name").scrollIntoView({ block: "start" });
        board.firstChild.focus({ preventScroll: true });
      }
    }
    el("reset").onclick = () => start(current);
    el("next").onclick = () =>
      start(
        names.findIndex((_, i) => !medals.has(i)),
        true,
      );
    el("theme").onclick = () => {
      neon = !neon;
      save();
      hud();
    };
    start(
      Math.max(
        0,
        names.findIndex((_, i) => !medals.has(i)),
      ),
    );
  })();
  (() => {
    const by = (id) => document.getElementById(id),
      bubble = by("hint"),
      sound = by("sound-switch"),
      bot = by("companion");
    let audio, timer;
    function tone(win = false) {
      if (sound.getAttribute("aria-pressed") !== "true" || !window.AudioContext)
        return;
      try {
        audio ??= new AudioContext();
        if (audio.state === "suspended") audio.resume();
        const osc = audio.createOscillator(),
          gain = audio.createGain(),
          t = audio.currentTime;
        osc.frequency.setValueAtTime(win ? 520 : 340, t);
        osc.frequency.exponentialRampToValueAtTime(win ? 1250 : 440, t + 0.09);
        gain.gain.setValueAtTime(0.035, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
        osc.connect(gain).connect(audio.destination);
        osc.start(t);
        osc.stop(t + 0.14);
      } catch {}
    }
    function say(text) {
      clearTimeout(timer);
      bubble.textContent = text;
      timer = setTimeout(() => (bubble.textContent = ""), 3500);
    }
    sound.onclick = () => {
      const on = sound.getAttribute("aria-pressed") !== "true";
      sound.setAttribute("aria-pressed", String(on));
      say(on ? "Efeitos sonoros ligados" : "Efeitos sonoros desligados");
      if (on) tone();
    };
    const xp = by("arc-xp"),
      read = () => parseInt(xp.textContent) || 0;
    let last = read();
    function update() {
      const n = read();
      if (n > last) tone(true);
      last = n;
    }
    new MutationObserver(update).observe(xp, { childList: true });
    bot.querySelector("a").onpointerenter = () => {
      if (!bubble.textContent)
        say(
          last === 300
            ? "Abra o Arcade para trocar o tema."
            : "Abra o Arcade e ganhe 100 XP por missão.",
        );
    };
    bot.querySelector("a").onfocus = () => say("Ir para o Leo Arcade");
    document.addEventListener("click", (e) => {
      if (
        e.target.closest(
          "#arc-list button,.detail-open,.filter,.theme,#arc-theme",
        )
      )
        tone();
    });
    function colors() {
      const cyber = root.hasAttribute("data-neon");
      theme.title = cyber
        ? "Cyberpunk · Alternar luminosidade"
        : root.dataset.theme === "light"
          ? "Minimal · Usar Developer"
          : "Developer · Usar Minimal";
      document.querySelector('meta[name="theme-color"]').content =
        getComputedStyle(root).getPropertyValue("--bg").trim();
    }
    colors();
    new MutationObserver(colors).observe(root, {
      attributes: true,
      attributeFilter: ["data-theme", "data-neon"],
    });
    const reduce = matchMedia("(prefers-reduced-motion: reduce)"),
      fine = matchMedia("(pointer:fine)"),
      hero = by("inicio"),
      canvas = by("mesh"),
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w,
      h,
      points = [],
      pointer = null,
      frame = 0,
      visible = false,
      prev = 0;
    function resize() {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      const d = Math.min(2, devicePixelRatio);
      canvas.width = w * d;
      canvas.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      points = Array.from({ length: w < 750 ? 23 : 56 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        a: Math.random() * 6.28,
      }));
    }
    function animate(t) {
      frame = requestAnimationFrame(animate);
      if (t - prev < 33) return;
      prev = t;
      ctx.clearRect(0, 0, w, h);
      const color = getComputedStyle(root).getPropertyValue("--accent").trim();
      ctx.strokeStyle = ctx.fillStyle = color;
      const nodes = points.map((p) => [
        p.x + Math.sin(t * 0.00034 + p.a) * 22,
        p.y + Math.cos(t * 0.00025 + p.a) * 19,
      ]);
      if (pointer) {
        nodes.push(pointer);
        const g = ctx.createRadialGradient(...pointer, 0, ...pointer, 220);
        g.addColorStop(0, color);
        g.addColorStop(1, "transparent");
        ctx.fillStyle = g;
        ctx.globalAlpha = 0.14;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = color;
      }
      nodes.forEach(([x, y], i) => {
        ctx.globalAlpha = 0.65;
        ctx.fillRect(x, y, 2, 2);
        for (let j = 0; j < i; j++) {
          const [a, b] = nodes[j],
            distance = Math.hypot(x - a, y - b),
            range = nodes[i] === pointer ? 190 : 132;
          if (distance < range) {
            ctx.globalAlpha = (1 - distance / range) * 0.52;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(a, b);
            ctx.stroke();
          }
        }
      });
    }
    function run() {
      cancelAnimationFrame(frame);
      if (visible && !reduce.matches && !document.hidden)
        frame = requestAnimationFrame(animate);
      else ctx.clearRect(0, 0, w, h);
    }
    new ResizeObserver(resize).observe(hero);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    }).observe(hero);
    reduce.addEventListener("change", run);
    document.addEventListener("visibilitychange", run);
    hero.onpointermove = (e) => {
      if (fine.matches) {
        const r = hero.getBoundingClientRect();
        pointer = [e.clientX - r.left, e.clientY - r.top];
      }
    };
    hero.onpointerleave = () => (pointer = null);
    document
      .querySelectorAll(".skill-card,.project-card,.button")
      .forEach((card) => {
        card.onpointermove = (e) => {
          if (reduce.matches || !fine.matches) return;
          const r = card.getBoundingClientRect(),
            x = (e.clientX - r.left) / r.width - 0.5,
            y = (e.clientY - r.top) / r.height - 0.5;
          for (const [k, v] of Object.entries({
            rx: -y * 7 + "deg",
            ry: x * 7 + "deg",
            tx: x * 8 + "px",
            ty: y * 6 + "px",
          }))
            card.style.setProperty("--" + k, v);
        };
        card.onpointerleave = () =>
          ["rx", "ry", "tx", "ty"].forEach((k) =>
            card.style.removeProperty("--" + k),
          );
      });
  })();
  const photo = document.querySelector(".portrait-frame img");
  photo.addEventListener("error", () => {
    photo.hidden = true;
  });
  if (photo.complete && photo.naturalWidth === 0) photo.hidden = true;
})();
