# Flobelar · Móveis Planejados e Marcenaria — site

`start.bat` sobe `python serve.py 2370` (sem cache, com Range para os vídeos) e abre http://localhost:2370.
HTML/CSS/JS puro. Interações em `js/main.js`; movimento em `js/motion.js` (GSAP + ScrollTrigger + SplitText, em `js/vendor`, com rolagem nativa).

## De onde veio cada coisa
- **Briefing** (busca Google colada pelo cliente): 5,0 com 34 avaliações, endereço (Av. Gov. Osman Loureiro, 3506, Mangabeiras), telefone (82) 99335-3630, descrição do perfil e três trechos de avaliações.
- **Google Maps** (`raw/_maps.py` → `raw/maps/`): horário seg–sex 9h–17h (sáb e dom fechado), 5 avaliações completas e 10 fotos de ambientes entregues.
- **Instagram @moveisplanejados.flobelar** (`raw/_social.py`, `_posts.py`, `_reels.py`): bio (garantia de 10 anos, fabricação própria, assistência vitalícia), legendas (“Seu sonho merece mais do que móveis. Merece a Flobelar”, “Não module sua casa, personalize”, “Do projeto à realização”, antes e depois da cozinha em quartzo/provençal, dois irmãos, quarto bebê em curvas, Edf. Spot Ponta Verde, Praia do Francês, corda náutica), fotos de 3 carrosséis e 9 reels em até 1440×2560.
- **Logo**: só existe como arte (selo azul royal + anel dourado + monograma F em linha contínua). Foi redesenhada em SVG (`#seal` e `#mono` no `index.html`, `img/favicon.svg`); o letreiro “FLOBELAR” usa Montserrat ExtraBold, a mesma família da arte.
- **Paleta** (amostrada da logo): azul royal #0C13B9, dourado em gradiente (#9A752C → #FBE7A8 → #B98F3E), marinho #080B45 nas seções escuras, marfim #F8F6F1 e areia #F0EBE2 nos fundos claros. Cormorant Garamond nos títulos + Montserrat no texto.
- **Vídeo da capa** (`raw/_media.py`): cenas limpas do reel DOBJQcnAAMQ (tour de uma casa completa), escolhidas por nitidez quadro a quadro para fugir das transições do reel, montadas em tríptico 1280×720 (`video/capa.mp4`) e coluna vertical para celular (`video/capa-m.mp4`). A marca d’água do reel fica fora do corte.
- **Vídeos com som** (`video/`): “Dois irmãos”, tour da casa e “Quarto bebê em curvas”.
- **Fotos** (`img/`): posts, Maps e quadros em alta dos reels (`f-*.jpg`).

## O que tem (v2, 23/11/2026)
Abertura de ~3 s (anel e monograma F se desenham, nome sobe, portas de armário se abrem em 3D; clique pula, e ao voltar ao site ela roda mais rápido) · capa com vídeo dos ambientes sob véu azul + cartão de destaques com contadores · A Flobelar (foto que se revela, segunda foto entra como gaveta, selo girando, fita “sob medida”) · manifesto “Não module sua casa. Personalize.” com palavras que acendem entre duas réguas · **planta interativa** (a galeria do site: cada cômodo abre fotos reais, miniaturas, avaliação e WhatsApp com mensagem pronta) · antes e depois arrastável · “Do projeto à realização” em linha do tempo com fita métrica que se enche na rolagem · faixa dourada · reels em celulares no fundo escuro (só um toca por vez; passar o mouse troca, toque liga o som) · placar 5,0 do Google + depoimentos · orçamento em etapas → WhatsApp · contato com horário, “aberto agora” e mapa que só carrega no clique.

Na v2 saíram o acordeão de acabamentos e o carrossel de projetos (repetiam as fotos da planta; o carrossel clonado deixava até 15 vídeos tocando juntos), a rolagem suave do Lenis (dava sensação de atraso), os cartões empilhados com filtro na rolagem, os desfoques de fundo e o brilho animado do título. Cada foto agora aparece uma vez só, com no máximo 1200 px. A v1 está guardada em `raw/_*_v1.*`.

## Celular (18/12/2026)
Até 900 px o site ganha uma barra de atalhos fixa embaixo (Ambientes, Vídeos, Orçamento em destaque, WhatsApp, Menu) no lugar do hambúrguer e do botão flutuante; o Menu abre uma gaveta com as seções, horário ao vivo, ligar, rota e Instagram (fecha arrastando para baixo). A planta volta a aparecer e é tocável, com a foto trocando por gesto de deslizar. O antes e depois é arrastado direto na foto (só o movimento horizontal mexe na linha; o vertical rola a página). Os vídeos viram uma fila para deslizar e toca o que está no centro. Depoimentos trocam deslizando. Campos do orçamento em 16 px para o iPhone não dar zoom, e a barra some quando o teclado abre.

## Pendências
- Logo oficial em vetor/alta resolução (a atual foi redesenhada a partir da arte).
- Foto da fachada/showroom da Av. Gov. Osman Loureiro, se existir (hoje o contato usa uma foto de montagem).
- Confirmar se a “garantia total de 10 anos” vale para todas as linhas e se atendem fora de Maceió (o texto diz “Maceió e região”).
- Nomes dos prédios/obras nas legendas do carrossel (Edf. Spot, Praia do Francês) vieram das legendas do Instagram; confirmar se o cliente quer citá-los.
- Domínio e site oficial (o perfil do Google ainda está sem site).
