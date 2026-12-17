# Grant finder and application drafts

Teams read long notices only to learn they do not qualify. This build checks eligibility with plain rules, shows why, and drafts only for grants worth the time.

**What it changes:** Teams spend time on grants they can win.

**[Run it or watch the walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/grant-discovery)** · [All projects](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

## What this repo is

A sample build that shows how I would approach the problem. It is not client work.

- **Real here:** the decision rules in `rules.js`, the tests, and the page that runs them.
- **Simulated here:** the cloud services, the AI model scores and all the data. Nothing is sent anywhere.

## How it works

```mermaid
flowchart LR
  S0["Find grants"] --> S1
  S1["Pull the rules"] --> S2
  S2["Check eligibility"] --> S3
  S3["Check the deadline"] --> S4
  S4["Draft sections"] --> S5
  S5["Person reviews"]
  S5 --> D{Decision}
  D --> Done
  D --> Person["Needs a person"]
  D --> Stopped
```

Every item ends in one of three ways: done, needs a person, or stopped. Each decision comes with a reason.

## Sample results

With "Skip if the deadline is closer than" set to 15 days:

| Item | Input | Result | What happens | Why |
|---|---|---|---|---|
| G-141 | STEM grant: nonprofits, any state, 40 days left | Done | Draft started | Type, state and deadline all pass |
| G-142 | Rural grant: nonprofits, Iowa only, 60 days left | Stopped | Not eligible | Only open in Iowa; the sample applicant is in Texas |
| G-143 | Arts grant: nonprofits, Texas, 9 days left | Needs a person | Worth a rush? | 9 days left is under the 15 day limit |
| G-144 | Health grant: the notice is unclear on matching funds | Needs a person | Question for the funder drafted | The rule is unclear, so it is not guessed |
| G-145 | School grant: public schools only, 30 days left | Stopped | Not eligible | Only open to: school |

Move the slider on the page and the results change.

## Rules it never breaks

- Rules decide eligibility, not the model
- Each decision points to the notice
- A person reviews before anything is submitted

## Run it

```bash
npm test      # checks every decision, needs Node 20 or newer, nothing to install
npm start     # opens the page on a local server
```

You can also open `index.html` directly.

## Files

| File | What it holds |
|---|---|
| `rules.js` | Sample data and the `decide` function |
| `rules.test.js` | One test per decision, plus one for the slider |
| `index.html` | The interactive page |

## In production

The full version would use LangGraph, Python, RAG, Vector database, PostgreSQL, LLM APIs. The rules sit between the AI step and any action, so the model suggests and plain code decides.

---

Ethan Paulson · [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ethan-paulson-mba/) · ethan@infinityrift.com
