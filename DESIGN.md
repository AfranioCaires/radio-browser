# DESIGN.md · Radio Browser

> If this file and the code disagree, the code wins until the person decides. Note the conflict under Open questions.

## Product
App web para descobrir, ouvir e guardar rádios online, no computador e no celular. Trabalho principal: achar uma rádio e ouvir.

## Audience and voice
Público geral que fala português e tem saudade do rádio. Frases curtas, diretas e simpáticas, em pt-BR (assumed). O botão diz o que faz; o erro diz o que houve e o que fazer.

## Mood
Words: minimalista, preciso, bonito. "Imagina que a Vercel e a Linear tenham feito um radio browser, estilo Apple."
Never like: clone do Spotify, dashboard genérico, shadcn padrão, retrô caricato (assumed).

## Brand
- Design system source: `src/styles/app.css`, `src/components/ui`.
- Neutro puro. A cor vem das rádios: ícone, capa gerada e fundos. Exceção: verde da Apple nas chaves ligadas.
- Fonte: San Francisco nos aparelhos da Apple, Inter no resto.
- Símbolo: escala de sintonia, cinco traços com o do meio mais alto (assumed).

## References
- Apple Music — take: player sempre visível, capa como protagonista, tocar com um clique, fundo tingido pela capa; avoid: excesso de prateleiras e carrosséis.
- Linear — take: listas densas e alinhadas, busca pelo teclado, transições rápidas; avoid: roxo com brilho.
- Vercel — take: preto e branco, tipografia precisa, bordas finas; avoid: frieza de painel técnico.
- Apple — take: respiro, hierarquia clara, movimento discreto; avoid: vidro e blur em tudo.

## Foundations
- **Cor:** papéis em `src/styles/app.css`. Nunca hex solto em componente.
- **Tipo:** 28, 22, 20, 15 e 13 px. Pesos 400, 500 e 600.
- **Raio:** 8 (campos), 12 (capas e botões), 20 (capa do "Tocando agora" e janelas).
- **Sombra e blur:** só no que flutua. Blur só em selects, no player, na barra lateral e nas cápsulas de navegação.
- **Movimento:** 150 a 200 ms para estado, 400 a 500 ms para folhas e "Tocando agora". Atalhos do teclado não animam ícones. Respeita `prefers-reduced-motion`.
- **Interação:** pressionado encolhe 3%; anel de foco só pelo teclado e nunca em campo de texto, que só clareia; hover só com mouse; vibração só no toque.
- **Ícones:** lucide, traço padrão.

## States
- Descobrir: carregando, populares, resultados, sem resultado, sem conexão, carregando mais, falha ao carregar mais.
- Favoritas: vazia, lista, filtro sem resultado, removida com desfazer.
- Player: nenhuma rádio, conectando, tocando, pausada, fora do ar.
- Rádio: sem ícone, ícone minúsculo, nome longo, sem país ou gênero.

## Constraints
Celular (390 px) e computador (1280 px). WCAG AA. Tema claro, escuro e do sistema. Tudo utilizável pelo teclado.

## Decisions log
- 2026-12-26 — A cor vem da rádio que está tocando — o autor deixou a escolha em aberto; é o mais próximo do Apple Music.
- 2026-12-26 — O fundo do player é o próprio ícone desfocado, sem ler pixels — a maioria dos servidores de ícones não libera leitura (CORS).
- 2026-12-26 — Direção A (Capas) escolhida pelo autor entre três desenhos.
- 2026-12-26 — Selects com o material do player, busca de país e filtro ligado preenchido com x; no celular viram folha — pedido do autor para seguirem o design.
- 2026-12-26 — Configurações numa engrenagem: tema, 5 idiomas, país inicial, som, vibração, instalar — pedido do autor.
- 2026-12-26 — Imagem de compartilhar por rádio, com a cor da capa — pedido do autor (Open Graph).
- 2026-12-26 — Volume estica ao passar do limite; coração e setas respondem só ao clique — pedido do autor (microinterações).
- 2026-12-26 — Blur só no que flutua por cima do conteúdo: selects e player. Janelas e folhas são sólidas — o autor testou blur em tudo e achou exagero.
- 2026-12-26 — Regra geral: respeitar 100% o design language da Apple. Na dúvida, vale o que a Apple faria — pedido do autor.
- 2026-12-26 — Fonte: San Francisco nos aparelhos da Apple, Inter no resto (a licença da SF não permite outro uso).
- 2026-12-26 — Verde da Apple só nas chaves ligadas, em teste: o autor tem receio de lembrar o Spotify.
- 2026-12-26 — Player com ícones cheios: setas duplas e alto-falante.
- 2026-12-26 — Busca simples e avançada viram um campo com dois filtros — duas abas para a mesma tarefa.
- 2026-12-26 — Antes de buscar, aparecem as rádios populares no Brasil — dá para ouvir algo sem digitar.
- 2026-12-26 — Favoritas em uma lista contínua, sem páginas — são itens locais, com filtro.

