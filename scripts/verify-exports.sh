#!/usr/bin/env bash
set -euo pipefail

usage() {
  echo "Usage: $0 [--pptx file.pptx] [--mp4 file.mp4] [--poster file.png|file.jpg|file.pdf]" >&2
}

pptx_path=""
mp4_path=""
poster_path=""

while [[ $# -gt 0 ]]; do
  case "$1" in
    --pptx) pptx_path="${2:-}"; shift 2 ;;
    --mp4) mp4_path="${2:-}"; shift 2 ;;
    --poster) poster_path="${2:-}"; shift 2 ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown argument: $1" >&2; usage; exit 2 ;;
  esac
done

if [[ -z "$pptx_path" && -z "$mp4_path" && -z "$poster_path" ]]; then
  usage
  exit 2
fi

if [[ -n "$pptx_path" ]]; then
  [[ -f "$pptx_path" ]] || { echo "PPTX missing: $pptx_path" >&2; exit 1; }
  unzip -t "$pptx_path" >/dev/null
  echo "PPTX_OK path=$pptx_path bytes=$(stat -c %s "$pptx_path")"
fi

if [[ -n "$mp4_path" ]]; then
  [[ -f "$mp4_path" ]] || { echo "MP4 missing: $mp4_path" >&2; exit 1; }
  ffprobe -v error -select_streams v:0 \
    -show_entries stream=codec_name,width,height,pix_fmt,r_frame_rate,nb_frames \
    -show_entries format=duration,size \
    -of default=noprint_wrappers=1 "$mp4_path"
  ffmpeg -v error -i "$mp4_path" -f null -
  echo "MP4_DECODE_OK path=$mp4_path"
fi

if [[ -n "$poster_path" ]]; then
  [[ -f "$poster_path" ]] || { echo "POSTER missing: $poster_path" >&2; exit 1; }
  file "$poster_path"
  if command -v identify >/dev/null 2>&1; then
    identify -format 'POSTER_OK path=%i width=%w height=%h format=%m\n' "$poster_path"
  else
    echo "POSTER_OK path=$poster_path bytes=$(stat -c %s "$poster_path")"
  fi
fi
