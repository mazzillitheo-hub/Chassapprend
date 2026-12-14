#!/bin/sh
# Grand corbeau : British Library (Lawrence Shove, Devon, 1960), CC BY-SA 4.0.
# Trois « krok » graves isolés (2,4 s → 11,3 s) puis une série de « kraa » (37 s → 41,4 s),
# fond atténué entre les cris (expandeur) pour qu'on n'entende aucun autre oiseau.
# usage : corbeau.sh source.ogg sortie.mp3
EXP="highpass=f=400,highpass=f=400,lowpass=f=6500,agate=threshold=0.015:ratio=6:range=0.05:attack=12:release=300:knee=2.5"
ffmpeg -v error -y -i "$1" -filter_complex "[0:a]aformat=channel_layouts=mono,asplit=2[a][b];[a]atrim=start=2.4:duration=8.9,asetpts=PTS-STARTPTS[a1];[b]atrim=start=37.0:duration=4.4,asetpts=PTS-STARTPTS[b1];[a1][b1]acrossfade=d=0.35:c1=tri:c2=tri,$EXP,loudnorm=I=-16:TP=-1.5:LRA=20,afade=t=in:d=0.15,afade=t=out:st=12.3:d=0.6[o]" -map "[o]" -ac 1 -ar 32000 -b:a 64k "$2"
