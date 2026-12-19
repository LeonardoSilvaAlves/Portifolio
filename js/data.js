/* ==========================================================================
 * data.js — FONTE ÚNICA DE CONTEÚDO DO PORTFÓLIO (FASE 2 — CONTEÚDO VALIDADO)
 * --------------------------------------------------------------------------
 * Todos os dados abaixo foram transcritos do arquivo editorial
 *   tarefas/portfolio-leonardo-20261218/conteudo.md (Maria, 2026-12-18)
 * e dos fatos verificados em
 *   tarefas/portfolio-leonardo-20261218/pesquisa.md (Pedro, 2026-12-18)
 * e do brief em
 *   tarefas/portfolio-leonardo-20261218/brief.md (Gerente, 2026-12-18).
 *
 * Conteúdo está validado. meta.provisorio = false.
 *
 * Estrutura mantida idêntica à usada por js/main.js:
 *   - renderizarApresentacao(): meta.nome, apresentacao.{saudacao,titulo,resumo}
 *   - renderizarSobre(): sobre.paragrafos[]
 *   - renderizarCompetencias(): competencias.descricao, competencias.itens[{nome,detalhe}]
 *   - renderizarProjetos(): projetos.descricao, projetos.itens[{nome,descricao,tecnologias[],url,urlRotulo}]
 *   - renderizarContato(): contato.texto, contato.email (null = sem botão de e-mail)
 *   - renderizarRodape(): rodape.texto
 *
 * Regras do brief respeitadas:
 *   - Nenhuma informação inventada além do conteudo.md e brief.md.
 *   - E-mail ausente (null): não há e-mail público verificado.
 *   - Nenhuma chamada à API do GitHub; conteúdo estático e local.
 * ========================================================================== */

