# Ruan Vidal | Videomaker em Passo Fundo

LP feita pela YuPe Agência a partir do briefing de 14/12/2026.
HTML, CSS e JavaScript puros (GSAP + ScrollTrigger via CDN; sem rolagem suave, que travava).

## Estrutura

```
index.html            página (13 seções do briefing, na ordem)
style.css             visual em 3 cores: petróleo #0D1A1D (fundo), off-white #F2EEE8 (texto), laranja #E8643A (acento)
script.js             topo, vídeos, modal, cursor PLAY, animações e formulário → WhatsApp
preparar-videos.sh    converte os clipes 4K brutos nos arquivos leves do site
assets/imagens/       fotos, capas e pôsteres (os que ainda faltam têm "SUBSTITUIR" escrito)
assets/videos/        vídeos do site, já comprimidos para web
```

## Já definido
- Nome: Ruan Vidal · Videomaker em Passo Fundo
- WhatsApp: (54) 99602-5615 (link da bio do Instagram)
- Instagram: @ruan.pvidal
- Todos os botões de WhatsApp abrem com texto escrito.

## Material real já aplicado (clipes do Drive do Ruan, 15/12/2026)
- Hero: loop de 11s com os melhores takes do Evento UPF (3,5 MB mp4 / 3,4 MB webm)
- Trabalho 01 "Evento UPF": filme de 35s (reel-principal.mp4), também usado no botão "Assistir reel"
- Trabalho 02 "Bastidores · Comercial UPF": 16s na vertical, do Making OFF
- Serviços "Vídeos para marcas" e "Eventos": exemplos curtos com o material real
- Reels 01 a 04: cortes verticais do making of e do evento
- Correção de cor leve (petróleo nas sombras, laranja nas luzes) em tudo
- Trabalhos 03 a 06 estão comentados no index.html; no lugar há um card de orçamento

## Falta preencher (marcado no site com contorno tracejado dourado)
Quando o texto real entrar, apague a classe `preencher` do elemento.
- Preços "a partir de" de cada serviço, prazos e número de revisões
- Faixas de investimento do formulário
- Até 4 trabalhos além dos 2 da UPF (nome, categoria, cidade, duração e filme)
- Exemplo de casamento (servico-casamentos) e foto do Ruan (ruan-vidal.jpg)
- Números reais (anos, projetos, cidades), 3 depoimentos com nome/empresa e logos
- Trajetória curta do Ruan (seção Sobre)
- Respostas do FAQ: área atendida, prazos, pagamento e reserva de data
- Domínio final (hoje `ruanvidal.com.br` no canonical, só como exemplo)
- Autorização de uso de imagem dos clientes/eventos exibidos

## Arquivos de mídia esperados

| Arquivo | Onde aparece | Formato |
|---|---|---|
| videos/hero-loop.mp4 + .webm | fundo do topo | 8-15s, sem áudio, < 5 MB |
| imagens/hero-poster.jpg | antes do vídeo carregar | 1º frame do loop |
| videos/reel-principal.mp4 | botão "Assistir reel" | reel editado |
| videos/trabalho-01…06.mp4 | modal dos trabalhos | filme completo |
| imagens/trabalho-01…06.jpg | capa dos cards | 01 e 06: 16:9 · 02-05: 4:5 |
| videos/trabalho-01…06-preview.mp4 | hover no desktop | 4-6s, sem áudio |
| videos/servico-marcas/eventos/casamentos.mp4 (+ .jpg) | exemplo de cada serviço | curto, sem áudio |
| videos/reel-01…04.mp4 (+ .jpg) | faixa de reels | 9:16 |
| imagens/impacto.jpg | imagem dentro da frase "merece cinema" | frame forte |
| imagens/ruan-vidal.jpg | seção Sobre | foto 4:5 |
| imagens/og-ruan-vidal.jpg | prévia ao compartilhar o link | 1200x630 |

Converter um clipe bruto (exemplos no topo do arquivo):
`./preparar-videos.sh ~/Downloads/C0012.MP4 hero-loop hero 00:00:03 12`

## Registro do lead
O formulário já abre o WhatsApp com a mensagem montada. Para registrar o lead
antes (planilha, como no site da YuPe), cole a URL /exec do Apps Script em
`LEAD_URL`, no topo do script.js.
