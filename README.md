# Grant calendar

**Infinity Rift**  ·  Grant finder and application drafts

[Interactive demo](https://portfolio.infinityrift.com/projects/grant-discovery) &nbsp; · &nbsp; [Walkthrough](https://portfolio.infinityrift.com/projects/grant-discovery#v) &nbsp; · &nbsp; [Portfolio](https://portfolio.infinityrift.com)

![Days remaining at the default setting](docs/preview.png)

Compare the submission window with the eligibility checks.

## Try a decision

Set **Skip if the deadline is closer than** to **0 days**, then **45 days**. Follow **G-141** in the results.

| Setting | Decision | Reason |
|---|---|---|
| 0 days | Draft started | Type, state and deadline all pass |
| 45 days | Worth a rush? | 40 days left is under the 45 day limit |

## Publication history

Published during the week of December 14, 2026 as a standalone demonstration. The scenario, sample records and decision rules illustrate a workflow pattern. The code and tests in this repository describe the public edition.

This edition runs JavaScript rules on synthetic records. Model scores and third-party responses are fixtures. No client account or live integration is required.

## Run locally

Open [index.html](index.html) in a browser. Use Node.js 20 or later for the tests. No dependencies or API keys are required.

```sh
npm test
node -e "console.table(require('./rules.js').run())"
```

## Engineering guide

- [Architecture, workflow and integration boundaries](docs/architecture.md)
- [Input samples, outputs and parameter contract](docs/contract.md)
- [Verification matrix and release checklist](docs/verification.md)
- [Confidentiality and security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Release history](CHANGELOG.md)

Built by [Ethan Paulson, MBA](https://www.linkedin.com/in/ethan-paulson-mba/) · [Infinity Rift](https://portfolio.infinityrift.com)
