#!/bin/bash
# usage: rps.sh 'powershell script'  -> runs on red233 read-only
B=$(printf '%s' "$1" | iconv -f UTF-8 -t UTF-16LE | base64 -w0)
ssh -o BatchMode=yes red233 "powershell -NoProfile -EncodedCommand $B" 2>&1 | grep -v -E '^(#< CLIXML|<Objs|</Objs)' 
