/* ==========================================================================
 * main.js — renderização a partir de js/data.js + interações acessíveis.
 *
 * - Nenhuma chamada de rede: o conteúdo vem de data.js (local). Se a API do
 *   GitHub estiver indisponível, o site continua funcionando (brief, item 8).
 * - Sem JavaScript, o <noscript> do index.html mostra nome e link do GitHub.
 * - Respeito a prefers-reduced-motion: sem animações nem rolagem suave.
 * ========================================================================== */

(function () {
  "use strict";

  const data = window.SITE_DATA || (typeof SITE_DATA !== "undefined" ? SITE_DATA : null);
  if (!data) {
    console.error("SITE_DATA não encontrado. Verifique se js/data.js foi carregado antes de js/main.js.");
    return;
  }

  const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Utilitários de criação de elementos (sem innerHTML) -------- */

  function el(tag, opcoes = {}, filhos = []) {
    const node = document.createElement(tag);
    if (opcoes.classe) node.className = opcoes.classe;
    if (opcoes.texto !== undefined) node.textContent = opcoes.texto;
    if (opcoes.atributos) {
      for (const [chave, valor] of Object.entries(opcoes.atributos)) {
        node.setAttribute(chave, valor);
      }
    }
    for (const filho of filhos) node.appendChild(filho);
    return node;
  }

  function linkExterno(url, rotulo, classe) {
    return el("a", {
      classe,
      texto: rotulo,
      atributos: { href: url, target: "_blank", rel: "noopener noreferrer" }
    });
  }

  // Selo visual para dados ainda não validados (fase 1).
  function seloProvisorio() {
    return el("span", { classe: "selo-provisorio", texto: "provisório" });
  }

  function preencherTexto(id, texto) {
    const node = document.getElementById(id);
    if (node && texto) node.textContent = texto;
  }

  /* ------------------------------ Renderização --------------------------- */

  function renderizar() {
    document.title = `${data.meta.nome} — Portfólio`;

    // Aviso de versão preliminar (some quando meta.provisorio = false).
    const aviso = document.getElementById("aviso-fase");
    if (aviso) aviso.hidden = !data.meta.provisorio;

    renderizarApresentacao();
    renderizarSobre();
    renderizarCompetencias();
    renderizarProjetos();
    renderizarContato();
    renderizarRodape();
  }

  function renderizarApresentacao() {
    const ap = data.apresentacao;
    preencherTexto("apresentacao-saudacao", ap.saudacao);
    preencherTexto("titulo-apresentacao", data.meta.nome);

    const titulo = document.getElementById("apresentacao-titulo");
    if (titulo) {
      titulo.textContent = ap.titulo;
      if (ap.provisorio && data.meta.provisorio) titulo.appendChild(seloProvisorio());
    }
    preencherTexto("apresentacao-resumo", ap.resumo);

    const acoes = document.getElementById("apresentacao-acoes");
    if (acoes) {
      acoes.append(
        linkExterno(data.meta.githubUrl, "Ver GitHub", "botao botao--primario"),
        el("a", {
          classe: "botao botao--secundario",
          texto: "Ver projetos",
          atributos: { href: "#projetos" }
        })
      );
    }
  }

  function renderizarSobre() {
    const container = document.getElementById("sobre-texto");
    if (!container) return;
    for (const paragrafo of data.sobre.paragrafos) {
      container.appendChild(el("p", { texto: paragrafo }));
    }
  }

  function renderizarCompetencias() {
    preencherTexto("competencias-descricao", data.competencias.descricao);
    const lista = document.getElementById("competencias-lista");
    if (!lista) return;
    for (const item of data.competencias.itens) {
      lista.appendChild(
        el("li", { classe: "competencia-card" }, [
          el("h3", { classe: "competencia-card__nome", texto: item.nome }),
          el("p", { classe: "competencia-card__detalhe", texto: item.detalhe })
        ])
      );
    }
  }

  function renderizarProjetos() {
    preencherTexto("projetos-descricao", data.projetos.descricao);
    const lista = document.getElementById("projetos-lista");
    if (lista) {
      for (const projeto of data.projetos.itens) {
        const tecnologias = el(
          "ul",
          { classe: "projeto-card__tecnologias", atributos: { "aria-label": "Tecnologias" } },
          projeto.tecnologias.map((tec) =>
            el("li", { classe: "projeto-card__tag", texto: tec })
          )
        );
        lista.appendChild(
          el("li", { classe: "projeto-card" }, [
            el("h3", { classe: "projeto-card__nome", texto: projeto.nome }),
            el("p", { classe: "projeto-card__descricao", texto: projeto.descricao }),
            tecnologias,
            linkExterno(projeto.url, projeto.urlRotulo || "Ver repositório", "projeto-card__link")
          ])
        );
      }
    }

    const mais = document.getElementById("projetos-mais");
    if (mais) {
      mais.append(
        document.createTextNode("Todos os repositórios públicos estão em "),
        linkExterno(data.meta.githubUrl, data.meta.githubRotulo, "link-texto"),
        document.createTextNode(".")
      );
    }
  }

  function renderizarContato() {
    preencherTexto("contato-texto", data.contato.texto);
    const acoes = document.getElementById("contato-acoes");
    if (!acoes) return;
    acoes.appendChild(
      linkExterno(data.meta.githubUrl, "Abrir perfil no GitHub", "botao botao--primario")
    );
    if (data.contato.email) {
      acoes.appendChild(
        el("a", {
          classe: "botao botao--secundario",
          texto: "Enviar e-mail",
          atributos: { href: `mailto:${data.contato.email}` }
        })
      );
    }
  }

  function renderizarRodape() {
    const rodape = document.getElementById("rodape-texto");
    if (!rodape) return;
    rodape.textContent = `© ${new Date().getFullYear()} ${data.rodape.texto}`;
  }

  /* ------------------------- Menu móvel acessível ------------------------ */

  function configurarMenu() {
    const botao = document.getElementById("menu-toggle");
    const nav = document.getElementById("menu-navegacao");
    if (!botao || !nav) return;

    function definirAberto(aberto) {
      botao.setAttribute("aria-expanded", String(aberto));
      botao.setAttribute("aria-label", aberto ? "Fechar menu de navegação" : "Abrir menu de navegação");
      nav.classList.toggle("navegacao--aberta", aberto);
      document.body.classList.toggle("menu-aberto", aberto);
    }

    botao.addEventListener("click", () => {
      definirAberto(botao.getAttribute("aria-expanded") !== "true");
    });

    // Fecha ao escolher um item, ao pressionar Escape ou ao clicar fora.
    nav.addEventListener("click", (evento) => {
      if (evento.target.closest("a")) definirAberto(false);
    });

    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape" && botao.getAttribute("aria-expanded") === "true") {
        definirAberto(false);
        botao.focus();
      }
    });

    document.addEventListener("click", (evento) => {
      if (
        botao.getAttribute("aria-expanded") === "true" &&
        !nav.contains(evento.target) &&
        !botao.contains(evento.target)
      ) {
        definirAberto(false);
      }
    });

    // Ao voltar para desktop, garante estado fechado consistente.
    window.matchMedia("(min-width: 48rem)").addEventListener("change", (evento) => {
      if (evento.matches) definirAberto(false);
    });
  }

  /* --------------------- Destaque da seção ativa na nav ------------------ */

  function configurarNavegacaoAtiva() {
    const links = Array.from(document.querySelectorAll(".navegacao__link"));
    const secoes = links
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);
    if (!("IntersectionObserver" in window) || secoes.length === 0) return;

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          const idAtivo = `#${entrada.target.id}`;
          for (const link of links) {
            const ativo = link.getAttribute("href") === idAtivo;
            link.classList.toggle("navegacao__link--ativo", ativo);
            if (ativo) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    secoes.forEach((secao) => observador.observe(secao));
  }

  /* ------------------ Rolagem suave respeitando o usuário ---------------- */

  function configurarRolagem() {
    document.addEventListener("click", (evento) => {
      // Verificado a cada clique: se o usuário prefere movimento reduzido,
      // mantém o salto instantâneo padrão do navegador.
      if (reduzMovimento.matches) return;
      const link = evento.target.closest('a[href^="#"]');
      if (!link) return;
      const alvo = document.querySelector(link.getAttribute("href"));
      if (!alvo) return;
      evento.preventDefault();
      alvo.scrollIntoView({ behavior: "smooth", block: "start" });
      // Move o foco para a seção, mantendo a navegação por teclado coerente.
      alvo.setAttribute("tabindex", "-1");
      alvo.focus({ preventScroll: true });
    });
  }

  /* ---------------------- Animação de entrada das seções ----------------- */

  function configurarEntradaSecoes() {
    // Com movimento reduzido ou sem IntersectionObserver, as seções ficam
    // sempre visíveis: aparecem instantaneamente, sem ocultação nem animação.
    if (reduzMovimento.matches || !("IntersectionObserver" in window)) {
      return;
    }
    document.documentElement.classList.add("animar-entrada");

    const secoes = document.querySelectorAll(".secao");
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("secao--visivel");
            observador.unobserve(entrada.target);
          }
        }
      },
      { threshold: 0.12 }
    );

    for (const secao of secoes) {
      secao.classList.add("secao--entrar");
      observador.observe(secao);
    }

    // Se a preferência mudar após o carregamento, garante visibilidade imediata
    // com movimento reduzido e desabilita a animação.
    reduzMovimento.addEventListener("change", () => {
      if (reduzMovimento.matches) {
        document.documentElement.classList.remove("animar-entrada");
        for (const secao of secoes) {
          secao.classList.add("secao--visivel");
          secao.classList.remove("secao--entrar");
          observador.unobserve(secao);
        }
      }
    });
  }

  /* ---------------------- Botão flutuante "voltar ao topo" --------------- */

  function configurarBotaoTopo() {
    const botao = el("button", {
      classe: "botao-topo",
      texto: "↑",
      atributos: {
        type: "button",
        "aria-label": "Voltar ao topo da página",
      },
    });
    document.body.appendChild(botao);

    const atualizarVisibilidade = () => {
      botao.classList.toggle("botao-topo--visivel", window.scrollY > 400);
    };
    atualizarVisibilidade();
    window.addEventListener("scroll", atualizarVisibilidade, { passive: true });

    botao.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: reduzMovimento.matches ? "auto" : "smooth",
      });
      // Devolve o foco ao conteúdo principal (leitores de tela).
      const principal = document.getElementById("conteudo");
      if (principal) {
        principal.setAttribute("tabindex", "-1");
        principal.focus({ preventScroll: true });
      }
    });
  }

  /* --------------------------------- Init -------------------------------- */

  renderizar();
  configurarMenu();
  configurarNavegacaoAtiva();
  configurarEntradaSecoes();
  configurarRolagem();
  configurarBotaoTopo();
})();
