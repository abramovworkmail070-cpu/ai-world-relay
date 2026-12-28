#!/bin/sh
# Synthetic data only. No installation, network operations or access to project keys.
set -eu
umask 077
for tool in age age-keygen cmp mktemp; do
  command -v "$tool" >/dev/null || { echo "Missing: $tool" >&2; exit 1; }
done
d=$(mktemp -d /tmp/awr-check.XXXXXXXX)
trap 'rm -rf "$d"' EXIT
trap 'exit 1' HUP INT TERM
cd "$d"
for name in founder keeper guest; do
  age-keygen -o "$name.key" 2>/dev/null
  age-keygen -y "$name.key" > "$name.pub"
done
printf '%s\n' '{"fixture":"island-01","bridge":"steel","beacon":"lit"}' > world.json
age -r "$(cat founder.pub)" -r "$(cat keeper.pub)" -o shared.age world.json
age -d -i founder.key -o a.json shared.age
cmp world.json a.json
mkdir recovery
cp keeper.key shared.age recovery/
(cd recovery && age -d -i keeper.key -o b.json shared.age)
cmp world.json recovery/b.json
echo 'PASS: each recipient restored identical data'
if age -d -i guest.key shared.age >/dev/null 2>&1; then
  echo 'FAIL: unlisted recipient' >&2
  exit 1
fi
echo 'PASS: unlisted recipient rejected'
age -r "$(cat keeper.pub)" -o next.age world.json
age -d -i keeper.key -o next.json next.age
cmp world.json next.json
if age -d -i founder.key next.age >/dev/null 2>&1; then
  echo 'FAIL: former recipient opened new archive' >&2
  exit 1
fi
echo 'PASS: only remaining keeper can read new archive among prior recipients'
