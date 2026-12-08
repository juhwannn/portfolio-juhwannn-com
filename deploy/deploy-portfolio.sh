#!/usr/bin/env bash
# 서버에서 실행: GitHub에서 최신 코드를 받아 정적 사이트를 빌드하고 Caddy 가 서빙하는 폴더로 옮긴다.
# 사용법: ssh personal '~/src/portfolio-juhwannn-com/deploy/deploy-portfolio.sh'
# Caddy 설정(portfolio.juhwannn.com 블록)은 grant-check 저장소 deploy/server/Caddyfile 에 있다.
set -euo pipefail
SRC=~/src/portfolio-juhwannn-com
SERVER=~/server

cd "$SRC"
git fetch -q origin main
git reset -q --hard origin/main
echo "→ $(git log -1 --format='%h %s')"

# Node를 서버에 설치하지 않고 컨테이너로 빌드
docker run --rm -v "$SRC":/app -w /app node:22-alpine sh -c "npm ci --no-audit --no-fund && npm run build" >/tmp/portfolio-build.log 2>&1 \
  || { tail -40 /tmp/portfolio-build.log; exit 1; }

mkdir -p "$SERVER/sites/portfolio"
rsync -a --delete "$SRC/out/" "$SERVER/sites/portfolio/"

cd "$SERVER"
docker compose exec -T caddy caddy reload --config /etc/caddy/Caddyfile >/dev/null 2>&1 || true
echo "✓ 배포 완료: https://portfolio.juhwannn.com"