- 2026-12-26 — Desenho aprovado e programado.
- 2026-12-26 — "Que música é essa?" é só um ícone; o nome aparece ao passar o mouse — pedido do autor.
- 2026-12-26 — A música vem do que a rádio transmite, sem serviço externo. Reconhecer pelo som exigiria um serviço pago. O autor decidiu ficar só no gratuito.
- 2026-12-26 — Pesquisa por nome procura no mundo todo; o país inicial vale só para a lista de abertura — pedido do autor.
- 2026-12-26 — Fade de 1,5 s ao tocar e 0,9 s ao pausar, em curva que acompanha o ouvido — o autor achou o anterior pouco perceptível.
- 2026-12-26 — A barra lateral é um painel solto que pode ser escondido (botão ou tecla `[`); escondida, aparece ao encostar o mouse na borda esquerda — o autor recusou a versão colada na borda e escolheu esta no desenho.
- 2026-12-26 — A barra lateral é de vidro, e buscar com ela escondida abre o campo no lugar da lupa, sem abrir a barra — o autor achou a versão chapada fora do design da Apple.
- 2026-12-26 — Uma luz só: o fundo da rádio passa por trás da página, da barra e do player ao lado, que são o mesmo vidro. A barra de rolagem é fina e só aparece ao rolar — o autor notou um fundo cortando o outro.
- 2026-12-27 — Cápsula flutuante rejeitada pelo autor. O player é um bloco de canto 18 px, rente embaixo e alinhado à barra lateral, que vai de cima a baixo; no celular, faixa única com as abas.
- 2026-12-27 — Vidro (`glass-surface`) só no que flutua. Básico bem feito, sem refração: luz de 12% em cima/esquerda e 4% embaixo/direita, nenhum preto na borda, preenchimento quase transparente e uniforme (degradê cria listras). Referência do autor: robot-fleet.reui.io.
- 2026-12-27 — No player ficam coração, controles e volume; música, compartilhar e temporizador vão para o menu de três pontos — aprovado pelo autor.
- 2026-12-27 — Player e barra lateral têm o mesmo desfoque: capas atrás do player viram só cor, sem forma — pedido do autor.
- 2026-12-27 — A luz (`shadow-rim`) fica no vidro, na pílula selecionada dos seletores e nos filtros de Descobrir. Nunca em campos, grupos, botões ou janelas: dois contornos um dentro do outro — rejeitado pelo autor.
- 2026-12-27 — O brilho da rádio cobre a janela inteira no desktop, fraco embaixo: sem cor atrás, o vidro vira cinza.
- 2026-12-26 — Navegação flutuante e player ao lado são opções em Configurações, só no computador. Abaixo de 1100 px o player volta para baixo — pedido do autor.
- 2026-12-26 — O ícone de música fica desativado, com dica, quando a rádio não informa — abrir uma janela só para dizer "não" incomoda.
- 2026-12-27 — Os drawers usam o Vaul, não a Base UI — escolha do autor, que já o usava e confia no gesto.
- 2026-12-27 — A barra de status do Android recebe a cor do topo da página e some junto com o brilho ao rolar; quando o navegador deixar a página passar por trás dela, entra um vidro no lugar — o autor não gostou da faixa preta.
- 2026-12-27 — Estado, idioma e qualidade ficam num botão de filtros com a quantidade ligada; país, gênero e ordem continuam à vista — desenho aprovado pelo autor.
- 2026-12-27 — Gêneros e idiomas são listas nossas, que juntam as várias formas de escrever do catálogo — na versão antiga a lista vinha crua e dava resultados estranhos.
- 2026-12-27 — O título diz o que foi filtrado, separado por ponto ("Sertanejo · Minas Gerais") — "em", "no" e "na" mudam para cada lugar e idioma.
- 2026-12-27 — Rádios repetidas viram um cartão, com escolha de qualidade no player. Só junta com nome, país, estado e site iguais — o nome sozinho misturaria rádios diferentes.
- 2026-12-27 — Ouvidas recentemente: entra após 10 s tocando, uma vez por rádio, até 100, só no aparelho. No celular arrasta para remover, com lixeira redonda; no computador, "x" no lugar do horário — aprovado pelo autor.
- 2026-12-27 — O voltar do Android fecha a gaveta de cima, uma por vez — pedido do autor.
- 2026-12-27 — No celular, o player escurece e satura o que passa atrás, e o brilho da rádio fica parado na tela inteira — o autor achou o desfoque do celular fraco: capas brancas deixavam a barra cinza.
- 2026-12-27 — O catálogo tem dois servidores: se um falha, o app passa para o outro. Cada rádio que começa a tocar conta uma vez no catálogo.
- 2026-12-27 — "Em alta" é mais uma ordem da lista. "Surpreenda-me" fica ao lado do título, sorteia no mundo todo e respeita o gênero. "Perto de mim" fica na lista de países: procura em 100 km e, se não houver nada, em 300 km — aprovado pelo autor.
- 2026-12-27 — A localização só é pedida ao tocar, vai arredondada (cerca de 1 km) e nunca é salva nem entra no link.
- 2026-12-27 — A tela "Mundo" (globo) foi recusada pelo autor.
- 2026-12-27 — No app instalado, o Chrome pinta a barra de baixo do Android com o `theme_color` do manifesto e não deixa a página mudar. A cor é a da barra de abas em cada tema (`#1a1a1a` e `#ffffff`); no tema do aparelho, ela segue o celular.
- 2026-12-27 — A tela de música mostra a capa vinda da busca pública da Apple. O autor achou o selo da Apple feio: os três serviços ficam em lista, cada um com o seu ícone.
- 2026-12-27 — As músicas achadas (até 100) ficam em Recentes, ao lado das rádios.
- 2026-12-27 — A luz dos botões vem só do topo também no tema claro: igual dos dois lados, virava um contorno branco.
- 2026-12-27 — Engrenagem, sortear e a busca do celular ganham vidro com luz no topo, como os filtros. O X de toda janela fica num círculo cinza, sem luz, porque a janela é sólida. Corações da lista continuam sem fundo.
- 2026-12-27 — Linhas da lista e a parte selecionada do seletor são transparentes e pegam a cor da rádio, como o `separator` da Apple. O seletor não tem luz no topo: a Apple não usa vidro em cima do conteúdo.
- 2026-12-27 — Músicas achadas se apagam como as rádios: deslizando no celular, pelo X no computador.
- 2026-12-27 — O fundo com a cor da rádio pode ser desligado em Aparência; aí ele fica liso no app inteiro — pedido do autor.
- 2026-12-27 — "Para você" é uma fileira só, abaixo dos filtros, com rádios dos três gêneros mais ouvidos no histórico, sem as já ouvidas nem as favoritas. Some ao buscar ou filtrar. A lista de abertura passa a ter o título "Descobrir" — aprovado pelo autor.
- 2026-12-27 — Se a rádio que está tocando cair e não voltar, o app toca uma parecida e avisa. Não vale para rádio que nem começou, nem sem internet; dá para desligar em Som — aprovado pelo autor.
- 2026-12-27 — No tema claro, os botões de vidro são brancos, com luz em volta toda (mais forte no topo) e sombra suave, como no robot-fleet.reui.io. O cinza com luz só no topo parecia afundado — pedido do autor.
- 2026-12-27 — No celular, o player não tem barra de volume: os botões do aparelho cuidam disso, e o app toca no máximo dele. O tocar cresce e a última linha desce para perto do polegar. Numa janela estreita do computador, o volume continua — aprovado pelo autor.
- 2026-12-27 — Em Favoritas, um botão de três pontos guarda compartilhar, editar e tirar; lápis e coração cortavam o nome — aprovado pelo autor.
- 2026-12-27 — Editar rádio tem Cancelar e Salvar no topo, sem X, como nas folhas do iPhone — aprovado pelo autor.
- 2026-12-27 — Em Configurações, setas duplas marcam lista de escolha; ação que não leva a outra tela não tem seta — aprovado pelo autor.

## Open questions
- Tudo que está marcado (assumed).
