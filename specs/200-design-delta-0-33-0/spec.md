# Spec: Move the drift gate to design-delta 0.33.0

## Overview

0.33.0 finds every component a library exports, compares every mode a token carries, and reports a contract that binds a token that is gone. This moves the repo to it and fixes what the new checks find.

## Requirements

- The engine resolves to 0.33.0 from the npm registry, and every file `dock` generates matches it.
- The committed hook baseline stays empty.
- A new finding is fixed, or gets its own issue when it is large.

## Success criteria

- [ ] `package.json` declares `^0.33.0`, `package-lock.json` resolves design-delta 0.33.0 from the npm registry, and the files `design-delta dock` generates match it.
- [ ] `.design-delta/hook-baseline.json` stays `[]`.
- [ ] The pull request gives the gate result, health score, and error, warning and review counts before and after. Every new finding is fixed there or has its own issue. No exemption is added, no severity is lowered and no check is loosened.
- [ ] **Runnable:** `npx design-delta --version | grep -qx 0.33.0 && npx design-delta dock --check && npm run drift:verify` exits 0 (it exits 1 on develop).
