# Portfólio — Leonardo Silva Alves

Site estático de portfólio profissional, em português (pt-BR), construído com
HTML, CSS e JavaScript puros. **Sem backend, sem build, sem dependências
externas em runtime, sem rastreadores.**

> **Status: fase 2 (conteúdo validado) + inovações visuais.** Todo o conteúdo
> dos textos, competências e projetos vem do `conteudo.md` e da `pesquisa.md`,
> e está centralizado em `js/data.js` (`meta.provisorio = false`). Apresenta
> foto real do titular, animações de entrada ao rolar, hover nos cards de
> projetos e botão "voltar ao topo".

## Como visualizar

Não há etapa de instalação nem de build.

1. Abra `index.html` diretamente no navegador (duplo clique), **ou**
2. Sirva a pasta com um servidor estático qualquer, por exemplo:

   ```bash
   cd projetos/portfolio
   python -m http.server 8000
   # depois acesse http://localhost:8000
   ```

## Estrutura de arquivos

```
projetos/portfolio/
├── index.html      # Estrutura semântica: apresentação, sobre, competências,
│                   # projetos, contato/GitHub + fallback <noscript>
├── css/
│   └── style.css   # Design responsivo, tema claro/escuro automático,
│                   # foco visível, contraste AA, prefers-reduced-motion,
│                   # animações de entrada, hover nos cards e botão topo
├── img/
│   └── leonardo-silva-alves.jpg  # Foto real do titular (substitui o avatar
│                                 # inicial decorativo da fase 1)
├── js/
│   ├── data.js     # FONTE ÚNICA DE CONTEÚDO (validado na fase 2;
│   │               # meta.provisorio = false).
│   └── main.js     # Renderização a partir de data.js, menu móvel
│                   # acessível, seção ativa na navegação, rolagem suave,
│                   # animação de entrada das seções e botão "voltar ao topo"
└── README.md
```

## Seções

- **Início / apresentação:** nome, título profissional, resumo, **foto real do
  titular** e chamadas para GitHub e projetos. (Antes da fase 2, a foto era uma
  inicial decorativa; agora usa `img/leonardo-silva-alves.jpg` com texto
  alternativo descritivo.)
- **Sobre:** parágrafos provisórios; biografia real entra na fase 2.
- **Competências:** grade de cards provisórios; na fase 2, somente itens com
  evidência nos repositórios públicos.
- **Projetos em destaque:** cards provisórios; na fase 2, projetos reais com
  descrição, tecnologias e links verificados para os repositórios.
- **Contato:** chamada para o GitHub. E-mail **intencionalmente ausente** —
  só será incluído se estiver publicamente disponível e verificado.

## Substituição do conteúdo na fase 2

1. Editar apenas `js/data.js`, mantendo a mesma estrutura de campos.
2. Usar os dados de `tarefas/portfolio-leonardo-20261218/pesquisa.md`
   (fatos/fontes) e `tarefas/portfolio-leonardo-20261218/conteudo.md`
   (textos editoriais).
3. Após validar todo o conteúdo, definir `meta.provisorio = false` — isso
   remove o aviso de versão preliminar e o selo "provisório".
4. Preencher `contato.email` somente se o endereço for público e verificado.

## Fontes

- Nome e URL do GitHub: brief da tarefa
  (`tarefas/portfolio-leonardo-20261218/brief.md`), com fonte principal
  <https://github.com/LeonardoSilvaAlves>.
- Demais conteúdos: **placeholders de estrutura**, aguardando a pesquisa
  factual (Pedro) e o texto editorial (Maria).

## Acessibilidade

- HTML semântico (`header`, `nav`, `main`, `section`, `footer`) com regiões
  rotuladas e link "Pular para o conteúdo principal".
- Navegação completa por teclado, foco visível (`:focus-visible`), menu móvel
  com `aria-expanded`/`aria-controls`, fechamento por `Escape` e retorno de
  foco ao botão.
- Seção ativa indicada na navegação com `aria-current`.
- Contraste adequado nos temas claro e escuro (texto e botões ≥ 4,5:1).
- `prefers-reduced-motion`: desativa rolagem suave, transições e animações.
- Sem imagens externas; o avatar é decorativo (`aria-hidden`) com a inicial
  do nome.

## Funcionamento offline / sem API

O conteúdo é renderizado a partir de `js/data.js`, um arquivo local. **Nenhuma
chamada à API do GitHub ou a qualquer serviço externo é feita em runtime**, de
modo que o site funciona offline e permanece íntegro se a API do GitHub
estiver indisponível (critério de aceite 8). Sem JavaScript, o `<noscript>`
exibe nome e link do GitHub.

## Limitações conhecidas (fase 1)

- Conteúdo provisório em todas as seções, exceto nome e URL do GitHub.
- Sem conteúdo real de projetos ou competências até a entrega da pesquisa.
- O conteúdo principal depende de JavaScript para ser renderizado (há
  fallback mínimo em `<noscript>`).
- Revisão independente (Roberto) e veredito em `revisao.md` ocorrem após a
  integração da fase 2.
- Não publicado: nenhum deploy ou repositório remoto foi criado.
