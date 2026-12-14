# Everyday commands. `just` lists them.

set shell := ["bash", "-cu"]

[private]
default:
  @just --list

# Install the checks' one dependency (the yaml package); once, after cloning
setup:
  npm ci

# Preview the site at http://localhost:1313/. In memory, not in public/,
# where `just check` builds: sharing it, check deleted the preview's CSS.
serve:
  hugo server --renderToMemory

# Preview and open one page in the browser: just preview "/about/team/"
preview path="/":
  node scripts/open-preview.mjs "{{path}}"

# Build the site into public/
build:
  hugo --cleanDestinationDir

# Everything that must pass before a commit: the data, the checks' own tests, the build, the links
check:
  node scripts/check-data.mjs
  node --test --test-reporter=dot scripts/*.test.mjs
  python3 -m unittest discover --quiet -s scripts -p 'test_*.py'
  hugo --panicOnWarning --minify --cleanDestinationDir >/dev/null
  node scripts/check-links.mjs public
  node scripts/check-llms.mjs

# The same, but placeholders fail too: for launch
check-launch:
  node scripts/check-data.mjs --strict
  node --test --test-reporter=dot scripts/*.test.mjs
  python3 -m unittest discover --quiet -s scripts -p 'test_*.py'
  hugo --panicOnWarning --minify --cleanDestinationDir >/dev/null
  node scripts/check-links.mjs public
  node scripts/check-llms.mjs

# Bring data/papers.json up to date with ibl-publications (needs the network)
papers:
  python3 scripts/fetch-publications.py

# Is this computer ready to edit the site? Tools, GitHub sign-in, access
setup-check:
  node scripts/check-contributor-setup.mjs

# Hugo's version, and what is changed in the working tree
doctor:
  hugo version
  git status --short

# Delete what builds leave behind
clean:
  rm -rf public resources .hugo_build_cache
  rm -f .hugo_build.lock

# Cloudflare, for administrators (docs/admin-deployment.md): who is signed in
cf-whoami:
  npx wrangler whoami

# Cloudflare: the Pages projects
pages-list:
  npx wrangler pages project list

# Cloudflare: build and deploy by hand, if GitHub Actions cannot
pages-deploy project="iblcore" branch="main" base_url="https://iblcore.org":
  hugo --panicOnWarning --minify --cleanDestinationDir -b {{base_url}}
  npx wrangler pages deploy public --project-name {{project}} --branch {{branch}} --commit-dirty=true