const SITE_DATA = {
  meta: {
    nome: "Leonardo Silva Alves",
    githubUrl: "https://github.com/LeonardoSilvaAlves",
    githubRotulo: "github.com/LeonardoSilvaAlves",
    provisorio: false
  },

  apresentacao: {
    saudacao: "Olá, eu sou",
    titulo: "Leonardo Silva Alves — Desenvolvedor front-end e estudante de Ciência da Computação",
    resumo: "Leonardo Silva Alves tem 22 anos e é estudante de Ciência da Computação pela UNASP. Técnico em TI desde 2022, acumula experiências em administração, atendimento, suporte e análise de dados. Trabalhou na Apê Smart Studios como recepcionista e, posteriormente, como Assistente de TI e Dados. Possui conhecimentos em Excel avançado, Python, SQL e C, além de cursos de Big Data e Information Security pelo Hospital Israelita Albert Einstein e de Segurança em TI pela Fundação Bradesco.\n\nNo GitHub público, Leonardo se autodescreve como desenvolvedor front-end e mantém 24 repositórios públicos, com projetos em HTML, CSS, JavaScript, TypeScript e C, incluindo consumo de APIs externas. Acesse o perfil github.com/LeonardoSilvaAlves para acompanhar o trabalho e entrar em contato pelo LinkedIn.",
    provisorio: false
  },

  sobre: {
    paragrafos: [
      "Leonardo Silva Alves, 22 anos, iniciou sua carreira na área de tecnologia como Técnico em TI em 2022. Trabalhou na Apê Smart Studios, primeiro como recepcionista e depois como Assistente de TI e Dados, atuando em suporte e análise de dados. Anteriormente, acumula experiências em administração e atendimento.",
      "É estudante de Ciência da Computação pela UNASP. Possui conhecimentos em Excel avançado, Python, SQL e C. Concluiu cursos de Big Data e Information Security pelo Hospital Israelita Albert Einstein e o curso de Segurança em TI pela Fundação Bradesco.",
      "No GitHub público (github.com/LeonardoSilvaAlves), Leonardo mantém 24 repositórios públicos e se autodescreve como desenvolvedor front-end. Dentre eles, destacam-se projetos de consumo de API de filmes (TMDb), um portfólio de desenvolvedor, projetos de treinamento em HTML, CSS e JavaScript e um repositório em C. O conteúdo dos projetos não foi executado nesta redação; as tecnologias listadas são aquelas reportadas pelo próprio GitHub.",
      "Busca crescer na área de tecnologia, unindo a experiência em atendimento e suporte com o desenvolvimento front-end e a análise de dados, com foco em aprender, entregar e colaborar em projetos reais."
    ],
    provisorio: false
  },

  competencias: {
    descricao: "A seguir, competências e tecnologias com base em evidências públicas do perfil do GitHub e no briefing pessoal de Leonardo. Cada item indica a fonte da evidência. A presença de uma tecnologia em um repositório público não é, por si só, comprovação de domínio profissional; trata-se de indicação de uso ou estudo, nos termos da pesquisa de Pedro.",
    itens: [
      {
        nome: "Desenvolvimento front-end",
        detalhe: "Autodeclaração do próprio perfil do GitHub (\"Sou um desenvolvedor front-end\"). Evidenciada por repositórios públicos em HTML, CSS e JavaScript (Portifolio, MoviesFinder, Movies-Patin, restauranteTeste-). É uma declaração do titular, não uma competência verificada independentemente."
      },
      {
        nome: "HTML, CSS e JavaScript",
        detalhe: "Linguagens reportadas pelo GitHub nos repositórios públicos Portifolio (HTML), MoviesFinder (JavaScript), Movies-Patin (JavaScript) e restauranteTeste- (CSS). Trata-se de indicação de uso nos projetos, não de nível profissional afirmado."
      },
      {
        nome: "TypeScript",
        detalhe: "Linguagem reportada pelo GitHub no repositório público MelhorarDia. Indicação de uso da linguagem, sem afirmação de nível profissional."
      },
      {
        nome: "Consumo de API externa (API do TMDb)",
        detalhe: "Mencionado nas descrições públicas dos repositórios MoviesFinder e Movies-Patin, que utilizam a API do The Movie Database (TMDb). Integração com serviço externo não verificada em execução."
      },
      {
        nome: "Programação em C",
        detalhe: "Linguagem reportada pelo GitHub no repositório público TrabalhoNotaFiscal. Indicação de uso, sem afirmação de escopo ou funcionamento verificado."
      },
      {
        nome: "Excel avançado, Python, SQL e C",
        detalhe: "Tecnologias citadas no briefing pessoal de Leonardo. Excel avançado, Python, SQL e C são conhecimentos declarados pelo titular, sem comprovação técnica independente nesta redação."
      },
      {
        nome: "Suporte e análise de dados",
        detalhe: "Experiências declaradas por Leonardo no briefing pessoal (atuação como Assistente de TI e Dados na Apê Smart Studios e experiências em administração, atendimento, suporte e análise de dados). Declarações do titular, sem métricas de resultado."
      },
      {
        nome: "Segurança em TI e Information Security",
        detalhe: "Cursos declarados por Leonardo — Segurança em TI pela Fundação Bradesco e Information Security pelo Hospital Israelita Albert Einstein, além de curso de Big Data pela mesma instituição. Declarações de formação, sem certificados verificados nesta redação."
      }
    ],
    provisorio: false
  },

  projetos: {
    descricao: "Seleção de seis repositórios públicos do perfil LeonardoSilvaAlves, com base na pesquisa de Pedro. Nome, descrição, tecnologias e URLs são reportados pelo próprio GitHub. O conteúdo dos repositórios não foi executado nesta redação; estrelas, forks e tamanho não indicam qualidade nem funcionamento.",
    itens: [
      {
        nome: "Portifolio",
        descricao: "Portfólio de Leonardo da Silva Alves, estudante de Ciência da Computação. Apresenta projetos e habilidades em programação (HTML, CSS, JavaScript, Python, SQL) e gestão administrativa, com canais de contato pelo LinkedIn e GitHub. Descrição do proprietário do repositório.",
        tecnologias: ["HTML (reportada pelo GitHub)"],
        url: "https://github.com/LeonardoSilvaAlves/Portifolio",
        urlRotulo: "Ver repositório Portifolio"
      },
      {
        nome: "MelhorarDia",
        descricao: "Repositório público mais recente com TypeScript no perfil, representando atividade mais atual (dezembro de 2025). Sem descrição nem README verificados na pesquisa; não é possível afirmar o propósito, escopo, dependências ou funcionamento.",
        tecnologias: ["TypeScript (reportada pelo GitHub)"],
        url: "https://github.com/LeonardoSilvaAlves/MelhorarDia",
        urlRotulo: "Ver repositório MelhorarDia"
      },
      {
        nome: "MoviesFinder",
        descricao: "Aplicação web que permite buscar e visualizar informações sobre filmes, inspirada no design da Netflix. Utiliza a API do The Movie Database (TMDb) para buscar filmes populares e exibir detalhes como sinopse, nota e data de lançamento. Descrição do proprietário do repositório.",
        tecnologias: ["JavaScript (reportada pelo GitHub)", "consumo de API TMDb (mencionado na descrição)"],
        url: "https://github.com/LeonardoSilvaAlves/MoviesFinder",
        urlRotulo: "Ver repositório MoviesFinder"
      },
      {
        nome: "Movies-Patin",
        descricao: "Projeto em React+Vite que consome a API do TMDb. Na página inicial exibe os filmes mais bem avaliados e seu rating; clicando em detalhes abre uma descrição do filme; na busca exibe os filmes buscados. Descrição do proprietário do repositório. Projeto de 2022 sem atualizações reportadas desde então.",
        tecnologias: ["JavaScript (reportada pelo GitHub)", "React + Vite (mencionados na descrição)", "consumo de API TMDb (mencionado na descrição)"],
        url: "https://github.com/LeonardoSilvaAlves/Movies-Patin",
        urlRotulo: "Ver repositório Movies-Patin"
      },
      {
        nome: "restauranteTeste-",
        descricao: "Projeto de treinamento em HTML, CSS e JavaScript, com a intenção de \"não enferrujar\" nas tecnologias front-end. Descrição do proprietário do repositório. Indica treinamento, não produto concluído.",
        tecnologias: ["CSS (reportada pelo GitHub)", "HTML e JavaScript mencionados na descrição do proprietário"],
        url: "https://github.com/LeonardoSilvaAlves/restauranteTeste-",
        urlRotulo: "Ver repositório restauranteTeste-"
      },
      {
        nome: "TrabalhoNotaFiscal",
        descricao: "Repositório com o push mais recente observado no perfil (25/11/2026) e o único dos selecionados em C. Sem descrição nem README verificados na pesquisa; não se afirma escopo, entrada/saída ou funcionamento.",
        tecnologias: ["C (reportada pelo GitHub)"],
        url: "https://github.com/LeonardoSilvaAlves/TrabalhoNotaFiscal",
        urlRotulo: "Ver repositório TrabalhoNotaFiscal"
      }
    ],
    provisorio: false
  },

  contato: {
    texto: "Para conhecer o trabalho de Leonardo ou iniciar uma conversa, acesse o perfil público no GitHub ou o LinkedIn. O perfil do GitHub não informa e-mail público; o único canal de contato externo verificado é o LinkedIn, disponível no campo blog do perfil.",
    email: null,
    provisorio: false
  },

  rodape: {
    texto: "Leonardo Silva Alves — portfólio estático, sem rastreadores e sem dependências externas. Todo o conteúdo é proveniente de fontes públicas verificadas."
  }
};
