#!/usr/bin/env bash
# Deploy LearnMathClass without the window of 500 errors.
#
# The new build goes into .next-build. The running site keeps its own .next
# until the build is complete. Then the two folders are swapped, PM2 loads
# the new build, and a few pages are checked. If the build fails, the live
# site is left as it was. If the check fails, the previous build is put back.
#
# If the app runs in PM2 cluster mode (see ecosystem.config.js), the copies
# are replaced one at a time and there is no gap. Otherwise it is a plain
# restart with a gap of about 20 seconds.
#
# Run on the server:   bash deploy.sh

set -euo pipefail

# Everything runs inside main(), so bash reads the whole file first.
# git pull may replace this file while it runs.
main() {
  APP_DIR=/var/www/learnmathclass/math-app
  PM2_APP=math-app
  PORT=3007
  CHECK_PAGES="/ /algebra/logarithms /calculators /arithmetic/fractions"

  cd "$APP_DIR"

  # Cluster mode: replace the copies one at a time. Fork mode: plain restart.
  load_build() {
    if pm2 describe "$PM2_APP" 2>/dev/null | grep -q 'cluster'; then
      echo "   cluster mode: pm2 reload"
      pm2 reload "$PM2_APP"
    else
      echo "   fork mode: pm2 restart"
      pm2 restart "$PM2_APP"
    fi
  }

  echo "== 1/5 git pull"
  git pull

  echo "== 2/5 build into .next-build (the live site is not touched)"
  rm -rf .next-build
  if [ -d .next/cache ]; then
    mkdir -p .next-build
    cp -a .next/cache .next-build/cache
  fi
  NEXT_DIST_DIR=.next-build npm run build

  if [ ! -f .next-build/BUILD_ID ]; then
    echo "Build did not finish. The live site was left as it was."
    exit 1
  fi

  echo "== 3/5 swap the build folders"
  rm -rf .next-old
  if [ -d .next ]; then mv .next .next-old; fi
  mv .next-build .next

  echo "== 4/5 load the new build"
  load_build

  echo "== 5/5 check the site"
  for i in $(seq 1 30); do
    if curl -fsS -o /dev/null "http://127.0.0.1:$PORT/" 2>/dev/null; then break; fi
    sleep 2
  done

  ok=1
  for p in $CHECK_PAGES; do
    code=$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:$PORT$p" || true)
    echo "   $p -> $code"
    if [ "$code" != "200" ]; then ok=0; fi
  done

  if [ "$ok" = "1" ]; then
    rm -rf .next-old
    echo "Deploy done."
  else
    echo "Check failed. Putting the previous build back."
    rm -rf .next-failed
    mv .next .next-failed
    if [ -d .next-old ]; then mv .next-old .next; fi
    load_build
    echo "Previous build is live again. The failed build is in .next-failed."
    exit 1
  fi
}

main "$@"
