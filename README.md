# Leonardo Silva Alves

**Desenvolvimento • Análise de dados • Suporte de TI**

Sou Leonardo da Silva Alves, estudante de Ciência da Computação no UNASP, em São Paulo. Neste portfólio, reúno meus projetos acadêmicos e pessoais, minha formação e minha experiência com suporte de TI e análise de dados em hotelaria.

[**Acessar o portfólio**](https://leonardosilvaalves.github.io/Portifolio/) · [LinkedIn](https://www.linkedin.com/in/leonardo-da-silva-alves-50450322a/) · [GitHub](https://github.com/LeonardoSilvaAlves)

[Perfil em 30 segundos](https://leonardosilvaalves.github.io/Portifolio/?app=profile) · [English](en.html) · [Currículo](Leonardo-CV.pdf) · [Résumé](Leonardo-CV-EN.pdf)

## V7 · Experiência e simulações

De janeiro a dezembro de 2023, fui Jovem Aprendiz em Administração e Controle de Fluxo no Hospital Israelita Albert Einstein, na UBS Arrastão. Orientei usuários e atualizei cadastros nos sistemas da unidade.

[Explorar Paulista](https://leonardosilvaalves.github.io/Portifolio/?app=city) · [Para recrutadores](https://leonardosilvaalves.github.io/Portifolio/?app=recruit) · [Chamados de TI](https://leonardosilvaalves.github.io/Portifolio/?app=tickets) · [Hotel em dados](https://leonardosilvaalves.github.io/Portifolio/?app=insights)

O passeio usa clima simulado. Cada missão diária concluída libera uma cor para o personagem. Os chamados e os dados do hotel são fictícios.

## V6 · Avenida Paulista em pixel art

[Dia](https://leonardosilvaalves.github.io/Portifolio/?theme=light) · [Noite](https://leonardosilvaalves.github.io/Portifolio/?theme=dark)

- [Hotel Manager · 30 dias de gestão](https://leonardosilvaalves.github.io/Portifolio/?app=hotel)
- [Cyber Arena · desafios de programação](https://leonardosilvaalves.github.io/Portifolio/?app=arena)
- [Montagem de PC em 3D](https://leonardosilvaalves.github.io/Portifolio/?app=builder)
- [Conexões de rede](https://leonardosilvaalves.github.io/Portifolio/?app=wires)
- [Editor HTML, CSS e JavaScript](https://leonardosilvaalves.github.io/Portifolio/?app=code)
- [Mapa de projetos](https://leonardosilvaalves.github.io/Portifolio/?app=universe)
- [Simulador de entrevista](https://leonardosilvaalves.github.io/Portifolio/?app=interview)
- [Museu de versões](https://leonardosilvaalves.github.io/Portifolio/?app=museum)
- [Byte e suas quatro formas](https://leonardosilvaalves.github.io/Portifolio/?app=pet)
- [Instalação e acesso offline](https://leonardosilvaalves.github.io/Portifolio/?app=install)

O progresso fica no navegador. Depois do primeiro carregamento e da preparação do cache, as ferramentas locais funcionam offline. A atividade do GitHub e a primeira consulta SQL precisam de internet.

## Leonardo OS e Arcade

O [desktop virtual](https://leonardosilvaalves.github.io/Portifolio/?app=desk) reúne projetos, terminal, painel, inventário, notificações e preferências. No celular, cada janela ocupa a área de trabalho. O Ask Leo reconhece assuntos e mostra respostas preparadas localmente.

O Arcade reúne três missões clássicas, oito atividades de laboratório, uma missão diária rotativa e um desafio final. Complete três atividades diferentes do laboratório para liberar o boss. Há 20 conquistas, seis níveis e 850 XP possíveis. As três missões clássicas liberam o tema Cyberpunk. O progresso e as preferências ficam no navegador.

## Laboratório interativo

- **[SQL Playground](https://leonardosilvaalves.github.io/Portifolio/?app=sql)** executa um SELECT em SQLite com uma base temporária de 14 dias e limita a resposta a 50 linhas. Cada consulta começa com os mesmos dados fictícios.
- **Exercícios** de rede, chamados, montagem de PC, identificação de bugs e ordenação passo a passo.
- **Cupom virtual** com conexão simulada, impressão e corte. Os protótipos dos cartões ilustram o funcionamento dos projetos. O código de cada aplicação está no respectivo repositório.

- **Dashboard de hotelaria** — Explore a ocupação por dia, a tarifa média e a receita estimada de hospedagem. A simulação usa dados fictícios e foi inspirada na minha experiência profissional.
- **Terminal do Leonardo** — Digite comandos no navegador para consultar minha trajetória, minhas competências e meus projetos.

## Projetos em destaque

Use os filtros do portfólio para selecionar uma categoria e abra cada projeto para conhecer seus recursos, tecnologias e objetivos.

| Projeto | O que desenvolvi |
| --- | --- |
| [MoviesFinder](https://github.com/LeonardoSilvaAlves/MoviesFinder) | Busca de filmes e consulta de informações pela API do TMDb. |
| [Trabalho Nota Fiscal](https://github.com/LeonardoSilvaAlves/TrabalhoNotaFiscal) | Integração de um programa em C com uma impressora térmica, em equipe no UNASP. |
| [Movies-Patin](https://github.com/LeonardoSilvaAlves/Movies-Patin) | Interface em React e Vite para explorar filmes com dados do TMDb. |
| [MelhorarDia](https://github.com/LeonardoSilvaAlves/MelhorarDia) | Aplicação de estudo com Next.js e TypeScript. |
| [Restaurante Gourmet](https://github.com/LeonardoSilvaAlves/restauranteTeste-) | Site de um restaurante fictício para praticar HTML, CSS e JavaScript. |
| [Portfólio profissional](https://github.com/LeonardoSilvaAlves/Portifolio) | Site responsivo com laboratório interativo, filtros de projetos e paleta de navegação rápida. |

## Execução local

Na raiz do repositório, execute `python -m http.server 8000 --bind 127.0.0.1` e acesse [localhost:8000](http://127.0.0.1:8000). Use HTTP para habilitar o worker de SQL. O site não exige compilação.

As fontes estão em `fonts/`. O SQLite vem do jsDelivr. O SQLite só é solicitado durante uma consulta. A seção de atividade consulta a API pública do GitHub, filtra os projetos apresentados aqui e guarda os resultados por 30 minutos. Se a API falhar, os links manuais continuam disponíveis. Não inclua tokens no cliente.

## Manutenção

| Arquivo | Conteúdo |
| --- | --- |
| `index.html`, `en.html` | Páginas em português e inglês, metadados e cartões |
| `css/system.css`, `css/studio.css` | Identidade, responsividade e componentes |
| `js/system.js`, `js/system-en.js` | Textos e interações do portfólio, painel, terminal e missões clássicas |
| `js/studio.js` | Aplicativos bilíngues, progressão, GitHub e desktop |
| `js/query.js` | Worker para SQLite |
| `tests/journey.py` | Teste de navegação, exercícios e persistência |

Atualize as duas páginas e os dois arquivos de idioma ao alterar o conteúdo profissional. Os antigos `js/data.js`, `js/main.js` e `css/style.css` não são carregados.

## Testes

Com o servidor local aberto, instale o Playwright e execute a jornada nos dois idiomas. O teste requer acesso ao CDN para executar o SQL.

```bash
python -m pip install playwright
python -m playwright install chromium
python tests/journey.py
python tests/journey.py en
python tests/v6.py
python tests/v6.py en
python tests/v7.py
```
