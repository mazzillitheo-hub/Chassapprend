#!/bin/sh
# relance le téléchargement des sons manquants jusqu'à ce qu'ils soient tous là (pause entre les passes)
for n in $(seq 1 12); do
  python3 -u snd_dl.py /home/claude/apkbuild/src/site > review/snd/dl_pass.log 2>&1
  cat review/snd/dl_pass.log >> review/snd/dl.log
  grep -q "PLUS TARD" review/snd/dl_pass.log || break
  sleep 240
done
echo FINI >> review/snd/dl.log
