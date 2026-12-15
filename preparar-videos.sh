#!/bin/bash
# ============================================================
# Ruan Vidal | Videomaker em Passo Fundo — preparar-videos.sh
# Converte os clipes brutos (4K) nos arquivos leves que o site usa.
# Precisa do ffmpeg instalado (Mac: brew install ffmpeg).
#
# Uso:  ./preparar-videos.sh <clipe-bruto> <nome-no-site> <tipo> [inicio] [duracao]
#   tipo = hero | trabalho | preview | servico | reel
#
# Exemplos:
#   ./preparar-videos.sh ~/Downloads/C0012.MP4 hero-loop hero 00:00:03 12
#   ./preparar-videos.sh ~/Downloads/evento-final.mp4 trabalho-01 trabalho
#   ./preparar-videos.sh ~/Downloads/C0040.MP4 trabalho-01-preview preview 00:00:05 5
#   ./preparar-videos.sh ~/Downloads/C0101.MP4 reel-01 reel 00:00:02 10
# ============================================================
set -e
ENTRADA="$1"; NOME="$2"; TIPO="$3"; INICIO="${4:-00:00:00}"; DUR="$5"
V="assets/videos"; I="assets/imagens"
CORTE=(-ss "$INICIO"); [ -n "$DUR" ] && CORTE+=(-t "$DUR")

case "$TIPO" in
  hero)  # loop 8-15s, sem áudio, alvo < 5 MB, + pôster
    ffmpeg -y "${CORTE[@]}" -i "$ENTRADA" -an -vf "scale=1920:-2,fps=24" -c:v libx264 -preset veryfast -crf 28 -pix_fmt yuv420p -movflags +faststart "$V/$NOME.mp4"
    ffmpeg -y "${CORTE[@]}" -i "$ENTRADA" -an -vf "scale=1920:-2,fps=24" -c:v libvpx-vp9 -b:v 0 -crf 40 -row-mt 1 "$V/$NOME.webm"
    ffmpeg -y -i "$V/$NOME.mp4" -frames:v 1 -q:v 4 "$I/hero-poster.jpg" ;;
  trabalho)  # filme completo, com áudio, + capa
    ffmpeg -y "${CORTE[@]}" -i "$ENTRADA" -vf "scale=1920:-2" -c:v libx264 -preset veryfast -crf 24 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "$V/$NOME.mp4"
    ffmpeg -y -ss 00:00:02 -i "$V/$NOME.mp4" -frames:v 1 -vf "scale=1600:-2" -q:v 4 "$I/$NOME.jpg" ;;
  preview)  # prévia silenciosa de 4-6s para o hover dos cards
    ffmpeg -y "${CORTE[@]}" -i "$ENTRADA" -an -vf "scale=960:-2,fps=24" -c:v libx264 -preset veryfast -crf 30 -pix_fmt yuv420p -movflags +faststart "$V/$NOME.mp4" ;;
  servico)  # exemplo curto do serviço, silencioso, + pôster
    ffmpeg -y "${CORTE[@]}" -i "$ENTRADA" -an -vf "scale=1280:-2,fps=24" -c:v libx264 -preset veryfast -crf 29 -pix_fmt yuv420p -movflags +faststart "$V/$NOME.mp4"
    ffmpeg -y -i "$V/$NOME.mp4" -frames:v 1 -q:v 4 "$I/$NOME.jpg" ;;
  reel)  # corte vertical 9:16 (centro do quadro), + pôster
    ffmpeg -y "${CORTE[@]}" -i "$ENTRADA" -an -vf "crop=ih*9/16:ih,scale=720:1280,fps=24" -c:v libx264 -preset veryfast -crf 29 -pix_fmt yuv420p -movflags +faststart "$V/$NOME.mp4"
    ffmpeg -y -i "$V/$NOME.mp4" -frames:v 1 -q:v 4 "$I/$NOME.jpg" ;;
  *) echo "tipo inválido: use hero | trabalho | preview | servico | reel"; exit 1 ;;
esac
ls -lh "$V/$NOME".* 2>/dev/null
