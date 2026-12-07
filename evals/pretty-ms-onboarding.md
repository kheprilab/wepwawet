# Markdown compatibility: pretty-ms onboarding smoke test

This opt-in check runs an external project's own test command before installation, after
installing Wep for Codex, and after running the CLI Doctor. It caught an install-time
regression where XO treated generated Wep Markdown as errors. It requires network access
for the initial clone and npm install. The default Wep test suite stays offline.

Run from the Wep source checkout with its dependencies installed, using Node.js 22+:

```bash
pnpm build
wep_cli="$PWD/dist/index.js"
fixture=$(mktemp -d)
git clone https://github.com/sindresorhus/pretty-ms.git "$fixture/pretty-ms"
cd "$fixture/pretty-ms"
git switch --detach a0410bb189906b25000fc118ce06ba84c07971c6
npm install --ignore-scripts --no-audit --no-fund
npm test &&
  node "$wep_cli" init --target codex &&
  npm test &&
  node "$wep_cli" doctor &&
  npm test &&
  git diff --exit-code
```

All three invocations of the original npm test must pass, with no tracked files changed.
Only the generated harness should be new. No Codex session, upgrades, or changes to
pretty-ms scripts, lint rules, or Markdown exclusions are needed.
