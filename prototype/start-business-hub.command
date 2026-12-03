#!/bin/zsh
set -e
cd "$(dirname "$0")"
echo "Business Hub: http://127.0.0.1:8770/"
exec python3 server.py
