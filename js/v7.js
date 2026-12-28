window.buildSeven = ({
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
}) => {
  const names = {
    city: L("Expedição Paulista", "Paulista walk"),
    recruit: L("Para recrutadores", "For recruiters"),
    tickets: L("Central de chamados", "Help desk"),
    insights: L("Hotel em dados", "Hotel insights"),
  };
  Object.assign(titles, names);
  const row = (p) => node(p, "div", "", "st-row");
  const jump = (p, k) => btn(p, titles[k], () => open(k));
  const daily = apps.daily;
  apps.daily = (p) => {
    daily(p);
    node(
      p,
      "p",
      L("Dias concluídos", "Days completed") +
        " · " +
        stats.days +
        " / " +
        L(
          "A cada missão, uma nova cor para seu personagem.",
          "Each quest unlocks a new outfit color.",
        ),
    );
    jump(p, "city");
  };
  window.addEventListener("daily-won", () => {
    document.querySelector(".avenue [data-app=daily]").textContent = L(
      "Nova cor na Paulista!",
      "New outfit unlocked!",
    );
  });
  apps.city = (p) => {
    const stops = ["profile", "recruit", "tickets", "insights", "universe"];
    const labels = ["UBS", "RH", "TI", "HOTEL", "GIT"];
    if (en) labels.splice(1, 2, "HR", "IT");
    const bar = row(p),
      scene = node(p, "div", "", "street"),
      road = node(scene, "div", "", "road");
    const walker = node(road, "span", "", "walker");
    walker.setAttribute("aria-hidden", "true");
    walker.innerHTML =
      '<svg viewBox="0 0 12 18"><path fill="#151732" d="M2 0h8v6H2zM1 7h10v7H1z"/><path fill="#f6b481" d="M3 3h6v4H3zM0 9h2v4H0zm10 0h2v4h-2z"/><path fill="#23172a" d="M4 4h1v1H4zm4 0h1v1H8z"/><path fill="currentColor" d="M2 7h8v6H2z"/><g fill="#fff"><rect x="2" y="14" width="3" height="4"/><rect x="7" y="14" width="3" height="4"/></g></svg>';
    const controls = row(p),
      left = btn(controls, "←", () => move(pos - 1)),
      enter = btn(controls, "", () => open(stops[pos])),
      right = btn(controls, "→", () => move(pos + 1));
    left.ariaLabel = L("Anterior", "Previous");
    right.ariaLabel = L("Próximo", "Next");
    enter.className = "prime";
    let pos = 0;
    const blocks = labels.map((label, i) => {
      const b = btn(road, label, () => move(i));
      b.style.height = [53, 74, 64, 88, 58][i] + "%";
      b.ariaLabel = label + " · " + titles[stops[i]];
      return b;
    });
    function move(i) {
      pos = Math.min(4, Math.max(i, 0));
      if (walker.style.left) walker.classList.add("walking");
      walker.ontransitionend = () => walker.classList.remove("walking");
      walker.style.left = 10 + 20 * pos + "%";
      blocks.forEach((b, j) => b.setAttribute("aria-pressed", j === pos));
      enter.textContent = titles[stops[pos]];
      left.disabled = !pos;
      right.disabled = pos === 4;
    }
    p.addEventListener("keydown", (e) => {
      if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        move(pos + (e.key === "ArrowLeft" ? -1 : 1));
      }
    });
    move(0);
    const hour = Number(
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "America/Sao_Paulo",
        hour: "numeric",
        hourCycle: "h23",
      }).format(new Date()),
    );
    function weather(i) {
      scene.dataset.weather = ["clear", "dusk", "rain"][i];
      Array.from(bar.children).forEach((b, j) =>
        b.setAttribute("aria-pressed", i === j),
      );
    }
    [
      L("Céu limpo", "Clear"),
      L("Pôr do sol", "Sunset"),
      L("Chuva", "Rain"),
    ].forEach((s, i) => btn(bar, s, () => weather(i)));
    weather(
      hour >= 17 && hour <= 19 ? 1 : new Date().getDate() % 3 === 0 ? 2 : 0,
    );
    node(
      p,
      "p",
      L(
        "Clima simulado · Toque em um prédio ou use as setas. Entre pelo botão central.",
        "Simulated weather · Tap a building or use arrows. Enter with the middle button.",
      ),
    );
    let color = Math.min(stats.days, Number(read("outfit", stats.days)) || 0);
    const paint = () =>
      (walker.style.color = "hsl(" + ((170 + color * 137) % 360) + " 93% 65%)");
    paint();
    const b = btn(
      p,
      L("Trocar roupa", "Change outfit") + " · " + (stats.days + 1),
      () => {
        color = (color + 1) % (stats.days + 1);
        save("outfit", color);
        paint();
      },
    );
    b.disabled = !stats.days;
    jump(p, "daily");
  };
  apps.recruit = (p) => {
    node(p, "h2", "Leonardo da Silva Alves");
    const bar = row(p),
      card = node(p, "div", "", "brief");
    const roles = [
      [
        "TI / IT",
        L(
          "Do atendimento na UBS Arrastão, pelo Hospital Israelita Albert Einstein, ao suporte na Apê Smart Studios, trabalhei com usuários, cadastros e sistemas. Na hotelaria, também dei suporte a roteadores, VLANs e Softpark.",
          "I assisted patients and updated records at UBS Arrastão through Hospital Israelita Albert Einstein. At Apê Smart Studios I supported users, routers, VLANs and Softpark.",
        ),
        "tickets",
      ],
      [
        L("Dados", "Data"),
        L(
          "Na Apê Smart Studios, preparei relatórios de ocupação, diária média e receita mensal em Excel. Explore esses indicadores em uma simulação com 100 quartos.",
          "At Apê Smart Studios I prepared Excel reports on occupancy, room rates and monthly revenue. Explore these metrics for a simulated 100-room hotel.",
        ),
        "insights",
      ],
      [
        "Dev",
        L(
          "Na faculdade, trabalhei em equipe na integração de um programa em C com a DLL de uma impressora Elgin. No Movies-Patin, usei React e Vite para consultar a API do TMDb.",
          "I worked on a team integrating a C program with an Elgin printer DLL at university. I used React and Vite with the TMDb API in Movies-Patin.",
        ),
        "universe",
      ],
    ];
    roles.forEach(([title, text, key], i) =>
      btn(bar, title, () => {
        card.replaceChildren();
        Array.from(bar.children).forEach((b, j) =>
          b.setAttribute("aria-pressed", i === j),
        );
        node(card, "p", text);
        jump(card, key);
      }),
    );
    bar.firstChild.click();
    const a = node(p, "a", L("Baixar currículo em PDF", "Download résumé PDF"));
    a.href = en ? "Leonardo-CV-EN.pdf" : "Leonardo-CV.pdf";
    a.download = "";
  };
  apps.tickets = (p) => {
    const list = en
      ? [
          [
            "Reception is offline. Other desks work.",
            "Check this workstation’s cable and network status",
            "Restart the hotel router",
            "Isolate the affected device before interrupting other desks.",
          ],
          [
            "The printer stopped after changing USB ports.",
            "Replace the printer",
            "Check the selected port and print a test page",
            "A different port may change the device mapping.",
          ],
          [
            "The monthly revenue total doubled after an import.",
            "Check duplicate booking IDs in a copy",
            "Delete half the rows",
            "Compare source IDs before changing the report.",
          ],
        ]
      : [
          [
            "Só a recepção ficou sem rede. Os outros setores estão online.",
            "Verificar cabo e conexão do computador",
            "Reiniciar o roteador do hotel",
            "Isole a falha antes de interromper o trabalho dos outros setores.",
          ],
          [
            "A impressora parou após uma troca de porta USB.",
            "Substituir a impressora",
            "Conferir a porta selecionada e imprimir um teste",
            "A troca pode ter alterado a porta associada à impressora.",
          ],
          [
            "A receita dobrou após a importação da planilha.",
            "Conferir IDs de reserva duplicados em uma cópia",
            "Excluir metade das linhas",
            "Compare os IDs com a origem antes de alterar o relatório.",
          ],
        ];
    let i = 0,
      score = 0;
    function draw() {
      p.replaceChildren();
      if (i === list.length) {
        node(
          p,
          "h2",
          L("Resolvidos de primeira", "First try") + " · " + score + "/3",
        );
        btn(p, L("Tentar de novo", "Retry"), () => {
          i = score = 0;
          draw();
        });
        return;
      }
      const [q, a, b, h] = list[i];
      node(p, "small", "TICKET / 0" + (i + 1));
      node(p, "h2", q);
      const bar = row(p),
        msg = node(p, "p");
      msg.role = "status";
      let fresh = true;
      [a, b].forEach((label, j) =>
        btn(bar, label, (e) => {
          if (j !== i % 2) {
            fresh = false;
            e.currentTarget.disabled = true;
            msg.textContent = L("Tente outra abordagem. ", "Try again. ") + h;
            return;
          }
          score += Number(fresh);
          bar.replaceChildren();
          msg.textContent = "✓ " + h;
          btn(p, L("Continuar", "Continue"), () => {
            i++;
            draw();
          });
        }),
      );
    }
    draw();
  };
  apps.insights = (p) => {
    node(
      p,
      "p",
      L(
        "Simulação · 100 quartos · Escolha uma semana e ajuste o desconto. A ocupação permanece fixa.",
        "Simulation · 100 rooms · Pick a week and adjust the discount. Occupancy stays fixed.",
      ),
    );
    const bar = row(p),
      label = node(p, "label"),
      value = node(label, "span"),
      slider = node(label, "input"),
      chart = node(p, "div", "", "weekplot"),
      out = node(p, "div", "", "brief");
    slider.type = "range";
    slider.max = 30;
    slider.value = 0;
    let week = 1;
    function draw() {
      value.textContent = L("Desconto ", "Discount ") + slider.value + "% ";
      const days = data.filter((x) => x.week === week),
        factor = 1 - slider.value / 100;
      const sold = days.reduce((s, x) => s + x.n, 0),
        total = days.reduce((s, x) => s + x.total, 0);
      chart.replaceChildren();
      out.replaceChildren();
      Array.from(bar.children).forEach((b, i) =>
        b.setAttribute("aria-pressed", week === i + 1),
      );
      const detail = node(out, "p");
      detail.role = "status";
      days.forEach((x, i) => {
        const b = btn(
          chart,
          (en ? "MTWTFSS" : "STQQSSD")[i],
          () =>
            (detail.textContent =
              L("Dia ", "Day ") +
              (i + 1) +
              " · " +
              x.n +
              "% · " +
              currency(x.total * factor)),
        );
        b.style.height =
          20 +
          (80 * x.total * factor) / Math.max(...days.map((d) => d.total)) +
          "%";
        b.ariaLabel = L("Dia ", "Day ") + (i + 1);
      });
      chart.firstChild.click();
      node(out, "strong", L("Receita ", "Revenue ") + currency(total * factor));
      node(
        out,
        "p",
        L("Ocupação ", "Occupancy ") +
          (sold / 7).toFixed(1) +
          "% · ADR " +
          currency((total * factor) / sold) +
          " · RevPAR " +
          currency((total * factor) / 700),
      );
      node(
        out,
        "small",
        L("Receita perdida com o desconto ", "Revenue lost to discount ") +
          currency(total * (1 - factor)),
      );
    }
    [...new Set(data.map((x) => x.week))].forEach((w) =>
      btn(bar, L("Semana ", "Week ") + w, () => {
        week = w;
        draw();
      }),
    );
    slider.oninput = draw;
    draw();
  };
  return Object.keys(names);
};
